// Card abilities for the computer player. People still use their own cards' abilities by hand.
(function (root) {
  function Abilities(G) {
    const cpu = (g, i) => g.players[i].cpu;
    const say = (g, m) => g.log.unshift(m);
    const pow = G.power;
    const strong = l => l.slice().sort((a, b) => pow(b) - pow(a))[0];
    const weak = l => l.slice().sort((a, b) => pow(a) - pow(b))[0];
    const def = c => c.type === 'defender';
    const inField = (g, i, name) => g.players[i].field.find(c => c.name === name);
    const react = (g, i, name) => cpu(g, i) && g.players[i].effects.find(c => c.name === name && c.down);
    const used = c => { c.down = false; };
    const spend = (g, c) => { used(c); G.move(g, c.uid, 'pile'); };
    const sacrifice = (g, c) => { say(g, `${c.name} is sacrificed.`); G.move(g, c.uid, 'pile'); };
    const worstInHand = (p, want = () => true) => p.hand.filter(want).sort((a, b) => (a.power || 150) - (b.power || 150))[0];
    const owner = (g, uid) => { const at = G.find(g, uid); return at ? at.i : g.players.findIndex(p => p.evolver.uid === uid); };

    // A computer ability roll, with the dice cards it has in play. "score" says how good a result is.
    function roll(g, i, src, score = n => n) {
      const p = g.players[i];
      let n = G.d6(g);
      if (p.sixNext === g.turnCount) { n = 6; p.sixNext = 0; say(g, 'BOB 3611 changes the roll to 6.'); }
      const shifter = p.effects.find(c => c.name === 'Dice Time Shifter' && !c.down);
      if (shifter && score(n) < Math.max(...[1, 2, 3, 4, 5, 6].map(score)) / 2 + Math.min(...[1, 2, 3, 4, 5, 6].map(score)) / 2) {
        n = G.d6(g); say(g, `${p.name} re-rolls with Dice Time Shifter.`);
        if (n === 6) spend(g, shifter);
      }
      if (p.evolver.name === 'Kronk' && n < 6 && score(n + 1) > score(n)) { n++; say(g, 'Kronk adds 1 to the roll.'); }
      if (src && src.type === 'defender' && src.realm === 'Desert' && inField(g, i, 'Mountitanus')) {
        const best = [1, 2, 3, 4, 5, 6].sort((a, b) => score(b) - score(a))[0];
        if (score(best) > score(n)) { n = best; say(g, `Mountitanus changes the roll to ${n}.`); }
      }
      say(g, `${p.name} rolls ${n}${src ? ` for ${src.name}` : ''}.`);
      rolled(g, i, n);
      return n;
    }
    // Cards that watch for a number being rolled.
    function rolled(g, i, n) {
      g.players.forEach((p, j) => {
        if (!p.cpu) return;
        p.effects.filter(c => c.name === 'Memory Crusher' && c.number === n).forEach(c => {
          say(g, `Memory Crusher! ${g.players[i].name} rolled ${n}.`);
          spend(g, c);
          g.players[i].field.slice().forEach(d => destroy(g, d.uid, 'ability', j));
        });
        const mace = n === 6 && i !== j && react(g, j, 'Mace of the Mad 6');
        const prey = mace && strong(g.players[i].field);
        if (prey) { say(g, 'Mace of the Mad 6 reacts!'); spend(g, mace); destroy(g, prey.uid, 'ability', j); }
      });
    }

    // Void a card in play. "cause" is 'attack' or 'ability'; "by" is the player who did it; "src" the card.
    function destroy(g, uid, cause, by, src) {
      const at = G.find(g, uid);
      if (!at || (at.zone !== 'field' && at.zone !== 'effects')) return false;
      const { c, i } = at, p = g.players[i], foeDid = by !== i, mine = p.cpu;
      if (mine && at.zone === 'field') {
        const shield = foeDid && p.shield && c.realm === 'Forest';
        if (shield) { p.shield--; say(g, `Anagana protects ${c.name}.`); return false; }
        if (c.name === 'Snowfreak' && foeDid) {
          const other = weak(p.field.filter(d => d !== c && d.realm === 'Ocean' && d.level >= 3));
          if (other) { sacrifice(g, other); say(g, 'Snowfreak stays.'); return false; }
        }
        if (c.name === 'Mountain Valiax' && foeDid && p.evolver.realm === 'Desert' && roll(g, i, c, n => +(n >= 4)) >= 4) {
          G.move(g, uid, 'hand'); say(g, 'Mountain Valiax returns to hand.'); return false;
        }
        if (c.name.toLowerCase() === 'beast-in-a-box' && cause === 'attack' && roll(g, i, c, n => +(n <= 3)) <= 3) {
          c.mod += 50; say(g, 'Beast-In-A-Box survives and gains 50.'); return false;
        }
      }
      const cancel = src && src.name === 'Burrabug' && cpu(g, by);
      const wasPaid = c.paid;
      G.move(g, uid, 'pile');
      say(g, `${c.name} is void.`);
      if (at.zone !== 'field') return true;
      if (cancel) say(g, `Burrabug cancels ${c.name}'s VOID ability.`);
      else if (mine) onVoid(g, i, c, cause, by, src, wasPaid);
      else if (VOIDERS.includes(c.name)) say(g, `${p.name}: check ${c.name}'s VOID ability.`);
      return true;
    }
    const VOIDERS = ['BOB 3611', 'Vessel Nessler', 'Stonegabork', 'Zonk the Ancient', 'Amoebapod', 'Awoat', 'Orbgabork', 'Jelly Fisht', 'Snowfreak', 'Beast-In-A-Box', 'Beast-in-a-Box', 'Flareye', 'Mountain Valiax', 'Scorpinox', 'Greavolus', 'Wobbowisp', 'Snarlock'];

    function onVoid(g, i, c, cause, by, src, wasPaid) {
      const p = g.players[i], f = g.players[1 - i], attack = cause === 'attack';
      const from = (zone, want) => strong(p[zone].filter(d => def(d) && want(d)));
      const draw = () => { if (G.draw(g, i, false)) say(g, `${p.name} draws a card (${c.name}).`); };
      switch (c.name) {
        case 'BOB 3611': p.sixNext = g.turnCount + (g.turn === i ? 2 : 1); break;
        case 'Vessel Nessler':
          if (attack && by !== i && src && G.move(g, src.uid, 'field', i)) { src.borrowed = true; say(g, `Vessel Nessler takes control of ${src.name}.`); }
          break;
        case 'Stonegabork': if (attack && p.evolver.realm === 'Desert') draw(); break;
        case 'Orbgabork': if (attack && p.evolver.realm === 'Ocean') draw(); break;
        case 'Zonk the Ancient': if (attack) freePlay(g, i, from('deck', d => d.realm === 'Desert' && d.power <= 160)); break;
        case 'Amoebapod': if (roll(g, i, c, n => +(n <= 4)) <= 4) freePlay(g, i, from('deck', d => d.name === 'Amoebapod')); break;
        case 'Awoat': { const d = from('pile', d => d !== c && d.realm === 'Ocean' && d.power <= 150); if (d) { G.move(g, d.uid, 'hand'); say(g, `Awoat adds ${d.name} to hand.`); } break; }
        case 'Jelly Fisht': if (attack && src) { src.set = { value: 10, until: g.turnCount + 1 }; say(g, `${src.name}'s power becomes 10.`); } break;
        case 'Flareye': if (attack && wasPaid) p.returning.push(c.uid); break;
        case 'Scorpinox': {
          const t = strong(f.field) || f.evolver;
          t.mod -= 100; say(g, `Scorpinox: ${t.name} loses 100 power.`); break;
        }
        case 'Greavolus': if (!attack && by !== i) { say(g, 'Greavolus voids an evolver!'); G.voidEvolver(g, 1 - i); } break;
        case 'Wobbowisp': if (attack) freePlay(g, i, from('pile', d => d !== c && d.realm === 'Dark' && d.power < c.power), 'wisp'); break;
        case 'Snarlock': if (by !== i) p.nextBonus += 2; break;
      }
    }

    function freePlay(g, i, c, how) {
      if (!c || g.winner !== null || !G.move(g, c.uid, 'field', i)) return false;
      say(g, `${g.players[i].name} free plays ${c.name}.`);
      played(g, i, c, false, how);
      return true;
    }

    // A defender has just been played. "paid" means it was a turn play from hand.
    function played(g, i, c, paid, how) {
      c.paid = !!paid;
      reactTo(g, i, c);
      if (!cpu(g, i) || !g.players[i].field.includes(c)) return;
      const p = g.players[i], f = g.players[1 - i];
      const gain = n => { if (!n) return; c.mod += n; say(g, `${c.name} ${n > 0 ? 'gains' : 'loses'} ${Math.abs(n)} power.`); };
      const names = () => new Set(p.field.filter(d => d !== c && /ANIMECH/i.test(d.name) && d.name !== c.name).map(d => d.name)).size;
      switch (c.name) {
        case 'Kazonk': if (f.field.length && roll(g, i, c, n => +(n === 6)) === 6) destroy(g, strong(f.field).uid, 'ability', i, c); break;
        case 'Dice Phantom': gain(30 * roll(g, i, c)); break;
        case 'Rockabocka': { const n = roll(g, i, c, n => (n === 6 ? 0 : n)); if (n === 6) destroy(g, c.uid, 'ability', i, c); else gain(100 * n); break; }
        case 'Grand Witness of the Sands': gain(150 * Math.sign(p.evolver.stage - f.evolver.stage)); break;
        case 'Blubatron 5000': { const l = p.field.filter(d => d.name === 'Blub Blast'); l.forEach(d => sacrifice(g, d)); gain(140 * l.length); break; }
        case 'Diabocadra': gain(50 * p.pile.filter(d => def(d) && d.realm === 'Ocean' && d.level >= 2 && d.level <= 3).length); break;
        case 'Grangler': { const t = f.effects.find(e => e.down); if (paid && t) { destroy(g, t.uid, 'ability', i, c); say(g, 'Grangler voids a face-down card.'); } break; }
        case 'Peralynab': {
          const t = strong(p.field.filter(d => d !== c && d.realm === 'Fire'));
          if (t && g.turnCount > 1 && f.field.some(d => pow(d) < pow(t))) { sacrifice(g, c); t.extra = (t.extra || 0) + 1; say(g, `${t.name} can attack one more time.`); }
          break;
        }
        case 'The Evlorper': { const l = p.evolvers; if (l.length) { const e = l[Math.floor(g.rng() * l.length)]; gain(pow(e)); } break; }
        case 'Animech Radar Bat': if (paid) { g.maxPlays++; say(g, `${p.name} gets one extra play.`); } break;
        case 'Warowisp': {
          const t = how === 'wisp' && strong(f.field.filter(d => d.level <= 8));
          if (t) { destroy(g, t.uid, 'ability', i, c); c.mod += 0; say(g, 'Warowisp strikes.'); }
          break;
        }
        case 'Twobonez': {
          const top = p.deck.splice(-2);
          if (!top.length) break;
          p.pile.push(...top); say(g, `Twobonez sacrifices ${top.map(d => d.name).join(' and ')}.`);
          if (top.length === 2 && top.every(d => def(d) && d.realm === 'Dark')) G.move(g, strong(top).uid, 'hand');
          break;
        }
        case 'Naturath': if (!p.field.some(d => d !== c && d.realm === 'Forest')) destroy(g, c.uid, 'ability', i, c); break;
        case 'Anagana': if (paid) { p.shield++; say(g, 'Anagana will protect a Forest defender.'); } break;
        case 'Animech Monkrane': for (let k = names(); k > 0; k--) if (G.draw(g, i, false)) say(g, `${p.name} draws a card (Monkrane).`); break;
        case 'The Illusioner': if (p.effects.concat(f.effects).some(e => e.down)) say(g, 'The Illusioner: both players look at the face-down cards.'); break;
        case 'Wagon Dragon': gain(50 * f.field.length); break;
        case 'Stornalord': {
          const t = strong(f.deck.concat(f.hand).filter(def));
          if (t) { c.bans = t.name; say(g, `Stornalord: nobody can play ${t.name}.`); }
          break;
        }
        case 'Weatherman Soon': if (paid && inField(g, i, 'Weatherman Clood')) { if (G.draw(g, i, false)) say(g, 'Weatherman Soon draws a card.'); p.field.filter(d => d.name === 'Weatherman Clood').forEach(d => { d.mod += 100; }); } break;
        case 'Weatherman Clood': if (paid && inField(g, i, 'Weatherman Soon')) { const t = strong(f.field) || f.effects[0]; if (t) destroy(g, t.uid, 'ability', i, c); p.field.filter(d => d.name === 'Weatherman Soon').forEach(d => { d.mod += 100; }); } break;
        case 'Glaciezer': {
          const t = strong(f.field.filter(d => d.realm === 'Ocean'));
          if (t) { G.move(g, t.uid, 'hand'); g.noPlay.push(t.uid); say(g, `Glaciezer returns ${t.name} to hand.`); }
          break;
        }
        case 'Animech Turbo Shark': gain(100 * names()); break;
      }
    }

    // The computer's face-down cards answer a defender played by the other player.
    function reactTo(g, i, c) {
      const j = 1 - i, p = g.players[j];
      if (!p.cpu || !g.players[i].field.includes(c)) return;
      const shot = c.level <= 8 && react(g, j, 'Hydrolectro Shot');
      const fuel = shot && weak(p.field.filter(d => d.realm === 'Ocean' && pow(d) < pow(c)));
      if (fuel) { say(g, 'Hydrolectro Shot reacts!'); spend(g, shot); sacrifice(g, fuel); destroy(g, c.uid, 'ability', j); return; }
      const scale = pow(c) < pow(p.evolver) && pow(c) >= 150 && react(g, j, 'Scale of Betrayal');
      if (scale) { say(g, 'Scale of Betrayal reacts! You get one extra play.'); spend(g, scale); destroy(g, c.uid, 'ability', j); g.maxPlays++; }
    }
    function cancelsJuice(g, i) {
      const j = 1 - i, c = g.players[i].field.length && react(g, j, 'Juice Cancellation Station');
      if (!c) return false;
      say(g, 'Juice Cancellation Station cancels it!');
      spend(g, c);
      return true;
    }

    // An evolver has been voided (i owns it). "attackers" are the cards that did it.
    function evolverVoid(g, i, old, attackers = []) {
      const p = g.players[i], f = g.players[1 - i];
      if (!p.cpu) return;
      if (old.name === 'Tot') { if (G.draw(g, i, false)) say(g, 'Tot: draw a card.'); }
      if (old.name === 'Odotem') {
        const n = roll(g, i, old, n => n);
        const d = strong(p.deck.filter(d => def(d) && d.realm === 'Forest' && d.level <= Math.max(2, n)));
        if (d) { G.move(g, d.uid, 'hand'); say(g, 'Odotem adds a defender to hand.'); }
      }
      if (old.name === 'Karronker' && f.field.length + p.field.length) say(g, `Karronker: ${f.name} picks 2 defenders in play and voids them.`);
      if (old.name === 'Gobbostop' && f.field.length) { const t = strong(f.field); G.move(g, t.uid, 'deck'); say(g, `Gobbostop sends ${t.name} to the bottom of the deck.`); }
      if (old.name === 'Kaznakan Serpent') freePlay(g, i, strong(p.pile.filter(d => def(d) && d.realm === 'Ocean')));
      if (old.name === 'Ultraboom') attackers.forEach(a => { a.set = { value: 0, until: Infinity }; say(g, `Ultraboom: ${a.name}'s power becomes 0.`); });
      const saver = g.winner === null && react(g, i, 'Defendolution');
      if (saver && p.field.length < 5) {
        say(g, 'Defendolution reacts!');
        spend(g, saver);
        p.beaten.splice(p.beaten.indexOf(old), 1);
        Object.assign(old, { type: 'defender', level: old.stage, name: old.name, mod: 0 });
        p.field.push(old);
        say(g, `${old.name} joins the field as a defender.`);
      }
    }
    // A new evolver has come into play.
    function evolverIn(g, i) {
      const p = g.players[i];
      if (!p.cpu) return;
      if (p.evolver.name === 'Bomba') {
        const dead = p.hand.filter(c => def(c) && c.level > 9);
        dead.forEach(c => G.move(g, c.uid, 'deck'));
        if (dead.length) { G.shuffle(p.deck, g.rng); dead.forEach(() => G.draw(g, i, false)); say(g, `Bomba swaps ${dead.length} card(s).`); }
      }
      if (p.evolver.name === 'Badomba') p.badomba = g.turnCount + (g.turn === i ? 2 : 1);
    }

    function turnStart(g) {
      const i = g.turn, p = g.players[i];
      if (!p.cpu) return;
      p.shieldNote = 0;
      g.bonus += p.nextBonus; p.nextBonus = 0;
      const squid = inField(g, i, 'Steal Squid');
      if (squid && g.lastRoll > g.roll) { g.roll = g.lastRoll; say(g, `Steal Squid changes the turn roll to ${g.roll}.`); }
      if (inField(g, i, 'Darkwater Shaman')) freePlay(g, i, strong(p.pile.filter(d => def(d) && d.realm === 'Ocean' && d.level >= 2 && d.level <= 3)));
      p.effects.filter(c => c.name === 'Blubreator' && !c.down).forEach(c => {
        freePlay(g, i, p.pile.find(d => d.name === 'Blub Blast'));
        c.turns = (c.turns || 0) + 1;
        if (c.turns >= 3) spend(g, c);
      });
      p.returning.splice(0).forEach(uid => {
        const at = G.find(g, uid);
        if (at && at.zone === 'pile' && G.move(g, uid, 'field', i)) { at.c.mod = -Math.floor(at.c.power / 2); say(g, `${at.c.name} returns with half power.`); }
      });
    }
    // Kranpole may search instead of drawing. Returns the card taken.
    function insteadOfDraw(g, i) {
      const p = g.players[i];
      if (!p.cpu || p.evolver.name !== 'Kranpole' || p.hand.some(c => def(c) && c.level <= 3)) return null;
      const d = strong(p.deck.filter(c => def(c) && c.level === 2 && c.realm === 'Ocean'));
      if (!d) return null;
      G.move(g, d.uid, 'hand'); G.shuffle(p.deck, g.rng); say(g, 'Kranpole searches instead of drawing.');
      return d;
    }
    function turnEnd(g) {
      g.players.forEach((p, i) => {
        if (!p.cpu) return;
        p.field.filter(c => c.name === 'Meltalon').forEach(c => { c.mod -= 50; say(g, 'Meltalon loses 50 power.'); if (!pow(c)) destroy(g, c.uid, 'ability', i); });
        if (i !== g.turn) return;
        p.field.filter(c => c.doomed).forEach(c => destroy(g, c.uid, 'ability', i));
        p.effects.filter(c => c.name === 'Animech Cells' && !c.down).forEach(c => { if (roll(g, i, c, n => +(n > 2)) <= 2) spend(g, c); });
        p.field.filter(c => c.borrowed).forEach(c => { delete c.borrowed; G.move(g, c.uid, 'field', c.owner === undefined ? 1 - i : c.owner); });
      });
    }

    // Effectors: each entry says whether playing it now helps, and does it.
    const worth = l => l.reduce((s, c) => s + pow(c) + 50, 0);
    const E = {
      'Eyes of the Oasis': { want: (g, i, p) => p.deck.length > 6, run(g, i, p, f, c) {
        const n = roll(g, i, c), d = strong(p.deck.slice(-n).filter(d => def(d) && d.realm === 'Desert'));
        if (d) G.move(g, d.uid, 'hand'); G.shuffle(p.deck, g.rng); if (d) say(g, `${d.name} goes to hand.`); } },
      'Pit of Bara-Kai': { want: (g, i, p, f) => f.effects.length && p.field.some(d => d.realm === 'Desert'), run(g, i, p, f, c) {
        f.effects.slice(0, p.field.filter(d => d.realm === 'Desert').length).forEach(e => destroy(g, e.uid, 'ability', i, c)); } },
      'Guzzlorp the Devourer': { want: (g, i, p, f) => worth(f.field.filter(d => d.level <= 4)) > worth(p.field.filter(d => d.level <= 4)), run(g, i, p, f, c) {
        let n = 1; while (n === 1) n = roll(g, i, c);
        g.players.forEach((q, j) => q.field.filter(d => d.level <= n).forEach(d => destroy(g, d.uid, 'ability', i, c))); } },
      'Floating Temples of Tempfloaty': { want: (g, i, p) => p.pile.filter(def).length >= 3, run(g, i, p) {
        const groups = {}; p.pile.filter(def).forEach(d => (groups[d.realm] = groups[d.realm] || []).push(d));
        const same = Object.values(groups).find(l => l.length >= 3), three = (same || p.pile.filter(def)).slice(0, 3);
        three.forEach(d => G.move(g, d.uid, 'deck')); G.shuffle(p.deck, g.rng);
        if (same && G.draw(g, i, false)) say(g, `${p.name} draws a card.`); } },
      'Evolance': { want: (g, i, p, f) => g.turnCount > 1 && f.field.some(d => pow(d) < pow(p.evolver)), run(g, i, p) { p.evolance = g.turnCount; } },
      'Voidgrave Return': { want: (g, i, p) => p.hand.length > 1 && p.field.length < 5 && p.pile.some(d => def(d) && d.level < p.evolver.stage + 6 && d.realm === p.evolver.realm), run(g, i, p) {
        if (freePlay(g, i, strong(p.pile.filter(d => def(d) && d.level < p.evolver.stage + 6 && d.realm === p.evolver.realm)))) { const w = worstInHand(p); if (w) sacrifice(g, w); } } },
      'Ultimate Sacrifice': { want: (g, i, p, f) => f.evolver.stage === 5 && p.evolver.stage < 5, run(g, i, p) {
        say(g, `${p.evolver.name} is sacrificed.`); p.beaten.push(p.evolver); p.evolver = p.evolvers.shift(); G.voidEvolver(g, 1 - i); } },
      'Aqlantis': { want: (g, i, p) => p.field.length < 5 && p.pile.some(d => def(d) && d.realm === 'Ocean'), run(g, i, p, f, c) {
        let n = 1; while (n === 1) n = roll(g, i, c);
        freePlay(g, i, strong(p.pile.filter(d => def(d) && d.realm === 'Ocean' && d.level <= n))); } },
      'Mark of Kranchon': { want: (g, i, p) => markPair(p), run(g, i, p) {
        const [a, b] = markPair(p); a.mod += pow(b) - pow(a); a.doomed = true; say(g, `${a.name}'s power becomes ${pow(a)} this turn.`); } },
      'Sinister Step Stones': { want: (g, i, p) => p.deck.length > 2 && (p.hand.some(d => def(d) && d.realm === 'Ocean') || p.hand.length <= 2), run(g, i, p) {
        G.draw(g, i, false); G.draw(g, i, false);
        const d = worstInHand(p, d => def(d) && d.realm === 'Ocean');
        if (d) sacrifice(g, d); else p.hand.slice().forEach(h => sacrifice(g, h)); } },
      'Bolide Comet': { want: (g, i, p, f) => f.effects.length, run(g, i, p, f, c) { destroy(g, f.effects[0]?.uid, 'ability', i, c); } },
      'Round Table of the Rerealmer': { want: (g, i, p) => tablePair(p), run(g, i, p) { const [d, realm] = tablePair(p); d.wasRealm = d.realm; d.realm = realm; say(g, `${d.name} is now ${realm}.`); } },
      'Tozek and Tozuk': { want: (g, i, p, f) => g.turnCount > 1 && p.field.length > 1 && f.field.some(d => pow(d) >= pow(strong(p.field)) && pow(d) < p.field.reduce((s, c) => s + pow(c), 0)), run(g, i, p) { p.together = g.turnCount; } },
      'Omni-realm Telescope': { want: (g, i, p) => p.deck.length > 1 && p.field.length < 5, run(g, i, p) {
        const top = p.deck[p.deck.length - 1];
        say(g, `The top card is ${top.name}.`);
        if (def(top)) freePlay(g, i, top); else G.move(g, top.uid, 'pile'); } },
      'Diestruction': { want: (g, i, p, f) => worth(f.field) > worth(p.field) + 150, run(g, i, p, f, c) {
        if (roll(g, i, c, n => +(n >= 5)) >= 5) g.players.forEach(q => q.field.slice().forEach(d => destroy(g, d.uid, 'ability', i, c))); else G.move(g, c.uid, 'hand'); } },
      'Eternity Amulet': { want: (g, i, p, f) => g.turnCount > 1 && p.field.some(a => f.field.some(d => pow(d) < pow(a))), run(g, i, p) { strong(p.field).amulet = true; say(g, `${strong(p.field).name} wears the Eternity Amulet.`); } },
    };
    function markPair(p) {
      const a = weak(p.field.filter(d => d.realm === 'Ocean' && d.level >= 2 && d.level <= 3));
      const b = a && strong(p.pile.filter(d => def(d) && d.realm === 'Ocean'));
      return b && pow(b) > pow(a) + 100 ? [a, b] : null;
    }
    function tablePair(p) {
      const juice = p.hand.find(c => c.juice), d = juice && strong(p.field.filter(d => d.realm !== juice.juice));
      return d && !p.field.some(x => x.realm === juice.juice) ? [d, juice.juice] : null;
    }
    const REACTS = ['Scale of Betrayal', 'Defendolution', 'Hydrolectro Shot', 'Mace of the Mad 6', 'Juice Cancellation Station'];
    const STAYS = ['Dice Time Shifter', 'Memory Crusher', 'Blubreator', 'Altar of Demise', 'Animech Cells', 'Big Bag of Oats'];

    // Play one effector from hand, if one is useful.
    function playEffector(g) {
      const i = g.turn, p = g.players[i], f = g.players[1 - i];
      for (const c of p.hand.filter(c => c.type === 'effector')) {
        if (G.whyNot(g, c)) continue;
        if (REACTS.includes(c.name)) { if (p.effects.length < 3 && G.play(g, c.uid, true)) return true; continue; }
        if (c.juice) { if (g.turnCount > 1 && p.field.some(d => d.realm === c.juice)) return G.play(g, c.uid); continue; }
        if (c.rollfruit) { if (p.hand.some(d => def(d) && d.level > G.energyLeft(g) && d.level <= G.energyLeft(g) + 3)) return G.play(g, c.uid); continue; }
        if (STAYS.includes(c.name)) {
          if (c.name === 'Altar of Demise' && p.hand.length < 3) continue;
          if (!G.play(g, c.uid)) continue;
          if (c.name === 'Memory Crusher') { c.number = roll(g, i, c, () => 1); }
          return true;
        }
        const e = E[c.name];
        if (!e || !e.want(g, i, p, f) || !G.play(g, c.uid)) continue;
        e.run(g, i, p, f, c);
        const at = G.find(g, c.uid);
        if (at && at.zone === 'effects') G.move(g, c.uid, 'pile');
        return true;
      }
      return false;
    }

    // Once-a-turn abilities. Each returns true if it did something.
    const OAT = {
      'Citadelephant': (g, i, c) => { const a = roll(g, i, c), b = roll(g, 1 - i, null); if (a > b) G.draw(g, i, false); return true; },
      'Karakator Summoner': (g, i, c, p) => { if (!p.deck.some(d => /karakator/i.test(d.name))) return false; if (roll(g, i, c, n => +(n >= 5)) >= 5) { sacrifice(g, c); freePlay(g, i, strong(p.deck.filter(d => /karakator/i.test(d.name)))); G.shuffle(p.deck, g.rng); } return true; },
      'Jubbablub': (g, i, c, p, f) => { const b = p.field.find(d => d.name === 'Blub Blast'); if (!b || !f.field.length) return false; sacrifice(g, b); destroy(g, strong(f.field).uid, 'ability', i, c); return true; },
      'Aquatomic Abomination': (g, i, c, p, f) => {
        const n = roll(g, i, c, n => [0, f.effects.length ? 2 : 0, f.effects.length ? 2 : 0, f.field.length ? 3 : -3, f.field.length ? 3 : -3, f.evolver.stage < 5 ? 5 : 0, -5][n]);
        if (n <= 2) { const t = f.effects[0] || p.effects[0]; if (t) destroy(g, t.uid, 'ability', i, c); }
        else if (n <= 4) { const t = strong(f.field) || weak(p.field); if (t) destroy(g, t.uid, 'ability', i, c); }
        else if (n === 5) { if (f.evolver.stage < 5) G.voidEvolver(g, 1 - i); }
        else destroy(g, c.uid, 'ability', i, c);
        return true; },
      'Soul Ingurger': (g, i, c, p) => { const h = p.hand.length > 2 && (worstInHand(p, d => def(d) && d.realm === 'Dark') || worstInHand(p)); if (!h) return false; const n = def(h) && h.realm === 'Dark' ? 100 : 50; sacrifice(g, h); c.mod += n; say(g, `Soul Ingurger gains ${n} power.`); return true; },
      'Altar of Demise': (g, i, c, p) => { const h = p.hand.length > 2 && worstInHand(p); if (!h) return false; sacrifice(g, h); c.fed = (c.fed || 0) + 1; if (c.fed >= 3) { spend(g, c); say(g, 'The Altar of Demise voids an evolver!'); G.voidEvolver(g, 1 - i); } return true; },
      'Ock': (g, i, c, p) => { const h = p.hand.find(d => def(d) && d.level > 9); if (!h) return false; G.move(g, h.uid, 'deck'); G.shuffle(p.deck, g.rng); G.draw(g, i, false); say(g, 'Ock swaps a card.'); return true; },
      'Captain Bombadeer': (g, i, c, p, f) => { if (!f.effects.length) return false; const n = roll(g, i, c, n => +(n === 3 || n === 4)); if (n === 3 || n === 4) destroy(g, f.effects[0]?.uid, 'ability', i, c); return true; },
      'Ultemo Totemo': (g, i, c, p, f) => { const a = strong(p.field); if (g.turnCount < 2 || !a || pow(c) <= 190 || !f.field.some(d => pow(d) >= pow(a) && pow(d) < pow(a) + 100)) return false; c.mod -= 100; a.turnMod += 100; say(g, `Ultemo Totemo gives ${a.name} 100 power.`); return true; },
      'Infinitotemus': (g, i, c, p) => { const d = p.deck.length < 8 && strong(p.pile.filter(d => def(d) && d.realm === 'Forest')); if (!d) return false; G.move(g, d.uid, 'deck'); say(g, `Infinitotemus returns ${d.name} to the deck.`); return true; },
    };
    function useOat(g) {
      const i = g.turn, p = g.players[i], f = g.players[1 - i];
      for (const c of [p.evolver, ...p.field, ...p.effects.filter(c => !c.down)]) {
        const run = OAT[c.name];
        if (!run) continue;
        const times = g.oats.filter(u => u === c.uid).length;
        const bag = times === 1 && !g.bagged && p.effects.some(e => e.name === 'Big Bag of Oats' && !e.down);
        if (times && !bag) continue;
        if (!run(g, i, c, p, f)) continue;
        if (bag) g.bagged = true;
        g.oats.push(c.uid);
        return true;
      }
      return false;
    }

    // Attacks that need a card: the evolver (Evolance, Badomba) and combined attacks (Tozek and Tozuk).
    function specialAttack(g) {
      const i = g.turn, p = g.players[i], f = g.players[1 - i];
      if (g.turnCount < 2) return false;
      if (p.evolance === g.turnCount || p.badomba === g.turnCount) {
        const me = p.evolver, t = strong(f.field.filter(d => pow(d) < pow(me)));
        if (t) { p.evolance = p.badomba = 0; say(g, `${me.name} (${pow(me)}) attacks ${t.name} (${pow(t)}).`); destroy(g, t.uid, 'attack', i, me); return true; }
      }
      if (p.together === g.turnCount) {
        const team = p.field.filter(c => !c.attacked), sum = team.reduce((s, c) => s + pow(c), 0);
        const t = strong(f.field.filter(d => pow(d) < sum));
        if (t && team.length > 1) { team.forEach(c => { c.attacked = true; }); say(g, `${team.map(c => c.name).join(' + ')} (${sum}) attack ${t.name} (${pow(t)}).`); destroy(g, t.uid, 'attack', i, team[0]); return true; }
      }
      return false;
    }
    // Eternity Amulet: the voided defender is kept beside its winner.
    function amulet(g, a, d) {
      const i = g.turn, p = g.players[i];
      if (!a.amulet || !p.field.includes(a)) return;
      const at = G.find(g, d.uid);
      if (!at || at.zone !== 'pile' || p.effects.length >= 4) return;
      g.players[at.i].pile.splice(g.players[at.i].pile.indexOf(d), 1);
      p.effects.push(d); d.owner = at.i; a.amulet = false; a.mod += d.power; d.tied = a.uid;
      say(g, `Eternity Amulet: ${a.name} gains ${d.power} power.`);
    }
    // Keep tied cards honest and restore changed realms after any card moves.
    function moved(g, c, zone) {
      if (zone !== 'field' && c.wasRealm) { c.realm = c.wasRealm; delete c.wasRealm; }
      if (zone !== 'field') { delete c.bans; delete c.doomed; delete c.borrowed; delete c.amulet; delete c.extra; delete c.set; }
      g.players.forEach((p, i) => {
        p.effects.filter(e => e.tied === c.uid && zone !== 'field').forEach(e => { delete e.tied; G.move(g, e.uid, 'pile', e.owner); });
      });
      if (c.tied && zone !== 'effects') { const a = G.find(g, c.tied); delete c.tied; if (a && a.zone === 'field') G.move(g, a.c.uid, 'pile'); }
    }

    const names = [...Object.keys(E), ...Object.keys(OAT), ...REACTS, ...STAYS, ...VOIDERS];
    return { names, destroy, rolled, played, cancelsJuice, evolverVoid, evolverIn, turnStart, insteadOfDraw, turnEnd, playEffector, useOat, specialAttack, amulet, moved };
  }
  if (typeof module !== 'undefined') module.exports = Abilities; else root.Abilities = Abilities;
})(this);
