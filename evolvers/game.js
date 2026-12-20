// Evolvers rules for home play. Card abilities are applied by the players with the manual moves.
(function (root) {
  const DATA = root.CARDS || require('./cards.js');
  const ZONES = { field: 5, effects: 4 };

  function shuffle(a, rng) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const d6 = g => 1 + Math.floor(g.rng() * 6);
  const say = (g, m) => g.log.unshift(m);

  function newGame(opts) {
    const rng = opts.rng || Math.random;
    let uid = 0;
    const g = { rng, winner: null, log: [], turnCount: 0, noPlay: [], oats: [] };
    const make = id => Object.assign({ uid: 'c' + uid++, mod: 0, turnMod: 0, attacked: false, down: false }, DATA.cards[id]);
    g.players = opts.players.map(p => {
      const deck = DATA.decks[p.deck];
      const evolvers = Object.keys(DATA.cards).filter(i => DATA.cards[i].line === deck.line).map(make).sort((a, b) => a.stage - b.stage);
      return { name: p.name, cpu: !!p.cpu, evolver: evolvers.shift(), evolvers, beaten: [], shield: 0, nextBonus: 0, returning: [], deck: shuffle(deck.cards.map(make), rng), hand: [], field: [], effects: [], pile: [] };
    });
    g.players.forEach(p => { for (let i = 0; i < 5; i++) p.hand.push(p.deck.pop()); });
    let a = 0, b = 0;
    while (a === b) { a = d6(g); b = d6(g); }
    g.turn = a > b ? 0 : 1;
    g.opening = Math.max(a, b);
    say(g, `Opening rolls ${a} and ${b}. ${g.players[g.turn].name} goes first.`);
    g.players.forEach((p, i) => AB.evolverIn(g, i));
    startTurn(g);
    return g;
  }
  const me = g => g.players[g.turn];
  const foe = g => g.players[1 - g.turn];
  const power = c => (c.set ? c.set.value : Math.max(0, c.power + c.mod + c.turnMod));
  const total = g => g.roll + g.players[0].evolver.stage + g.players[1].evolver.stage + g.bonus;
  const energyLeft = g => total(g) - g.spent;

  function startTurn(g) {
    g.turnCount++;
    g.lastRoll = g.roll;
    g.noPlay = []; g.oats = []; g.bagged = false;
    g.roll = g.turnCount <= 2 ? g.opening : d6(g);
    g.spent = 0; g.plays = 0; g.maxPlays = 2; g.bonus = 0;
    g.players.forEach(p => p.field.concat(p.evolver).forEach(c => { c.turnMod = 0; c.attacked = false; c.extra = 0; if (c.set && g.turnCount > c.set.until) delete c.set; }));
    say(g, `${me(g).name}'s turn. Turn roll ${g.roll}.`);
    g.drawn = g.turnCount > 1 ? AB.insteadOfDraw(g, g.turn) || draw(g, g.turn, true) : null;
    AB.turnStart(g);
    AB.rolled(g, g.turn, g.roll);
  }
  function endTurn(g) {
    if (g.winner !== null) return;
    AB.turnEnd(g);
    g.turn = 1 - g.turn;
    startTurn(g);
  }
  function draw(g, i, mustBeat) {
    const p = g.players[i];
    if (p.deck.length) { const c = p.deck.pop(); p.hand.push(c); return c; }
    say(g, `${p.name} has no cards to draw.`);
    if (mustBeat) voidEvolver(g, i);
    return null;
  }
  function voidEvolver(g, i, attackers) {
    const p = g.players[i];
    if (g.winner !== null) return;
    say(g, `${p.evolver.name} is void!`);
    if (!p.evolvers.length) { g.winner = 1 - i; say(g, `${g.players[1 - i].name} wins!`); return; }
    const old = p.evolver;
    p.beaten.push(old);
    p.evolver = p.evolvers.shift();
    say(g, `${p.name} evolves into ${p.evolver.name} (stage ${p.evolver.stage}).`);
    AB.evolverVoid(g, i, old, attackers);
    AB.evolverIn(g, i);
  }

  function find(g, uid) {
    for (let i = 0; i < 2; i++) for (const zone of ['hand', 'field', 'effects', 'pile', 'deck']) {
      const c = g.players[i][zone].find(c => c.uid === uid);
      if (c) return { c, i, zone };
    }
    return null;
  }
  // Move a card to a zone. Cards go to their owner's zones unless "to" says otherwise.
  function move(g, uid, zone, to) {
    const at = find(g, uid);
    if (!at) return false;
    const c = at.c;
    const owner = c.owner === undefined ? at.i : c.owner;
    const i = to === undefined ? (zone === 'field' || zone === 'effects' ? at.i : owner) : to;
    const p = g.players[i];
    if (ZONES[zone] && p[zone].length >= ZONES[zone] && !(at.i === i && at.zone === zone)) return false;
    g.players[at.i][at.zone].splice(g.players[at.i][at.zone].indexOf(c), 1);
    // An evolver that came back as a defender returns to the voided evolvers when it leaves play.
    if (c.wasEvolver && zone !== 'field') {
      Object.assign(c, { type: 'evolver', mod: 0, turnMod: 0, attacked: false });
      delete c.wasEvolver; delete c.blank; delete c.level; delete c.owner;
      g.players[owner].beaten.push(c);
      AB.moved(g, c, 'beaten');
      return true;
    }
    if (zone === 'field' && i !== owner) c.owner = owner; else delete c.owner;
    if (!(zone === 'field' && at.zone === 'field')) Object.assign(c, { mod: 0, turnMod: 0, attacked: false, down: false });
    if (zone === 'deck') p.deck.unshift(c); else p[zone].push(c);
    AB.moved(g, c, zone);
    return true;
  }

  function whyNot(g, c) {
    if (g.winner !== null) return 'The game is over.';
    if (g.noPlay.includes(c.uid)) return 'That card cannot be played again this turn.';
    if (g.players.some(p => p.field.some(d => d.bans === c.name))) return 'Stornalord stops that card being played.';
    if (g.plays >= g.maxPlays) return `You already played ${g.maxPlays} cards this turn.`;
    if (c.type === 'defender') {
      if (me(g).field.length >= ZONES.field) return 'Your defender zones are full.';
      if (c.level > energyLeft(g)) return `Level ${c.level} is over your ${energyLeft(g)} left.`;
    } else if (me(g).effects.length >= ZONES.effects) return 'Your effector zones are full.';
    return null;
  }
  // Turn play from hand. "down" places an effector face-down.
  function play(g, uid, down) {
    const c = me(g).hand.find(c => c.uid === uid);
    if (!c || whyNot(g, c)) return false;
    g.plays++;
    if (c.type === 'defender') {
      g.spent += c.level;
      move(g, uid, 'field');
      say(g, `${me(g).name} played ${c.name}.`);
      AB.played(g, g.turn, c, true);
    } else {
      move(g, uid, 'effects');
      c.down = !!down;
      say(g, down ? `${me(g).name} set a face-down card.` : `${me(g).name} played ${c.name}.`);
      if (!down) resolve(g, g.turn, c);
    }
    return true;
  }
  // The few effects the game applies itself; everything else is done by hand.
  function resolve(g, i, c) {
    if (c.juice && AB.cancelsJuice(g, i)) move(g, c.uid, 'pile');
    else if (c.juice) {
      g.players[i].field.filter(d => d.realm === c.juice).forEach(d => { d.turnMod += 100; });
      move(g, c.uid, 'pile');
      say(g, `${c.juice} defenders get +100 this turn.`);
    } else if (!g.players[i].cpu && c.name === 'Evolance' && i === g.turn) {
      g.players[i].evolance = g.turnCount;
      move(g, c.uid, 'pile');
      say(g, `${g.players[i].evolver.name} may attack a defender once this turn.`);
    } else if (!g.players[i].cpu && c.name === 'Defendolution' && g.players[i].beaten.length) {
      if (reviveEvolver(g, i, g.players[i].beaten[g.players[i].beaten.length - 1].uid)) move(g, c.uid, 'pile');
    } else if (c.rollfruit) {
      g.bonus += 3; g.maxPlays++;
      move(g, c.uid, 'pile');
      say(g, 'Turn total +3 and one extra play.');
    }
  }
  function flip(g, uid) {
    const at = find(g, uid);
    if (!at || at.zone !== 'effects') return false;
    at.c.down = !at.c.down;
    if (!at.c.down) { say(g, `${g.players[at.i].name} flipped up ${at.c.name}.`); resolve(g, at.i, at.c); }
    return true;
  }

  // A voided evolver returns to the field as a defender: its stage is its level and it has no abilities.
  function reviveEvolver(g, i, uid) {
    const p = g.players[i], c = p.beaten.find(c => c.uid === uid);
    if (!c || g.winner !== null || p.field.length >= ZONES.field) return false;
    p.beaten.splice(p.beaten.indexOf(c), 1);
    Object.assign(c, { type: 'defender', level: c.stage, mod: 0, turnMod: 0, attacked: false, wasEvolver: true, blank: true });
    delete c.set;
    p.field.push(c);
    say(g, `${c.name} returns to the field as a defender.`);
    return true;
  }
  const evolverCanAttack = g => canAttack(g) && !me(g).cpu && (me(g).evolance === g.turnCount || me(g).badomba === g.turnCount) && foe(g).field.length > 0;
  function evolverAttack(g, did) {
    const d = foe(g).field.find(c => c.uid === did), i = g.turn, a = me(g).evolver;
    if (!evolverCanAttack(g) || !d) return false;
    me(g).evolance = me(g).badomba = 0;
    const x = power(a), y = power(d);
    say(g, `${a.name} (${x}) attacks ${d.name} (${y}).`);
    if (x >= y) AB.destroy(g, d.uid, 'attack', i, a);
    if (y >= x) voidEvolver(g, i, [d]);
    return true;
  }
  const canAttack = g => g.winner === null && g.turnCount > 1;
  // An attack uses up one extra attack first, if the card has one.
  const attacked = c => { if (c.extra > 0) c.extra--; else c.attacked = true; };
  function attackDefender(g, aid, did) {
    const a = me(g).field.find(c => c.uid === aid), d = foe(g).field.find(c => c.uid === did);
    if (!canAttack(g) || !a || !d || a.attacked) return false;
    attacked(a);
    const x = power(a), y = power(d);
    say(g, `${a.name} (${x}) attacks ${d.name} (${y}).`);
    const i = g.turn;
    if (x >= y) { AB.destroy(g, d.uid, 'attack', i, a); if (me(g).cpu) AB.amulet(g, a, d); }
    if (y >= x) AB.destroy(g, a.uid, 'attack', 1 - i, d);
    hippo(g, a);
    return true;
  }
  function attackEvolver(g, ids) {
    const team = me(g).field.filter(c => ids.includes(c.uid) && !c.attacked);
    const target = foe(g).evolver;
    if (!canAttack(g) || foe(g).field.length || !team.length) return false;
    const x = team.reduce((s, c) => s + power(c), 0), y = power(target);
    say(g, `${team.map(c => c.name).join(' + ')} (${x}) attack ${target.name} (${y}).`);
    team.forEach(attacked);
    if (x < y) say(g, 'Nothing is void.');
    else {
      const i = g.turn;
      if (x === y) team.forEach(c => AB.destroy(g, c.uid, 'attack', 1 - i));
      voidEvolver(g, 1 - i, team);
    }
    team.forEach(c => hippo(g, c));
    return true;
  }

  function hippo(g, a) {
    const p = me(g), h = foe(g).hand;
    if (!p.cpu || a.name !== 'Animech Missile Hippo' || !h.length || !p.field.concat(p.effects).some(c => c !== a && /animech/i.test(c.name))) return;
    const c = h[Math.floor(g.rng() * h.length)];
    move(g, c.uid, 'pile'); say(g, `Missile Hippo voids ${c.name} from hand.`);
  }

  // Computer: one action per call. It uses card abilities, plays cards and attacks.
  function cpuStep(g) {
    if (g.winner !== null) return false;
    const p = me(g), f = foe(g);
    if (p.cpu && AB.useOat(g)) return true;
    if (p.cpu && AB.playEffector(g)) return true;
    const best = p.hand.filter(c => c.type === 'defender' && !whyNot(g, c)).sort((a, b) => b.power - a.power)[0];
    if (best) return play(g, best.uid);
    if (!canAttack(g)) return false;
    if (p.cpu && AB.specialAttack(g)) return true;
    const ready = p.field.filter(a => !a.attacked).sort((a, b) => power(a) - power(b));
    for (const a of ready) {
      const prey = f.field.filter(d => power(d) < power(a)).sort((x, y) => power(y) - power(x))[0];
      if (prey) return attackDefender(g, a.uid, prey.uid);
    }
    const need = power(f.evolver);
    if (!f.field.length && ready.length && ready.reduce((s, c) => s + power(c), 0) >= need) {
      const team = [];
      let sum = 0;
      for (const c of ready.slice().reverse()) { if (sum > need) break; team.push(c.uid); sum += power(c); }
      return attackEvolver(g, team);
    }
    return false;
  }

  const api = { reviveEvolver, evolverCanAttack, evolverAttack, abilityNames: () => AB.names, rolled: (g, i, n) => AB.rolled(g, i, n), voidCard: (g, uid, by) => AB.destroy(g, uid, 'ability', by), newGame, me, foe, power, total, energyLeft, d6, draw, find, move, shuffle, whyNot, play, flip, canAttack, attackDefender, attackEvolver, voidEvolver, endTurn, cpuStep };
  const AB = (typeof module !== 'undefined' ? require('./abilities.js') : root.Abilities)(api);
  if (typeof module !== 'undefined') module.exports = api; else root.Game = api;
})(this);
