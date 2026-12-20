// MCAS-style practice engine (shared by mcas6 and mcas9).
// A bank file sets window.BANK = { key, title, emoji, sections:[{id,name,emoji,skills:{id:'label'}}], items:[...], passages:[...] }
// Item types:
//   mc   {s, t:'mc', q, c:[...], a:index, e}
//   ms   {s, t:'ms', q, c:[...], a:[indexes], e}            "select all that apply"
//   num  {s, t:'num', q, a:'12.5' | ['12.5','25/2'], e}     short answer
//   ab   {s, t:'ab', q, c, a, q2, c2, a2, e}               Part A / Part B
// Passages: {id, sec, title, genre, text, qs:[items]}  (items inherit the passage)
(function(){
const B = window.BANK;
const $ = s => document.querySelector(s);
const app = $('#app');
const KEY = 'mcasprep|' + B.key;
const RKEY = 'mcasresume|' + B.key;
const store = JSON.parse(localStorage.getItem(KEY) || '{"skills":{},"placement":null}'); store.pending = store.pending || [];
const save = () => localStorage.setItem(KEY, JSON.stringify(store));

// flatten items, attach section + passage
const ALL = [];
const PAGE = document.body.dataset.page || 'quiz';
const L = window.LEARN || {};
const ICON = {
  back:'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/></svg>',
  x:'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12"/><path d="M18 6L6 18"/></svg>',
  compass:'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
  book:'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
  lock:'<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  target:'<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
  warn:'<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l10 18H2z"/><path d="M12 10v5"/><circle cx="12" cy="18" r="0.6" fill="currentColor"/></svg>'
};
const GRADE = B.key.replace(/\D/g, '');
// sticker colors: [band, fill]
const PAL = [['#8FB0FF','#3B6FF5'],['#FF9FBF','#E2457E'],['#8EE0B4','#1F9D5B'],['#FFC48A','#D9731A'],['#D2BEFF','#7A4FE0'],['#8FE3EA','#13939E'],['#FFE27A','#B58A00'],['#B3C2FF','#3B5BD9']];
const pal = S => PAL[Math.max(0, B.sections.indexOf(S)) % PAL.length];
const nav = on => `<header class="topbar"><div class="tb-in"><div class="tb-l"><a class="sq" href="../index.html" aria-label="Back to all apps">${ICON.back}</a><div class="stk">Test Prep ${GRADE}</div></div>
  <nav class="tabs" aria-label="Sections"><a href="learn.html"${on==='learn' ? ' class="on" aria-current="page"' : ''}>Learn</a><a href="index.html"${on==='quiz' ? ' class="on" aria-current="page"' : ''}>Quiz</a></nav></div></header>`;
B.items.forEach(it => ALL.push(Object.assign({}, it, { sec: secOfSkill(it.s) })));
(B.passages || []).forEach(p => p.qs.forEach(it => ALL.push(Object.assign({}, it, { sec: p.sec, passage: p }))));
function secOfSkill(s){ const x = B.sections.find(S => S.skills[s]); return x ? x.id : '?'; }
function skillName(s){ for (const S of B.sections) if (S.skills[s]) return S.skills[s]; return s; }
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const fmt = s => esc(s).replace(/\^(\-?[0-9a-z]+)/g,'<sup>$1</sup>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');

function rec(skill, ok){ const r = store.skills[skill] = store.skills[skill] || { n:0, ok:0 }; r.n++; if (ok) r.ok++; save(); }
function pct(skill){ const r = store.skills[skill]; return r && r.n ? Math.round(100 * r.ok / r.n) : null; }

// ---------- HOME ----------
function home(){
  const started = store.placement || Object.keys(store.skills).length;
  const titleHtml = esc(B.title).replace(/ (Test Prep)$/, '<br>$1');
  let h = nav('quiz') + `<main class="wrap home">
  <section class="hero">
    <div class="hero-main sticker yellow"><h1>${titleHtml}</h1><p>${esc(B.blurb)}</p>
      <button class="btn dark" data-go="placement">${ICON.compass} Take the placement check</button>
      <div class="small">${esc(B.placementSize)} mixed questions · skip any you like</div></div>
    <div class="hero-side">
      <div class="sticker how"><div class="h3">How it works</div><ol><li>Take the placement check</li><li>See your weak spots</li><li>Practice them until they're strong</li></ol></div>
      <button class="weakbtn${started ? ' on' : ''}" data-go="weak">${started ? ICON.target : ICON.lock}<span><b>Practice my weak spots</b><small>${started ? 'Focuses on your lowest skills' : 'Take the placement check first'}</small></span></button>
    </div>
  </section>`;
  if (store.pending.length) h += `<button class="pend" id="pend"><b>${store.pending.length} answer${store.pending.length > 1 ? 's' : ''} waiting for a parent to check</b><span>Review together →</span></button>`;
  const core = B.sections.filter(S => !S.readiness), ready = B.sections.filter(S => S.readiness);
  h += `<section class="block"><h2>Grade ${GRADE} skills</h2><div class="subjects">`;
  core.forEach(S => {
    const [band, fill] = pal(S), ids = Object.keys(S.skills), nq = ALL.filter(x => x.sec === S.id).length;
    h += `<div class="subject sticker"><div class="band" style="background:${band}"><div><h3>${esc(S.name)}</h3><div class="meta">${ids.length} skills · ${nq} questions</div></div><button class="chip-btn" data-sec="${S.id}">Practice all →</button></div><div class="rows">`;
    ids.forEach(id => {
      const r = store.skills[id], n = ALL.filter(x => x.s === id).length, boxes = Math.min(n, 10), p = pct(id);
      const filled = p == null ? 0 : Math.round(boxes * p / 100);
      h += `<button class="srow" data-skill="${id}"><span class="srow-top"><span class="sname">${esc(S.skills[id])}</span><span class="slab">${p == null ? n + ' questions' : p + '% right (' + r.ok + '/' + r.n + ')'}</span></span><span class="boxes" aria-hidden="true">${Array.from({length: boxes}, (_, k) => `<i style="background:${k < filled ? fill : '#fff'}"></i>`).join('')}</span></button>`;
    });
    h += `</div></div>`;
  });
  h += `</div></section>`;
  if (ready.length) {
    h += `<section class="block"><div><h2>Get ready: ${esc((B.readinessTitle || 'Readiness').replace(/ Readiness$/, ''))}</h2><p class="lead">${esc(B.readinessBlurb || '')}</p></div><div class="rgrid">
      <button class="rcheck" data-go="ready"><span class="h3">Readiness check</span><span>One question per skill. Open answers are self-checked.</span><span class="pill">Start check →</span></button>`;
    ready.forEach(S => {
      const [band] = pal(S), ids = Object.keys(S.skills), nq = ALL.filter(x => x.sec === S.id).length;
      h += `<div class="rtile" style="background:${band}"><div><div class="h3">${esc(S.name.replace(/^Readiness: /, ''))}</div><div class="meta">${S.optional ? 'Optional · ' : ''}${ids.length} skill${ids.length > 1 ? 's' : ''} · ${nq} questions</div></div>
        <div class="chips">${ids.map(id => { const p = pct(id); return `<button class="chip" data-skill="${id}">${esc(S.skills[id])}${p == null ? '' : ' · ' + p + '%'}</button>`; }).join('')}</div>
        <button class="chip-btn wide" data-sec="${S.id}">Practice all →</button></div>`;
    });
    h += `</div></section>`;
  }
  h += `<footer class="foot"><p>Questions are original practice items written in the style of the Massachusetts MCAS (and similar state tests).</p><button class="link" id="reset">Reset progress</button></footer></main>`;
  app.innerHTML = h;
  app.querySelectorAll('[data-go="placement"]').forEach(b => b.onclick = () => placement(false));
  app.querySelectorAll('[data-go="ready"]').forEach(b => b.onclick = () => placement(true));
  if ($('#pend')) $('#pend').onclick = pendingPage;
  app.querySelector('[data-go="weak"]').onclick = weak;
  app.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => run(pool(ALL.filter(x => x.sec === b.dataset.sec), 12), 'Practice: ' + B.sections.find(S => S.id === b.dataset.sec).name));
  app.querySelectorAll('[data-skill]').forEach(b => b.onclick = () => run(pool(ALL.filter(x => x.s === b.dataset.skill), 10), skillName(b.dataset.skill)));
  $('#reset').onclick = () => { if (confirm('Erase all progress for this app?')) { store.skills = {}; store.placement = null; save(); home(); } };
  scrollTo(0,0);
}

// keep passage questions together, in passage order
function pool(list, n){
  const singles = shuffle(list.filter(x => !x.passage));
  const byP = {}; list.filter(x => x.passage).forEach(x => (byP[x.passage.id] = byP[x.passage.id] || []).push(x));
  const groups = shuffle(Object.values(byP));
  const out = [];
  // interleave: one passage group, then a few singles
  while (out.length < n && (singles.length || groups.length)) {
    if (groups.length && (out.length === 0 || Math.random() < 0.35)) out.push(...groups.shift());
    else if (singles.length) out.push(singles.shift());
    else out.push(...groups.shift());
  }
  return out;
}

// Which subject a question belongs to, for mixing quizzes.
function subjectOf(skill){
  const sec = secOfSkill(skill);
  if (/^(math|alg|r_math)$/.test(sec)) return 'math';
  if (sec === 'r_adv') return /_sc$/.test(skill) ? 'sci' : 'math';
  if (/^(bio|phys|r_sci)$/.test(sec)) return 'sci';
  return sec === 'r_hist' ? 'hist' : sec === 'lit' ? 'lit' : 'ela';
}
// Spread the subjects out: never start with math, and avoid the same subject twice in a row.
// Questions about one passage stay together, in order.
function mix(list){
  const by = {}, seen = {};
  shuffle(list.filter(x => !x.passage)).forEach(x => (by[subjectOf(x.s)] = by[subjectOf(x.s)] || []).push([x]));
  list.filter(x => x.passage).forEach(x => {
    const id = x.passage.id;
    if (!seen[id]) { seen[id] = []; const g = by.ela = by.ela || []; g.splice(Math.floor(Math.random() * (g.length + 1)), 0, seen[id]); }
    seen[id].push(x);
  });
  const out = [], size = {}; let last = null;
  Object.keys(by).forEach(k => size[k] = by[k].length);
  for (;;) {
    let subs = shuffle(Object.keys(by).filter(k => by[k].length));
    if (!subs.length) return out;
    if (!out.length && subs.some(k => k !== 'math')) subs = subs.filter(k => k !== 'math');
    else if (subs.some(k => k !== last)) subs = subs.filter(k => k !== last);
    // start anywhere; after that, keep subjects evenly spread, unless one has so many left it would bunch up at the end
    const left = subs.reduce((n, k) => n + by[k].length, 0), big = subs.find(k => by[k].length * 2 >= left);
    last = !out.length ? subs[0] : big || subs.sort((a, b) => by[b].length / size[b] - by[a].length / size[a])[0];
    out.push(...by[last].shift());
  }
}

function placement(ready){
  // main check: 1 per core skill plus one passage, and a taste of science, history and literature; readiness check: 1 per skill, skipping optional sections
  const qs = [];
  const some = (sk, n) => { const l = shuffle(ALL.filter(x => x.s === sk && !x.passage && !x.essay)); return l.filter(x => x.t !== 'open').concat(l.filter(x => x.t === 'open')).slice(0, n); };
  B.sections.filter(S => !!S.readiness === !!ready && !S.optional).forEach(S => {
    const ps = shuffle((B.passages || []).filter(p => p.sec === S.id));
    if (ps.length) { const p = ps[0]; p.qs.forEach(it => qs.push(ALL.find(x => x.passage === p && x.q === it.q))); }
    Object.keys(S.skills).forEach(sk => qs.push(...(ready ? shuffle(ALL.filter(x => x.s === sk && !x.passage && !x.essay)).slice(0, 1) : some(sk, 1))));
  });
  if (!ready) ['sci', 'hist', 'lit'].forEach(sub => {
    if (qs.some(x => subjectOf(x.s) === sub)) return;
    const skills = B.sections.filter(S => S.id !== 'r_adv').flatMap(S => Object.keys(S.skills)).filter(sk => subjectOf(sk) === sub);
    shuffle(skills).slice(0, 4).forEach(sk => qs.push(...some(sk, 1)));
  });
  run(mix(qs), ready ? 'Readiness check' : 'Placement check', true);
}
function weak(){
  const scored = Object.keys(store.skills).map(s => [s, pct(s)]).filter(x => x[1] != null && ALL.some(q => q.s === x[0] && !q.essay)).sort((a,b) => a[1] - b[1]).map(x => x[0]);
  if (!scored.length) return placement();
  // lowest skills, but at most two from math so the set is always a mix
  const isMath = s => subjectOf(s) === 'math';
  const other = scored.filter(s => !isMath(s)).concat(shuffle(B.sections.filter(S => S.id !== 'r_adv').flatMap(S => Object.keys(S.skills))
    .filter(s => !isMath(s) && !scored.includes(s) && ALL.some(x => x.s === s && !x.essay))));
  const low = []; let m = 0;
  scored.forEach(s => { if (low.length < 4 && (!isMath(s) || m++ < 2)) low.push(s); });
  other.forEach(s => { if (low.length < 4 && !low.includes(s)) low.push(s); });
  const qs = low.flatMap(s => pool(ALL.filter(x => x.s === s && !x.essay), 3).slice(0, 3));
  // no more math questions than turns from other subjects (a passage counts as one turn)
  const turns = new Set(qs.filter(x => !isMath(x.s)).map(x => x.passage || x)).size;
  const keep = new Set(shuffle(qs.filter(x => isMath(x.s))).slice(0, turns));
  run(mix(qs.filter(x => !isMath(x.s) || keep.has(x))), 'Weak-spot practice');
}

// ---------- QUIZ ----------
function run(qs, title, isPlacement, resume){
  let i = resume ? resume.i : 0; const results = resume ? resume.results : [], skipped = resume && resume.skipped || [];
  const next = () => { if (i >= qs.length) return finish(); show(qs[i], i, qs.length); };
  // questions left about the same passage, counting this one
  function storyLeft(k){ const p = qs[k].passage; let n = 0; while (p && qs[k + n] && qs[k + n].passage === p) n++; return n; }
  function skip(n){ for (; n > 0; n--, i++) skipped.push(qs[i].s); next(); }
  function show(it, idx, total){
    const P = it.passage;
    const dots = total <= 30 ? `<div class="dots" role="img" aria-label="Question ${idx+1} of ${total}" style="grid-template-columns:repeat(${total},minmax(0,1fr))">${Array.from({length: total}, (_, k) => `<i class="${k < idx ? 'd-done' : k === idx ? 'd-now' : ''}"></i>`).join('')}</div>` : `<div class="bar"><i style="width:${100*idx/total}%"></i></div>`;
    let h = `<div class="wrap quiz"><div class="top"><button class="sqbtn" id="quit">${ICON.x}Quit</button><span class="stk blue">${esc(title)}</span><span>Question <b>${idx+1}</b> of ${total}</span></div>${dots}`;
    if (P) h += `<details class="passage" open><summary>📖 ${esc(P.genre)}: <b>${esc(P.title)}</b> <small>(tap to show/hide)</small></summary><div class="ptext">${P.text.split(/\n\n+/).map((para,k) => `<p><span class="pn">${k+1}</span>${fmt(para)}</p>`).join('')}</div></details>`;
    h += `<div class="card"><div class="tag">${esc(skillName(it.s))}</div>`;
    if (it.t === 'ab') h += `<div class="part">Part A</div>`;
    h += `<div class="q">${fmt(it.q)}</div>`;
    if (it.fig) h += `<div class="figs">${it.fig}</div>`;
    if (it.t === 'ms') h += `<div class="hint">Select <b>all</b> that apply.</div>`;
    h += body(it, 'c', 'a', it.t === 'ms');
    if (it.t === 'ab') h += `<div class="part">Part B</div><div class="q">${fmt(it.q2)}</div>` + body(it, 'c2', 'a2', Array.isArray(it.a2));
    h += `<button class="check" id="check">Check answer</button><div class="skiprow" id="skiprow"><button class="revbtn" id="skip">Skip →</button>${storyLeft(idx) > 1 ? `<button class="revbtn" id="skipstory">Skip this whole reading →</button>` : ''}</div><button class="learnbtn" id="learn">${ICON.book} Learn about this topic</button><div id="fb"></div></div></div>`;
    app.innerHTML = h; scrollTo(0, 0);
    $('#quit').onclick = () => { const any = results.length || skipped.length; if (!any || confirm('Quit this set?')) (any ? finish() : home()); };
    app.querySelectorAll('.opt').forEach(o => o.onclick = () => {
      const g = o.dataset.g, multi = o.dataset.m === '1';
      if (!multi) app.querySelectorAll(`.opt[data-g="${g}"]`).forEach(x => x.classList.remove('sel'));
      o.classList.toggle('sel', multi ? undefined : true);
    });
    const inp = $('#num'); if (inp) { inp.focus(); inp.onkeydown = e => { if (e.key === 'Enter') $('#check').click(); }; }
    $('#check').onclick = () => grade(it);
    $('#skip').onclick = () => skip(1);
    if ($('#skipstory')) $('#skipstory').onclick = () => skip(storyLeft(i));
    $('#learn').onclick = () => { sessionStorage.setItem(RKEY, JSON.stringify({ title, isPlacement, i, results, skipped, ids: qs.map(q => ALL.indexOf(q._src || q)) })); location.href = 'learn.html#' + it.s + '&from=quiz'; };
  }
  function body(it, ck, ak, multi){
    if (it.t === 'num') return `<input id="num" class="num" inputmode="${[].concat(it.a).every(a => /^[-$\d.,\s\/]+$/.test(a)) ? 'decimal' : 'text'}" autocomplete="off" autocapitalize="off" placeholder="Type your answer">`;
    if (it.t === 'open') return `<textarea id="open" class="num open${it.essay ? ' essay' : ''}" placeholder="${it.essay ? 'Write your response here (or on paper), then check.' : 'Type your answer (or work it out on paper), then check.'}"></textarea>`;
    const order = shuffle(it[ck].map((c, k) => k));
    if (it.keepOrder) order.sort((a,b) => a - b);
    return `<div class="opts">` + order.map(k => `<button class="opt" data-g="${ck}" data-k="${k}" data-m="${multi ? 1 : 0}">${fmt(it[ck][k])}</button>`).join('') + `</div>`;
  }
  function picked(g){ return [...app.querySelectorAll(`.opt.sel[data-g="${g}"]`)].map(o => +o.dataset.k).sort((a,b) => a - b); }
  function same(sel, ans){ ans = (Array.isArray(ans) ? ans : [ans]).slice().sort((a,b) => a - b); return sel.length === ans.length && sel.every((v,k) => v === ans[k]); }
  function normNum(s){ s = String(s).trim().toLowerCase().replace(/[.!?"“”']+$/,''); const m = s.match(/^(-?\d+)\s+(\d+)\/(\d+)$/); if (m) return +m[1] + (m[1].startsWith('-') ? -1 : 1) * m[2] / m[3]; s = s.replace(/[$,\s]/g,'').replace(/^\+/, ''); if (/^-?\d+\/\d+$/.test(s)) { const [n,d] = s.split('/'); return +n / +d; } return s === '' || isNaN(+s) ? s.toLowerCase() : +s; }
  function openCheck(it){
    const v = $('#open').value;
    $('#fb').innerHTML = `<div class="fb ref"><b class="fbh">Compare with the sample answer</b><div>${fmt(it.a)}</div>${it.rubric ? '<div><b>Scoring:</b><ul>' + it.rubric.map(r => '<li>' + fmt(r) + '</li>').join('') + '</ul></div>' : ''}</div>
      <div class="self"><button class="selfb ok" data-r="1">I got it</button><button class="selfb no" data-r="0">I missed it</button><button class="selfb ask" data-r="p">Ask a parent</button></div>`;
    $('#check').remove(); $('#learn').remove(); $('#skiprow').remove(); $('#open').readOnly = true;
    app.querySelectorAll('.selfb').forEach(b => b.onclick = () => {
      if (b.dataset.r === 'p') { store.pending.push({ id: ALL.indexOf(it), ans: v, date: new Date().toISOString().slice(0,10) }); save(); }
      else { const ok = b.dataset.r === '1'; rec(it.s, ok); results.push({ s: it.s, ok }); }
      i++; next();
    });
  }
  function grade(it){
    let ok;
    if (it.t === 'open') return openCheck(it);
    if (it.t === 'num') {
      const v = $('#num').value; if (!v.trim()) return;
      if (it.strict) { const n = t => t.toLowerCase().replace(/\s+/g,' ').trim(); ok = [].concat(it.a).some(a => n(a) === n(v)); }
      else ok = [].concat(it.a).some(a => { const x = normNum(v), y = normNum(a); return typeof x === 'number' && typeof y === 'number' ? Math.abs(x - y) < 1e-6 : x === y; });
    } else {
      const s1 = picked('c'); if (!s1.length) return;
      ok = same(s1, it.a);
      if (it.t === 'ab') { const s2 = picked('c2'); if (!s2.length) return; ok = ok && same(s2, it.a2); }
      app.querySelectorAll('.opt').forEach(o => {
        const ans = o.dataset.g === 'c' ? it.a : it.a2; const right = (Array.isArray(ans) ? ans : [ans]).includes(+o.dataset.k);
        o.classList.add(right ? 'right' : o.classList.contains('sel') ? 'wrong' : 'dim'); o.disabled = true;
      });
    }
    rec(it.s, ok); results.push({ s: it.s, ok });
    const ansTxt = it.t === 'num' ? `<div>Answer: <b>${esc(Array.isArray(it.a) ? it.a[0] : it.a)}</b></div>` : '';
    $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b class="fbh">${ok ? 'Correct! Nice work.' : 'Not quite! Here\'s how it works.'}</b>${ansTxt}<div class="why">${fmt(it.e || '')}</div></div><div class="nextrow"><button class="check" id="next">${i + 1 < qs.length ? 'Next question →' : 'See results →'}</button>${ok ? '' : `<a class="revbtn" href="learn.html#${it.s}">${ICON.book} Review the lesson</a>`}</div>`;
    $('#check').remove(); $('#learn').remove(); $('#skiprow').remove();
    const n = $('#next'); n.focus(); n.onclick = () => { i++; next(); };
  }
  function finish(){
    const by = {}; results.forEach(r => { const b = by[r.s] = by[r.s] || { n:0, ok:0 }; b.n++; if (r.ok) b.ok++; });
    const tot = results.filter(r => r.ok).length;
    if (isPlacement && results.length) { store.placement = { date: new Date().toISOString().slice(0,10), score: tot, of: results.length }; save(); }
    const frac = tot / Math.max(1, results.length);
    let h = `<div class="wrap quiz"><div class="card result"><div class="stk ${!results.length ? 'blue' : frac >= .8 ? 'green' : frac >= .5 ? 'blue' : 'yellow'} big">${!results.length ? 'Nice exploring!' : frac >= .8 ? 'Super strong!' : frac >= .5 ? 'Good work!' : 'Great start!'}</div>
      <h1>${esc(title)}</h1>${results.length ? `<div class="score">${tot} / ${results.length} correct</div>` : ''}`;
    B.sections.forEach(S => {
      const rows = Object.keys(S.skills).filter(sk => by[sk]);
      if (!rows.length) return;
      h += `<h3><span class="dot" style="background:${pal(S)[0]}"></span>${esc(S.name)}</h3><div class="rows">` + rows.map(sk => {
        const b = by[sk], p = Math.round(100 * b.ok / b.n), cls = p >= 80 ? 'good' : p >= 50 ? 'ok' : 'low';
        return `<div class="row ${cls}"><span>${esc(S.skills[sk])}</span><b>${b.ok}/${b.n}</b></div>`;
      }).join('') + `</div>`;
    });
    const lows = Object.keys(by).filter(sk => by[sk].ok / by[sk].n < .5);
    if (lows.length) h += `<p class="worknext">Work on next: <b>${lows.map(skillName).map(esc).join(', ')}</b></p>`;
    const sk = [...new Set(skipped)];
    if (sk.length) h += `<h3>Topics you skipped</h3><p class="worknext">Skips don't count against you. See one that looks new or interesting? Tap it to learn about it.</p><div class="chips skipchips">${sk.map(s => `<a class="chip" href="learn.html#${s}">${esc(skillName(s))} →</a>`).join('')}</div>`;
    h += `<div class="nextrow"><button class="check" id="again">Practice weak spots →</button><button class="revbtn" id="home">Home</button></div></div></div>`;
    app.innerHTML = h; scrollTo(0,0);
    $('#again').onclick = weak; $('#home').onclick = home;
  }
  next();
}

// ---------- PARENT REVIEW ----------
function pendingPage(){
  let h = nav('quiz') + `<main class="wrap quiz"><div class="pagehead"><h1>Answers to check together</h1><p class="lead">Read the answer with your child, compare it to the sample, and mark it.</p></div>`;
  store.pending.forEach((p, k) => {
    const it = ALL[p.id]; if (!it) return;
    h += `<div class="card pcard"><div class="tag">${esc(skillName(it.s))}</div>${it.passage ? `<details class="passage"><summary>📖 Read: <b>${esc(it.passage.title)}</b></summary><div class="ptext">${it.passage.text.split(/\n\n+/).map((t, n) => `<p><span class="pn">${n+1}</span>${fmt(t)}</p>`).join('')}</div></details>` : ''}<div class="q">${fmt(it.q)}</div>
      <div class="fb given">${p.ans ? '<b class="fbh">Answer given</b><div>' + fmt(p.ans) + '</div>' : '<i>Answered on paper.</i>'}</div>
      <div class="fb ref"><b class="fbh">Sample answer</b><div>${fmt(it.a)}</div></div>
      <div class="self"><button class="selfb ok" data-k="${k}" data-r="1">Correct</button><button class="selfb no" data-k="${k}" data-r="0">Needs work</button><a class="selfb ask" href="learn.html#${it.s}">Lesson</a></div></div>`;
  });
  h += `<div class="nextrow"><button class="revbtn" id="home">Home</button></div></main>`;
  app.innerHTML = h; scrollTo(0,0);
  $('#home').onclick = home;
  app.querySelectorAll('button.selfb').forEach(b => b.onclick = () => {
    const p = store.pending[+b.dataset.k]; rec(ALL[p.id].s, b.dataset.r === '1');
    store.pending.splice(+b.dataset.k, 1); save(); store.pending.length ? pendingPage() : home();
  });
}

// ---------- LEARN PAGE ----------
// Three levels, so nothing is one giant scroll: overview (#) → section (#sec-id) → skill (#skillid), shown one step at a time.
let fromQuiz = false;
const shortName = S => S.name.replace(/^Readiness: /, '');
const deepLinks = (id, n) => ((window.DEEP || {})[id] || []).filter(d => n === undefined || !d.ideas || d.ideas.includes(n)).map(d => `<a class="deep" href="${d.href}">📖 Full lesson: ${esc(d.title)} →</a>`).join('');
const plainText = t => String(t || '').replace(/\*\*/g, '');
const prog = id => { const p = pct(id); return p == null ? '' : p >= 80 ? '★ ' + p + '%' : p + '%'; };
const crumbs = list => `<nav class="crumbs" aria-label="You are here">${list.map(([t, h]) => h == null ? `<b aria-current="page">${esc(t)}</b>` : `<a href="${h}">${esc(t)}</a>`).join('<span aria-hidden="true">›</span>')}</nav>`;
function learnPage(){
  const [hash, from] = location.hash.slice(1).split('&');
  if (from === 'from=quiz') fromQuiz = true;
  const sec = hash.startsWith('sec-') && B.sections.find(S => S.id === hash.slice(4));
  const dlg = $('#mini'); if (dlg && dlg.open) dlg.close();
  if (sec) learnSection(sec);
  else if (B.sections.some(S => S.skills[hash])) learnSkill(hash);
  else learnOverview();
  if (fromQuiz && sessionStorage.getItem(RKEY)) {
    app.insertAdjacentHTML('beforeend', `<button class="resume" id="resume">↩ Back to my quiz <small>Pick up right where you left off</small></button>`);
    $('#resume').onclick = () => { location.href = 'index.html#resume'; };
  }
  scrollTo(0, 0);
}
function learnOverview(){
  const card = S => `<section class="ov-card sticker"><a class="ov-head" href="#sec-${S.id}" style="background:${pal(S)[0]}"><span class="h2">${esc(shortName(S))}</span><span class="ov-meta">${Object.keys(S.skills).length} skill${Object.keys(S.skills).length > 1 ? 's' : ''} · Open →</span></a>
    <ul class="ov-list">${Object.entries(S.skills).map(([id, n]) => `<li><a href="#${id}"><span>${esc(n)}</span><small>${prog(id)}</small></a></li>`).join('')}</ul></section>`;
  const core = B.sections.filter(S => !S.readiness), ready = B.sections.filter(S => S.readiness);
  app.innerHTML = nav('learn') + `<main class="wrap"><div class="pagehead"><h1>Learn: ${esc(B.title.replace(' Test Prep',''))}</h1><p class="lead">Here is everything on the test. Pick one section, or jump straight to one skill. ★ means you're getting 80% or more right.</p></div>
    <div class="ov-grid">${core.map(card).join('')}</div>
    ${ready.length ? `<h2 class="ov-h">Get ready: ${esc((B.readinessTitle || 'Readiness').replace(/ Readiness$/, ''))}</h2><div class="ov-grid">${ready.map(card).join('')}</div>` : ''}</main>`;
}
function learnSection(S){
  const I = (window.INTRO || {})[S.id], RL = (window.REAL || {})[S.id], i = B.sections.indexOf(S);
  const P = B.sections[i - 1], N = B.sections[i + 1];
  let about = '';
  if (I) about += `<details class="fold"><summary>What to expect, and what you'll walk away with</summary><div class="fold-b"><p>${fmt(I.expect)}</p><ul>${I.walk.map(w => `<li>${fmt(w)}</li>`).join('')}</ul></div></details>`;
  if (RL) about += `<details class="fold"><summary>🌎 Real Life: where this shows up</summary><div class="fold-b"><p>${fmt(RL.plain)}</p><ul>${RL.uses.map(([who, how]) => `<li><b>${esc(who)}</b> ${fmt(how)}</li>`).join('')}</ul></div></details>`;
  app.innerHTML = nav('learn') + `<main class="wrap narrow">${crumbs([['All topics', '#'], [shortName(S), null]])}
    <div class="pagehead"><h1><span class="stk" style="background:${pal(S)[0]}">${esc(shortName(S))}</span></h1></div>
    ${I ? `<section class="about" style="--band:${pal(S)[0]}"><h2>About: why we learn it</h2>${I.why.split('\n\n').map(t => `<p>${fmt(t).replace(/\*([^*<]+)\*/g, '<i>$1</i>')}</p>`).join('')}${I.cc ? `<a class="intro-v" href="${I.cc[1]}" target="_blank" rel="noopener">▶ Video: ${esc(I.cc[0])} (Crash Course) ↗</a>` : ''}</section>` : ''}
    ${about}
    <h2 class="ov-h">Pick a skill</h2>
    <ol class="sk-list">${Object.entries(S.skills).map(([id, n], k) => { const w = plainText((L[id] || {}).what).split(/(?<=[.!?])\s/)[0]; return `<li><a href="#${id}"><span class="num-badge" style="background:${pal(S)[0]}">${k + 1}</span><span class="sk-t"><b>${esc(n)}</b>${w ? `<span>${esc(w)}</span>` : ''}</span><small>${prog(id)}</small></a></li>`; }).join('')}</ol>
    <div class="pager">${P ? `<a class="revbtn" href="#sec-${P.id}">← ${esc(shortName(P))}</a>` : ''}${N ? `<a class="revbtn" href="#sec-${N.id}">${esc(shortName(N))} →</a>` : ''}</div></main>`;
}
function learnSkill(id){
  const S = B.sections.find(x => x.skills[id]), name = S.skills[id], x = L[id] || {}, RS = (window.REAL_SKILL || {})[id];
  const IC = ['#FFD84D','#8FB0FF','#8EE0B4','#FF9FBF','#D2BEFF','#FFC48A','#8FE3EA'];
  const nq = ALL.filter(q => q.s === id).length;
  const story = x.ex && x.ex.p && (B.passages || []).find(p => p.id === x.ex.p);
  const steps = [];
  if (x.what || RS) steps.push(['What it is', (x.what ? `<p class="what">${fmt(x.what)}</p>` : '') + (RS ? `<details class="fold"><summary>🌎 Real Life: why this matters</summary><div class="fold-b"><ul><li><b>What it's for:</b> ${fmt(RS[0])}</li><li><b>What it makes possible:</b> ${fmt(RS[1])}</li><li><b>💵 Money and jobs:</b> ${fmt(RS[2])}</li></ul></div></details>` : '')]);
  if (x.keys) steps.push(['Key ideas', `<p class="hint">Tap one idea to open its mini-lesson.</p><div class="ideas">${x.keys.map((k, n) => `<button class="idea" data-skill="${id}" data-n="${n}" aria-haspopup="dialog"><span class="num-badge" style="background:${IC[n % IC.length]}">${n + 1}</span><span class="idea-t"><span>${fmt(k)}</span><span class="idea-go">Open mini-lesson →</span></span></button>`).join('')}</div>`]);
  if (x.ex) steps.push(['Example', `<div class="ex"><div class="ex-h">Worked example</div><div class="ex-b">${story ? `<p class="hint"><b>1.</b> Read this short story. <b>2.</b> Read the question and guess the answer. <b>3.</b> Tap “Show next step” to check your thinking.</p><details class="passage" open><summary>📖 ${esc(story.genre)}: <b>${esc(story.title)}</b> <small>(tap to show/hide)</small></summary><div class="ptext">${story.text.split(/\n\n+/).map((t, k) => `<p><span class="pn">${k+1}</span>${fmt(t)}</p>`).join('')}</div></details>` : ''}<p class="exq">${fmt(x.ex.q)}</p><ol id="exsteps">${x.ex.steps.map((k, n) => `<li${n ? ' hidden' : ''}>${fmt(k)}</li>`).join('')}</ol>${x.ex.steps.length > 1 ? '<button class="chip-btn" id="more">Show next step</button>' : ''}</div></div>${x.watch ? `<div class="watch">${ICON.warn}<div><div class="h3">Watch out!</div><p>${fmt(x.watch)}</p></div></div>` : ''}`]);
  const links = (x.links || []).concat([['Khan Academy: ' + name, 'https://www.khanacademy.org/search?page_search_query=' + encodeURIComponent(x.search || name)]]);
  steps.push(['Practice', `${!x.ex && x.watch ? `<div class="watch">${ICON.warn}<div><div class="h3">Watch out!</div><p>${fmt(x.watch)}</p></div></div>` : ''}<div class="ready"><div><div class="h2">Ready to try it?</div><div>Practice ${esc(name)}: ${nq} questions</div></div><a class="pill big" href="index.html#skill=${id}">Start practice →</a></div>
    <details class="plan"><summary>Plan to learn more (for a parent or tutor)</summary>${x.plan ? `<ol>${x.plan.map(k => `<li>${fmt(k)}</li>`).join('')}</ol>` : ''}<p><b>Resources:</b></p><ul>${links.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></details>`]);
  const ids = B.sections.flatMap(z => Object.keys(z.skills)), at = ids.indexOf(id), nextId = ids[at + 1];
  app.innerHTML = nav('learn') + `<main class="wrap narrow">${crumbs([['All topics', '#'], [shortName(S), '#sec-' + S.id], [name, null]])}
    <article class="lesson" id="${id}"><h1 class="sk-h">${esc(name)}</h1>
    ${deepLinks(id)}
    <div class="steps" role="group" aria-label="Lesson steps">${steps.map(([t], n) => `<button class="step" data-i="${n}"><b>${n + 1}</b><span>${t}</span></button>`).join('')}</div>
    ${steps.map(([t, h], n) => `<section class="pane" data-i="${n}" aria-label="${t}">${h}</section>`).join('')}
    <div class="nextrow"><button class="revbtn" id="back">← Back</button><button class="check" id="fwd">Next →</button></div></article></main>`;
  let cur = 0;
  const show = (n, scroll) => {
    cur = n;
    app.querySelectorAll('.pane').forEach(p => p.hidden = +p.dataset.i !== n);
    app.querySelectorAll('.step').forEach(b => { const on = +b.dataset.i === n; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    $('#back').hidden = n === 0;
    $('#fwd').textContent = n + 1 < steps.length ? 'Next: ' + steps[n + 1][0] + ' →' : nextId ? 'Next skill: ' + skillName(nextId) + ' →' : 'Back to all topics →';
    if (scroll) $('.steps').scrollIntoView({ block:'nearest' });
  };
  app.querySelectorAll('.step').forEach(b => b.onclick = () => show(+b.dataset.i));
  $('#back').onclick = () => show(cur - 1, true);
  $('#fwd').onclick = () => { if (cur + 1 < steps.length) show(cur + 1, true); else location.hash = nextId || ''; };
  if ($('#more')) $('#more').onclick = () => { const li = app.querySelector('#exsteps li[hidden]'); if (li) li.hidden = false; if (!app.querySelector('#exsteps li[hidden]')) $('#more').remove(); };
  app.querySelectorAll('button.idea').forEach(b => b.onclick = () => openMini(b.dataset.skill, +b.dataset.n));
  show(0);
}

// ---------- MINI-LESSON POP-UP ----------
// window.MINI[skill][n] = { title, hook, steps:[{ h, p, try:{q,a}, cue:[type, text, query|url] }], wrap:[cue...] }
// cue types: search (kid-safe search), khan, experiment, discuss, think, write, real, app (url), watch
const CUE = { search:['Learn more','#DCE6FF'], khan:['Watch a video','#C9F0D8'], cc:['Watch a video','#C9F0D8'], experiment:['Try it at home','#8EE0B4'], discuss:['Talk about it','#FFC48A'], think:['Think about it','#D2BEFF'], write:['Write about it','#FF9FBF'], real:['In real life','#8FE3EA'], app:['Play','#FFD84D'], watch:['Watch for it','#FFE27A'] };
function cueHtml(c){
  const [type, text, q] = c, [label, bg] = CUE[type] || ['Note', '#fff'];
  const url = !q ? '' : /^(https?:|\.\.\/|[a-z]+\/)/.test(q) ? q : type === 'khan' ? 'https://www.khanacademy.org/search?page_search_query=' + encodeURIComponent(q) : 'https://www.kiddle.co/s.php?q=' + encodeURIComponent(q);
  return `<div class="cue"><span class="cue-l" style="background:${bg}">${label}</span><span class="cue-t">${fmt(text)}${url ? ` <a href="${url}" target="_blank" rel="noopener">${type === 'app' ? 'Open →' : type === 'khan' ? 'Watch on Khan Academy ↗' : type === 'cc' ? 'Watch on Crash Course ↗' : 'Search “' + esc(q.length > 40 ? text : q) + '” ↗'}</a>` : ''}</span></div>`;
}
function autoMini(skill, n){
  const x = L[skill] || {}, key = x.keys[n], name = skillName(skill);
  const plain = key.replace(/\*\*/g, '');
  return { title: plain.split(/[.:!?](\s|$)/)[0].slice(0, 70), steps: [
    { h:'The big idea', p:key, cue:['think','Say this idea out loud in your own words, then make up your own example.'] },
    x.ex ? { h:'See it in action', p:x.ex.q + '\n' + x.ex.steps.map((t, k) => (k + 1) + '. ' + t).join('\n') } : null
  ].filter(Boolean), wrap:[['discuss','Teach this idea to someone at home. Can they find an example in real life?'], ['khan', 'Find a short video or practice set on this idea.', x.search || name]] };
}
const NO_KHAN = /geography|massachusetts|civic_participation|source_evaluation|adv_high_school/;
function openMini(skill, n){
  const x = L[skill] || {}, keys = x.keys || [];
  const m = (window.MINI && window.MINI[skill] && window.MINI[skill][n]) || autoMini(skill, n);
  // Add a Khan Academy video link wherever Khan covers the topic and the lesson doesn't already have one.
  const hasKhan = (m.wrap || []).concat(m.steps.map(st => st.cue)).some(c => c && c[0] === 'khan');
  if (!hasKhan && !NO_KHAN.test(skill)) m.wrap = (m.wrap || []).concat([['khan', 'Watch a short Khan Academy video on ' + m.title.replace(/[*?]/g, '').toLowerCase() + '.', m.title.replace(/[*'"?]/g, '')]]);
  let d = $('#mini'); if (!d) { d = document.createElement('dialog'); d.id = 'mini'; d.className = 'mini'; document.body.appendChild(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
  let h = `<div class="mini-top"><span class="stk">${esc(skillName(skill))} · Idea ${n + 1} of ${keys.length}</span><button class="sq" id="miniX" aria-label="Close">${ICON.x}</button></div>
    <h2 class="mini-h">${fmt(m.title)}</h2>`;
  if (m.hook) h += `<p class="mini-hook">${fmt(m.hook)}</p>`;
  h += `<div class="mini-key">${fmt(keys[n])}</div>${deepLinks(skill, n)}<ol class="mini-steps">`;
  m.steps.forEach((st, k) => {
    h += `<li><div class="ms-h"><span class="ms-n">${k + 1}</span>${fmt(st.h)}</div>${st.p ? `<p>${fmt(st.p)}</p>` : ''}`;
    if (st.try) h += `<div class="mtry"><b>Your turn:</b> ${fmt(st.try.q)}<details><summary>Show answer</summary><div>${fmt(st.try.a)}</div></details></div>`;
    if (st.cue) h += cueHtml(st.cue);
    h += `</li>`;
  });
  h += `</ol>`;
  if (m.wrap && m.wrap.length) h += `<div class="mini-wrap"><div class="h3">Keep going</div>${m.wrap.map(cueHtml).join('')}</div>`;
  h += `<div class="nextrow">${n > 0 ? `<button class="revbtn" id="miniPrev">← Idea ${n}</button>` : ''}${n + 1 < keys.length ? `<button class="check" id="miniNext">Next idea →</button>` : `<a class="check as-link" href="index.html#skill=${skill}">Practice this skill →</a>`}</div>`;
  d.innerHTML = h;
  if (!d.open) d.showModal(); d.scrollTop = 0;
  $('#miniX').onclick = () => d.close();
  if ($('#miniPrev')) $('#miniPrev').onclick = () => openMini(skill, n - 1);
  if ($('#miniNext')) $('#miniNext').onclick = () => openMini(skill, n + 1);
}

// ---------- ROUTER ----------
if (PAGE === 'learn') { learnPage(); window.addEventListener('hashchange', learnPage); }
else {
  const h = location.hash.slice(1);
  const saved = sessionStorage.getItem(RKEY);
  if (h === 'resume' && saved) { sessionStorage.removeItem(RKEY); const r = JSON.parse(saved); history.replaceState(null, '', 'index.html'); run(r.ids.map(k => ALL[k]), r.title, r.isPlacement, r); }
  else if (h.startsWith('skill=')) { const sk = h.slice(6); history.replaceState(null, '', 'index.html'); run(pool(ALL.filter(x => x.s === sk), 10), skillName(sk)); }
  else home();
}
})();
