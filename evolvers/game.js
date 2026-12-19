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
    const g = { rng, winner: null, log: [], turnCount: 0 };
    const make = id => Object.assign({ uid: 'c' + uid++, mod: 0, turnMod: 0, attacked: false, down: false }, DATA.cards[id]);
    g.players = opts.players.map(p => {
      const deck = DATA.decks[p.deck];
      const evolvers = Object.keys(DATA.cards).filter(i => DATA.cards[i].line === deck.line).map(make).sort((a, b) => a.stage - b.stage);
      return { name: p.name, cpu: !!p.cpu, evolver: evolvers.shift(), evolvers, beaten: [], deck: shuffle(deck.cards.map(make), rng), hand: [], field: [], effects: [], pile: [] };
    });
    g.players.forEach(p => { for (let i = 0; i < 5; i++) p.hand.push(p.deck.pop()); });
    let a = 0, b = 0;
    while (a === b) { a = d6(g); b = d6(g); }
    g.turn = a > b ? 0 : 1;
    g.opening = Math.max(a, b);
    say(g, `Opening rolls ${a} and ${b}. ${g.players[g.turn].name} goes first.`);
    startTurn(g);
    return g;
  }
  const me = g => g.players[g.turn];
  const foe = g => g.players[1 - g.turn];
  const power = c => Math.max(0, c.power + c.mod + c.turnMod);
  const total = g => g.roll + g.players[0].evolver.stage + g.players[1].evolver.stage + g.bonus;
  const energyLeft = g => total(g) - g.spent;

  function startTurn(g) {
    g.turnCount++;
    g.roll = g.turnCount <= 2 ? g.opening : d6(g);
    g.spent = 0; g.plays = 0; g.maxPlays = 2; g.bonus = 0;
    g.players.forEach(p => p.field.concat(p.evolver).forEach(c => { c.turnMod = 0; c.attacked = false; }));
    say(g, `${me(g).name}'s turn. Turn roll ${g.roll}.`);
    g.drawn = g.turnCount > 1 ? draw(g, g.turn, true) : null;
  }
  function endTurn(g) {
    if (g.winner !== null) return;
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
  function voidEvolver(g, i) {
    const p = g.players[i];
    if (g.winner !== null) return;
    say(g, `${p.evolver.name} is void!`);
    if (!p.evolvers.length) { g.winner = 1 - i; say(g, `${g.players[1 - i].name} wins!`); return; }
    p.beaten.push(p.evolver);
    p.evolver = p.evolvers.shift();
    say(g, `${p.name} evolves into ${p.evolver.name} (stage ${p.evolver.stage}).`);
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
    if (zone === 'field' && i !== owner) c.owner = owner; else delete c.owner;
    if (!(zone === 'field' && at.zone === 'field')) Object.assign(c, { mod: 0, turnMod: 0, attacked: false, down: false });
    if (zone === 'deck') p.deck.unshift(c); else p[zone].push(c);
    return true;
  }

  function whyNot(g, c) {
    if (g.winner !== null) return 'The game is over.';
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
    if (c.juice) {
      g.players[i].field.filter(d => d.realm === c.juice).forEach(d => { d.turnMod += 100; });
      move(g, c.uid, 'pile');
      say(g, `${c.juice} defenders get +100 this turn.`);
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

  const canAttack = g => g.winner === null && g.turnCount > 1;
  function attackDefender(g, aid, did) {
    const a = me(g).field.find(c => c.uid === aid), d = foe(g).field.find(c => c.uid === did);
    if (!canAttack(g) || !a || !d || a.attacked) return false;
    a.attacked = true;
    const x = power(a), y = power(d);
    say(g, `${a.name} (${x}) attacks ${d.name} (${y}).`);
    if (x >= y) { move(g, d.uid, 'pile'); say(g, `${d.name} is void.`); }
    if (y >= x) { move(g, a.uid, 'pile'); say(g, `${a.name} is void.`); }
    return true;
  }
  function attackEvolver(g, ids) {
    const team = me(g).field.filter(c => ids.includes(c.uid) && !c.attacked);
    const target = foe(g).evolver;
    if (!canAttack(g) || foe(g).field.length || !team.length) return false;
    const x = team.reduce((s, c) => s + power(c), 0), y = power(target);
    say(g, `${team.map(c => c.name).join(' + ')} (${x}) attack ${target.name} (${y}).`);
    team.forEach(c => { c.attacked = true; });
    if (x < y) { say(g, 'Nothing is void.'); return true; }
    if (x === y) team.forEach(c => move(g, c.uid, 'pile'));
    voidEvolver(g, 1 - g.turn);
    return true;
  }

  // Computer: one action per call. It plays defenders and attacks, but does not use card abilities.
  function cpuStep(g) {
    if (g.winner !== null) return false;
    const p = me(g), f = foe(g);
    const best = p.hand.filter(c => c.type === 'defender' && !whyNot(g, c)).sort((a, b) => b.power - a.power)[0];
    if (best) return play(g, best.uid);
    if (!canAttack(g)) return false;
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

  const api = { newGame, me, foe, power, total, energyLeft, d6, draw, find, move, shuffle, whyNot, play, flip, canAttack, attackDefender, attackEvolver, voidEvolver, endTurn, cpuStep };
  if (typeof module !== 'undefined') module.exports = api; else root.Game = api;
})(this);
