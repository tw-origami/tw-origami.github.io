(() => {
  const app = document.getElementById('app'), box = document.getElementById('box');
  Builder.load();
  const decks = () => Object.keys(CARDS.decks);
  let build = null, buildFor = 0;
  const setup = { cpu: true, names: ['Player 1', 'Player 2'], deck: Object.keys(CARDS.decks).slice(0, 2) };
  let g = null, picked = [], sel = null, hidden = false, note = '', timer = null;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const btn = (act, val, label, cls = '') => `<button class="${cls}" data-act="${act}" data-val="${val}">${label}</button>`;
  const choice = (act, val, on, label) => `<button class="choice${on ? ' on' : ''}" aria-pressed="${on}" data-act="${act}" data-val="${val}">${on ? '✓ ' : ''}${label}</button>`;
  const shade = document.getElementById('turn');
  const FACES = '⚀⚁⚂⚃⚄⚅';
  let rolling = null;
  function stopRoll() { clearInterval(rolling); clearTimeout(rolling); rolling = null; }
  // Tumble the die, land on "value", then run "done".
  function rollDie(title, value, done) {
    stopRoll();
    shade.innerHTML = `<h2>${title}</h2><div class="dice tumbling" aria-hidden="true">${FACES[0]}</div><p class="result" role="status">Rolling…</p><div class="reveal"></div>`;
    if (!shade.open) shade.showModal();
    const die = shade.querySelector('.dice');
    let n = 0;
    rolling = setInterval(() => {
      die.textContent = FACES[(n * 5 + 2) % 6];
      if (++n < 11) return;
      stopRoll();
      die.textContent = FACES[value - 1];
      die.classList.remove('tumbling');
      shade.querySelector('.result').textContent = `Rolled ${value}`;
      done(shade.querySelector('.reveal'));
    }, 90);
  }
  const ok = '<p><button class="big" data-act="ok">OK</button></p>';
  // Shown when a turn begins. The computer's card stays secret.
  function announce() {
    if (!g || g.winner !== null) return;
    const p = Game.me(g), c = g.drawn;
    rollDie(`${esc(p.name)}'s turn`, g.roll, slot => {
      if (p.cpu) { rolling = setTimeout(() => shade.close(), 900); return; }
      slot.innerHTML = (c ? `<h2>You drew ${esc(c.name)}!</h2><img class="drawn" src="${c.img}" alt="${esc(c.name)}">` : '<p>No card drawn this turn.</p>') + ok;
      slot.querySelector('button').focus();
    });
  }

  const RULES = `<h2>How to play</h2><ol>
    <li><b>Turn total = turn roll + both evolver stages.</b> The levels of the defenders you play must fit in it.</li>
    <li>Play up to 2 cards. Effectors can go face up or face down.</li>
    <li><b>Tap any card</b> to read it and see what you can do with it.</li>
    <li>Attack: tap your defender, choose Attack, then tap a rival defender. Higher power wins; a tie voids both.</li>
    <li>No rival defenders? Pick one or more attackers and attack their evolver. Higher total voids it; a tie voids everything; lower does nothing.</li>
    <li>Lose your stage 5 evolver and you lose.</li></ol>
    <p><b>Card abilities:</b> read the card, then do it yourself with the card buttons and the Tools button (draw, roll, search). Juice cards and Rollfruit Tree happen automatically. The computer uses its own cards\u2019 abilities by itself.</p>`;

  function renderSetup() {
    const player = i => `<fieldset><legend>${i && setup.cpu ? 'Computer' : 'Player ' + (i + 1)}</legend>
      ${i && setup.cpu ? '' : `<label>Name <input data-name="${i}" maxlength="12" value="${esc(setup.names[i])}"></label>`}
      <div class="row">${decks().map(d => choice('deck' + i, esc(d), setup.deck[i] === d, `<img src="${CARDS.cards[CARDS.decks[d].cards[0]].img}" alt="">${esc(d)}`)).join('')}</div>
      <div class="row">${btn('build', i, CARDS.decks[setup.deck[i]].own ? 'Change this deck' : 'Make my own deck')}</div></fieldset>`;
    app.innerHTML = `<div class="setup"><h1>Evolvers — home play</h1>
      <div class="row">${choice('cpu', '1', setup.cpu, 'Play the computer')}${choice('cpu', '', !setup.cpu, 'Two players')}</div>
      ${player(0)}${player(1)}
      <div class="row">${btn('start', '', 'Start', 'big')}${btn('rules', '', 'How to play')}</div></div>`;
  }

  const viewer = () => (g.players[1].cpu ? 0 : g.turn);
  function card(c, tags = [], cls = '', secret = false) {
    cls += ' ' + realmClass(c) + (sel === c.uid ? ' sel' : '');
    const label = secret ? 'Face-down card' : c.name + (c.power !== undefined ? `, power ${Game.power(c)}` : '');
    const changed = !secret && c.power !== undefined && Game.power(c) !== c.power;
    return `<button class="card ${cls}" data-act="card" data-val="${c.uid}" aria-label="${esc(label)}">
      ${secret ? '<span class="back">FACE<br>DOWN</span>' : `<img src="${c.img}" alt="">`}
      ${changed ? `<span class="pow">Now ${Game.power(c)}</span>` : ''}
      ${tags.map(t => `<span class="tag">${t}</span>`).join('')}</button>`;
  }
  const pips = (n, on, cls = '') => Array.from({ length: n }, (_, k) => `<i class="pip ${cls}${k < on ? ' on' : ''}"></i>`).join('');
  const realmClass = c => (c.type === 'effector' ? 'fx' : c.type === 'evolver' ? 'evo-c' : 'r-' + c.realm);

  function panel(i) {
    const p = g.players[i], active = i === g.turn;
    const strike = active && Game.evolverCanAttack(g), on = picked.includes(p.evolver.uid);
    return `<section class="zone champ ${active ? 'active' : ''}">${card(p.evolver, on ? ['✓ PICKED'] : strike ? ['⚔ CAN ATTACK'] : [], 'sm' + (strike ? ' can' : ''))}
      <div class="info">${active ? '<span class="turn">▶ YOUR TURN</span>'.replace('YOUR', p.cpu ? 'ITS' : 'YOUR') : `<span class="zl">${i === viewer() ? 'You' : p.cpu ? 'The boss' : 'Opponent'}</span>`}
      <span class="who">${esc(p.name)}</span>
      <span class="hex"><b>${Game.power(p.evolver)}</b><small>POWER</small></span>
      <span>${esc(p.evolver.name)}</span>
      <span>Stage ${p.evolver.stage} of 5</span><span class="pips" aria-hidden="true">${pips(5, p.evolver.stage, 'stage')}</span>
      <span>Hand ${p.hand.length} · Deck ${p.deck.length}</span>
      ${strike ? btn('attack', p.evolver.uid, on ? 'Cancel attack' : '⚔ Evolver attack', 'small big') : ''}
      ${btn('pile', i, `Discard pile (${p.pile.length})`, 'small')}
      ${p.beaten.length ? btn('evopile', i, `Voided evolvers (${p.beaten.length})`, 'small') : ''}</div></section>`;
  }
  function zones(i, mineRow) {
    const p = g.players[i], v = viewer();
    const field = p.field.map(c => {
      const aim = picked.length === 1 && i !== g.turn;
      const on = picked.includes(c.uid);
      return card(c, on ? ['✓ PICKED'] : aim ? ['◎ TARGET'] : c.attacked ? ['USED'] : c.owner !== undefined ? ['BORROWED'] : [], on ? 'picked' : aim ? 'aim' : '');
    }).join('');
    const effects = p.effects.map(c => card(c, c.down ? ['FACE DOWN'] : [], c.down ? 'down' : '', c.down && i !== v)).join('');
    const whose = mineRow ? 'Your' : 'Their';
    const box_ = (title, list, html, empty) => `<section class="zone"><div class="zl"><span>${whose} ${title}</span><span>${list.length}</span></div>
      <div class="cards">${html || `<div class="empty">${empty}</div>`}</div></section>`;
    const d = box_('defenders', p.field, field, 'No defenders in play');
    const e = box_('effectors', p.effects, effects, 'No effectors in play');
    return `<div class="zones ${mineRow ? 'mine' : 'theirs'}">${mineRow ? d + e : e + d}</div>`;
  }

  function render() {
    if (!g && build) { app.innerHTML = Builder.html(build); return; }
    if (!g) return renderSetup();
    if (hidden) {
      app.innerHTML = `<div class="setup"><h1>Pass to ${esc(Game.me(g).name)}</h1><p>No peeking!</p>${btn('reveal', '', `I'm ${esc(Game.me(g).name)}`, 'big')}</div>`;
      return;
    }
    const v = viewer(), mine = g.players[v];
    const myTurn = g.winner === null && !Game.me(g).cpu;
    const sum = Game.me(g).field.filter(c => picked.includes(c.uid)).reduce((s, c) => s + Game.power(c), 0);
    const hand = mine.hand.map(c => {
      const yours = myTurn && g.turn === v, no = yours && Game.whyNot(g, c);
      return card(c, no ? ['✕ NOT YET'] : yours ? ['✓ READY'] : [], (no ? 'used' : yours ? 'can' : '') + ' lg');
    }).join('');
    const hint = note || (!myTurn ? `${Game.me(g).name} is playing…`
      : picked.length ? (Game.foe(g).field.length ? 'Tap a rival defender to attack it.' : 'Attack the evolver, or add more attackers.')
      : 'Tap a card to read it and use it.');
    const total = Game.total(g), left = Game.energyLeft(g);
    app.innerHTML = `<div class="board">
      <div class="a-them">${panel(1 - v)}</div><div class="a-theirz">${zones(1 - v, false)}</div>
      <div class="a-bar bar">
        <span class="die" role="img" aria-label="turn roll ${g.roll}">${FACES[g.roll - 1]}</span>
        <span class="meter"><span class="pt">Energy · ${left} of ${total}</span><span class="pips" aria-hidden="true">${pips(total, left, 'point')}</span></span>
        <span class="meter"><span class="pt">Moves ${g.plays}/${g.maxPlays}</span><span class="pips" aria-hidden="true">${pips(g.maxPlays, g.plays, 'play')}</span></span>
        <span class="vs" aria-hidden="true">VS</span>
        <span class="hint" role="status">${esc(hint)}</span>
        ${picked.length && !Game.foe(g).field.length ? btn('charge', '', `Attack evolver (${sum} vs ${Game.power(Game.foe(g).evolver)})`, 'big') : ''}
        ${btn('tools', '', 'Tools')} ${myTurn ? btn('end', '', 'End turn', 'big go') : ''}
      </div>
      <div class="a-me">${panel(v)}</div><div class="a-myz">${zones(v, true)}</div>
      <div class="a-hand"><div class="handlabel"><h2>${mine.cpu ? esc(mine.name) + "'s hand" : 'Your hand'}</h2><span>${esc(mine.name)} · ${mine.hand.length} card${mine.hand.length === 1 ? '' : 's'}<br>✓ READY cards can be played</span></div>
        <div class="row hand">${hand}</div></div>
      <aside class="a-side">${selected()}
        <section class="zone log"><div class="zl"><span>Announcer</span></div><ol>${g.log.slice(0, 14).map((m, k) => `<li class="${k ? '' : 'new'}">${esc(m)}</li>`).join('')}</ol></section></aside>
      </div>
      ${g.winner !== null ? `<div class="win"><div><h2>★ ${esc(g.players[g.winner].name)} wins! ★</h2>${btn('again', '', 'Play again', 'big')}</div></div>` : ''}`;
  }

  function open(html) {
    box.innerHTML = html + '<p><button data-act="close">Close</button></p>';
    if (!box.open) box.showModal();
  }
  // The selected card, large, with every move that makes sense where it is.
  function selected() {
    const none = '<section class="zone picker idle"><div class="zl"><span>Selected card</span></div><p>Tap any card to see it here.</p></section>';
    if (!sel) return none;
    const uid = sel, v = viewer();
    let at = Game.find(g, uid), evo = null;
    g.players.forEach((p, i) => { if (p.evolver.uid === uid) evo = { c: p.evolver, i, zone: 'evolver' }; const old = p.beaten.find(c => c.uid === uid); if (old) evo = { c: old, i, zone: 'beaten' }; });
    at = at || evo;
    if (!at) return none;
    const { c, i, zone } = at;
    // Never show a card the person holding the screen isn't allowed to see.
    if (i !== v && (zone === 'hand' || (zone === 'effects' && c.down && g.players[i].cpu === false))) {
      if (zone === 'hand') return none;
      return `<section class="zone picker"><div class="zl"><span>Face-down card</span></div><div class="acts">${btn('flip', uid, 'Flip up (use it)', 'big')}${btn('unsel', '', 'Cancel')}</div></section>`;
    }
    const own = i === g.turn, b = (act, label, cls) => btn(act, uid, label, cls);
    const acts = [];
    const nudge = () => acts.push(b('p-100', 'Power −100'), b('p-10', '−10'), b('p+10', '+10'), b('p+100', 'Power +100'));
    if (g.winner === null) {
      if (zone === 'hand') {
        if (own && c.type === 'defender') acts.push(b('play', 'Play it!', 'big go'));
        if (own && c.type === 'effector') acts.push(b('play', 'Play it!', 'big go'), b('down', 'Set face down'));
        acts.push(b('to:field', 'Free play (ability)'), b('to:pile', 'Void / sacrifice'), b('to:deck', 'To bottom of deck'));
        if (c.type !== 'defender') acts.splice(acts.findIndex(a => a.includes('to:field')), 1);
      }
      if (zone === 'field') {
        if (own && Game.canAttack(g) && !c.attacked) acts.push(b('attack', picked.includes(uid) ? 'Cancel attack' : 'Attack', 'big'));
        nudge();
        acts.push(b('ready', 'Can attack again'), b('to:pile', 'Void'), b('to:hand', 'Back to hand'), b('to:deck', 'To bottom of deck'), b('control', 'Switch sides'));
      }
      if (zone === 'effects') acts.push(b('flip', c.down ? 'Flip up (use it)' : 'Turn face down', 'big'), b('to:pile', 'Void'), b('to:hand', 'Back to hand'));
      if (zone === 'evolver') { if (own && Game.evolverCanAttack(g)) acts.push(b('attack', picked.includes(uid) ? 'Cancel attack' : 'Attack', 'big')); nudge(); acts.push(b('evolve', 'Void this evolver')); }
      if (zone === 'beaten') acts.push(b('revive', 'Bring back as defender', 'big'));
      if (zone === 'pile') acts.push(b('to:hand', 'To hand'), ...(c.type === 'defender' ? [b('to:field', 'Free play')] : []), b('to:deck', 'To bottom of deck'));
      if (zone === 'deck') acts.push(b('to:hand', 'To hand'), ...(c.type === 'defender' ? [b('to:field', 'Free play')] : []), b('to:pile', 'Void'));
    }
    const why = zone === 'hand' && own ? Game.whyNot(g, c) : null;
    return `<section class="zone picker"><div class="zl"><span>Selected card</span></div>
      <div class="spot"><img class="big-card" src="${c.img}" alt="${esc(c.name)}"></div>
      ${c.power !== undefined ? `<p><b>${esc(c.name)}</b> · power now <b>${Game.power(c)}</b></p>` : `<p><b>${esc(c.name)}</b></p>`}
      ${why ? `<p>✕ ${esc(why)}</p>` : ''}<div class="acts">${acts.join('')}${btn('unsel', '', 'Cancel')}</div></section>`;
  }
  function list(title, cards, extra = '') {
    open(`<h2>${title}</h2><div class="row">${cards.map(c => card(c)).join('') || '<p>Empty.</p>'}</div>${extra}`);
  }
  // The discard pile (the rule book calls it the void), with take-back buttons under each card.
  function pileList(i) {
    const p = g.players[i];
    const takes = c => (g.winner !== null ? '' : btn('to:hand', c.uid, 'Take to hand', 'big') +
      (c.type === 'defender' ? btn('to:field', c.uid, 'Free play') : '') + btn('to:deck', c.uid, 'Bottom of deck'));
    open(`<h2>${esc(p.name)}: discard pile (void)</h2><div class="row">${p.pile.slice().reverse().map(c => `<div class="discard">${card(c)}${takes(c)}</div>`).join('') || '<p>Empty.</p>'}</div>`);
  }
  // Voided evolvers. A card such as Defendolution can bring one back as a defender.
  function evoList(i) {
    const p = g.players[i];
    open(`<h2>${esc(p.name)}: voided evolvers</h2><div class="row">${p.beaten.slice().reverse().map(c => `<div class="discard">${card(c)}${g.winner === null ? btn('revive', c.uid, 'Bring back as defender', 'big') : ''}</div>`).join('') || '<p>None yet.</p>'}</div>`);
  }
  function tools() {
    open(`<h2>Tools for card abilities</h2>
      ${g.players.map((p, i) => `<p><b>${esc(p.name)}</b></p><div class="row">${btn('draw', i, 'Draw 1')}${btn('pile', i, `Discard pile (${p.pile.length})`)}${btn('evopile', i, `Voided evolvers (${p.beaten.length})`)}${i === viewer() ? btn('search', i, 'Search deck') : ''}${btn('shuffle', i, 'Shuffle deck')}${i !== viewer() ? btn('random', i, 'Void a random hand card') : ''}</div>`).join('')}
      <div class="row">${btn('roll', '', 'Roll a die')}${btn('reroll', '', 'Re-roll turn roll')}${btn('bonus', '', 'Turn total +1')}${btn('extra', '', 'Extra play')}</div>
      <p id="out" role="status"></p><details><summary>What happened</summary>${g.log.slice(0, 30).map(esc).join('<br>')}</details>
      <div class="row">${btn('rules', '', 'How to play')}${btn('quit', '', 'New game')}</div>`);
  }

  function cpuTurn() {
    clearTimeout(timer);
    if (!g || g.winner !== null || !Game.me(g).cpu) return;
    timer = setTimeout(() => {
      if (box.open || shade.open) return cpuTurn(); // wait while someone is reading
      if (Game.cpuStep(g)) render();
      else { Game.endTurn(g); render(); announce(); }
      cpuTurn();
    }, 1200);
  }
  function start() {
    g = Game.newGame({ players: [0, 1].map(i => ({ name: i && setup.cpu ? 'Computer' : setup.names[i].trim() || 'Player ' + (i + 1), deck: setup.deck[i], cpu: !!i && setup.cpu })) });
    picked = []; sel = null; note = ''; hidden = !setup.cpu;
    render(); if (!hidden) announce(); cpuTurn();
  }

  function act(act, val) {
    if (act === 'close') return box.close();
    if (act === 'ok') return shade.close();
    if (act === 'rules') return open(RULES);
    if (!g) {
      if (act === 'build') { buildFor = +val; build = Builder.begin(setup.deck[buildFor]); render(); return window.scrollTo(0, 0); }
      if (build) {
        const done = Builder.act(build, act, val);
        if (done === null) return render();
        if (done) setup.deck[buildFor] = done;
        build = null; return render();
      }
      if (act === 'cpu') setup.cpu = !!val;
      if (act === 'deck0') setup.deck[0] = val;
      if (act === 'deck1') setup.deck[1] = val;
      if (act === 'start') return start();
      return render();
    }
    note = '';
    if (act === 'quit' || act === 'again') {
      if (act === 'quit' && !confirm('Quit this game?')) return;
      clearTimeout(timer); stopRoll(); shade.close(); g = null; box.close(); return render();
    }
    if (act === 'reveal') { hidden = false; render(); return announce(); }
    if (act === 'card') {
      // Second tap of an attack: a rival defender while one attacker is picked.
      const at = Game.find(g, val);
      if (!box.open && picked.length === 1 && at && at.zone === 'field' && at.i !== g.turn) {
        if (picked[0] === Game.me(g).evolver.uid) Game.evolverAttack(g, val); else Game.attackDefender(g, picked[0], val);
        picked = []; return render();
      }
      sel = val; box.close();
      return render();
    }
    if (act === 'unsel') { sel = null; return render(); }
    if (act === 'pile') return pileList(+val);
    if (act === 'evopile') return evoList(+val);
    if (act === 'revive') {
      const i = g.players.findIndex(p => p.beaten.some(c => c.uid === val));
      if (i >= 0 && !Game.reviveEvolver(g, i, val)) note = 'No free defender zone.';
      sel = null; box.close(); return render();
    }
    if (act === 'tools') return tools();
    const out = m => { g.log.unshift(m); render(); tools(); document.getElementById('out').textContent = m; };
    if (act === 'draw') { Game.draw(g, +val, false); return out(`${g.players[val].name} drew a card.`); }
    if (act === 'shuffle') { Game.shuffle(g.players[val].deck, g.rng); return out('Deck shuffled.'); }
    if (act === 'random') {
      const h = g.players[val].hand;
      if (!h.length) return out('That hand is empty.');
      const c = h[Math.floor(g.rng() * h.length)];
      Game.move(g, c.uid, 'pile'); return out(`${c.name} was voided from the hand.`);
    }
    if (act === 'search') return list('Your deck (shuffle afterwards)', g.players[val].deck.slice().sort((a, b) => a.name.localeCompare(b.name)));
    if (act === 'roll') { const n = Game.d6(g); Game.rolled(g, viewer(), n); out(`Die roll: ${n}`); return rollDie('Die roll', n, slot => { slot.innerHTML = ok; }); }
    if (act === 'reroll') { g.roll = Game.d6(g); out(`Turn roll is now ${g.roll}.`); return rollDie('New turn roll', g.roll, slot => { slot.innerHTML = ok; }); }
    if (act === 'bonus') { g.bonus++; return out('Turn total +1.'); }
    if (act === 'extra') { g.maxPlays++; return out('One extra play this turn.'); }
    if (act === 'charge') { Game.attackEvolver(g, picked); picked = []; }
    else if (act === 'end') {
      picked = []; sel = null; box.close();
      Game.endTurn(g);
      hidden = !setup.cpu && g.winner === null;
      render(); if (!hidden) announce(); return cpuTurn();
    } else if (act === 'play' || act === 'down') {
      const c = Game.me(g).hand.find(c => c.uid === val);
      note = Game.whyNot(g, c) || ''; Game.play(g, val, act === 'down'); picked = [];
    } else if (act === 'flip') Game.flip(g, val);
    else if (act === 'attack') picked = picked.includes(val) ? picked.filter(u => u !== val) : Game.foe(g).field.length ? [val] : [...picked, val];
    else if (act === 'evolve') Game.voidEvolver(g, g.players.findIndex(p => p.evolver.uid === val));
    else {
      picked = picked.filter(u => u !== val);
      const at = Game.find(g, val);
      const c = at ? at.c : g.players.map(p => p.evolver).find(e => e.uid === val);
      if (act[0] === 'p') c.mod += +act.slice(1);
      if (act === 'ready') c.attacked = false;
      if (act === 'control' && !Game.move(g, val, 'field', 1 - at.i)) note = 'No free defender zone there.';
      if (act.startsWith('to:')) {
        const zone = act.slice(3);
        // Voiding a computer card by hand counts as your ability, so its VOID ability still happens.
        if (zone === 'pile' && at && (at.zone === 'field' || at.zone === 'effects') && g.players[at.i].cpu) Game.voidCard(g, val, 1 - at.i);
        else if (!Game.move(g, val, zone)) note = 'No free zone for that.';
        else g.log.unshift(`${c.name} moved to ${{ pile: 'the void', hand: 'hand', deck: 'the deck', field: 'the field' }[zone]}.`);
      }
    }
    sel = null; box.close(); render();
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) act(b.dataset.act, b.dataset.val); });
  document.addEventListener('input', e => {
    if (e.target.dataset.build) { build.name = e.target.value; const why = Builder.problem(build); app.querySelector('.why').textContent = why ? '✕ ' + why : '✓ Ready to save'; app.querySelector('[data-act=bsave]').disabled = !!why; return; } if (e.target.dataset.name) setup.names[e.target.dataset.name] = e.target.value; });
  render();
})();
