// Make your own deck. Rule book limits: 40–50 defenders and effectors, at most 3 copies, one evolver line (stages 1–5).
(function (root) {
  const DATA = root.CARDS || require('./cards.js');
  const MIN = 40, MAX = 50, COPIES = 3, KEY = 'evolvers-decks';
  const ready = Object.keys(DATA.decks);
  const lines = [...new Set(ready.map(d => DATA.decks[d].line))];
  // One entry per card name, so reprints share the 3-copy limit.
  const pool = [], byName = {};
  Object.keys(DATA.cards).forEach(id => {
    const c = DATA.cards[id];
    if (c.type === 'evolver' || byName[c.name]) return;
    byName[c.name] = id; pool.push(id);
  });
  pool.sort((a, b) => { const x = DATA.cards[a], y = DATA.cards[b]; return x.type.localeCompare(y.type) || (x.level || 0) - (y.level || 0) || x.name.localeCompare(y.name); });

  const counts = ids => ids.reduce((m, id) => { const k = byName[DATA.cards[id].name]; m[k] = (m[k] || 0) + 1; return m; }, {});
  const size = m => Object.values(m).reduce((a, n) => a + n, 0);
  const add = (m, id, d) => {
    const n = (m[id] || 0) + d;
    if (n < 0 || n > COPIES || (d > 0 && size(m) >= MAX)) return;
    if (n) m[id] = n; else delete m[id];
  };
  function problem(b) {
    const name = b.name.trim(), n = size(b.counts);
    if (!name) return 'Give your deck a name.';
    if (ready.includes(name)) return 'That name belongs to a ready-made deck.';
    if (!lines.includes(b.line)) return 'Pick your evolver.';
    if (n < MIN) return `Add ${MIN - n} more card${MIN - n === 1 ? '' : 's'}.`;
    if (n > MAX) return `Remove ${n - MAX}.`;
    return null;
  }
  const toDeck = b => ({ line: b.line, own: true, cards: pool.flatMap(id => Array(b.counts[id] || 0).fill(id)) });

  const stored = () => { try { return JSON.parse(root.localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  function load() {
    Object.entries(stored()).forEach(([name, d]) => {
      if (!ready.includes(name) && lines.includes(d.line) && d.cards.every(id => DATA.cards[id])) DATA.decks[name] = { line: d.line, own: true, cards: d.cards };
    });
  }
  function save(b) {
    const name = b.name.trim(), all = stored();
    DATA.decks[name] = all[name] = toDeck(b);
    try { root.localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) { /* private window: lasts until reload */ }
    return name;
  }
  // Edit one of your own decks, or start an empty one.
  const begin = name => {
    const d = DATA.decks[name];
    if (d && d.own) return { name, line: d.line, counts: counts(d.cards), show: 'all' };
    let k = 1; while (DATA.decks['My deck ' + k]) k++;
    return { name: 'My deck ' + k, line: lines[0], counts: {}, show: 'all' };
  };

  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const btn = (act, val, label, cls = '', off = false) => `<button class="${cls}" data-act="${act}" data-val="${esc(val)}"${off ? ' disabled' : ''}>${label}</button>`;
  const pick = (act, val, on, label) => `<button class="choice${on ? ' on' : ''}" aria-pressed="${on}" data-act="${act}" data-val="${esc(val)}">${on ? '✓ ' : ''}${label}</button>`;
  const evolvers = line => Object.values(DATA.cards).filter(c => c.line === line).sort((a, b) => a.stage - b.stage);
  function html(b) {
    const n = size(b.counts), of = t => size(Object.fromEntries(Object.entries(b.counts).filter(([id]) => DATA.cards[id].type === t)));
    const realms = [...new Set(pool.map(id => DATA.cards[id].realm).filter(r => typeof r === 'string' && r))].sort();
    const shown = pool.filter(id => { const c = DATA.cards[id]; return b.show === 'all' || (b.show === 'mine' ? b.counts[id] : c.type === b.show || c.realm === b.show); });
    const why = problem(b);
    return `<div class="builder"><h1>Build your deck</h1>
      <div class="buildbar">
        <label>Deck name <input data-build="name" maxlength="20" value="${esc(b.name)}"></label>
        <span role="status"><b>${n}</b> cards (${MIN}–${MAX}) · ${of('defender')} defenders · ${of('effector')} effectors</span>
        <span class="why">${why ? '✕ ' + why : '✓ Ready to save'}</span>
        ${btn('bsave', '', 'Save deck', 'big', !!why)}${btn('bclear', '', 'Empty it')}${btn('bcancel', '', 'Back')}
      </div>
      <h2>1. Pick your evolver (stages 1 to 5)</h2>
      <div class="row">${lines.map(l => pick('bline', l, b.line === l, `<span class="evos">${evolvers(l).map(c => `<img src="${c.img}" alt="">`).join('')}</span>${l}`)).join('')}</div>
      <h2>2. Pick your cards (up to ${COPIES} of each)</h2>
      <div class="row">${[['all', 'All'], ['defender', 'Defenders'], ['effector', 'Effectors'], ...realms.map(r => [r, r]), ['mine', 'In my deck']].map(([v, l]) => pick('bshow', v, b.show === v, l)).join('')}</div>
      <div class="row">Start from: ${ready.map(d => btn('bcopy', d, d)).join('')}</div>
      <div class="pool">${shown.map(id => {
    const c = DATA.cards[id], k = b.counts[id] || 0;
    return `<div class="pick${k ? ' in' : ''}"><div class="card"><img src="${c.img}" alt="${esc(c.name)}" loading="lazy"></div>
        <div class="count">${btn('bless', id, '−', '', !k)}<b aria-label="${k} of ${esc(c.name)} in deck">${k}</b>${btn('bmore', id, '+', '', k >= COPIES || n >= MAX)}</div></div>`;
  }).join('') || '<p>No cards here yet.</p>'}</div></div>`;
  }

  // Returns the saved deck name, '' to leave without saving, or null to stay.
  function act(b, a, val) {
    if (a === 'bmore') add(b.counts, val, 1);
    if (a === 'bless') add(b.counts, val, -1);
    if (a === 'bline') b.line = val;
    if (a === 'bshow') b.show = val;
    if (a === 'bclear') b.counts = {};
    if (a === 'bcopy') {
      const m = counts(DATA.decks[val].cards.filter(id => DATA.cards[id].type !== 'evolver'));
      b.counts = m; b.line = DATA.decks[val].line;
    }
    if (a === 'bsave' && !problem(b)) return save(b);
    return a === 'bcancel' ? '' : null;
  }

  const api = { MIN, MAX, COPIES, pool, lines, begin, add, size, problem, toDeck, load, html, act };
  if (typeof module !== 'undefined') module.exports = api; else root.Builder = api;
})(this);
