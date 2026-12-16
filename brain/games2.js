/* Brain Gym — games 6–15. Loaded after index.html's main script; uses its helpers (h, rnd, pick, shuffle, wait, tone, say, roundPromise, reveal, GAMES). */
const R = (a,b) => a + rnd(b-a+1);
const sleep = wait;

/* multiple-choice helper: marks ✓/✗, reveals the right answer after a miss */
function pickOne(ctx, opts, ans, render = o => String(o), cls = ''){
  const [p, done] = roundPromise();
  const wrap = h('div',{class:'opts '+cls});
  opts.forEach(o => { const b = h('button',{class:'opt'}, render(o)); if(o === ans) b.dataset.ans = 1;
    b.onclick = () => { if(wrap.dataset.done) return; wrap.dataset.done = 1; const ok = o === ans;
      b.classList.add(ok?'good':'oops'); if(!ok){ b.classList.add('shake'); reveal([...wrap.children], x => x.dataset.ans); }
      setTimeout(() => done(ok), ok ? 400 : 1000); };
    wrap.append(b); });
  ctx.stage.append(wrap); return p;
}
function uniqOpts(ans, gen, n){ const s = new Set([ans]); let t = 0; while(s.size < n && t++ < 300){ const v = gen(); if(v !== ans) s.add(v); } return shuffle([...s]); }
function cellGrid(n, cols, render){ const cells = Array.from({length:n}, (_,i) => h('button',{class:'cell'}, render(i)));
  return [h('div',{class:'field', style:`grid-template-columns:repeat(${cols},auto)`}, cells), cells]; }

/* ===== 6. Odd One Out (logic) ===== */
const ODD_LITTLE = [ // far-apart groups first, close groups later
  [['🐶','🐱','🐮','🐷','🐴','🐑'],['🍎','🍌','🍇','🍓','🍐']],
  [['🚗','🚌','🚲','🚜','🚓'],['🐶','🐱','🐮','🐷']],
  [['☀️','🌧️','⛄','🌈','⚡'],['🍎','🍌','🍇','🧁']],
  [['🐶','🐱','🐮','🐷','🐴'],['🐟','🐙','🦀','🐳','🐬']],
  [['🍎','🍌','🍇','🍓','🍐'],['🥕','🥦','🌽','🥔','🍆']],
  [['✈️','🚁','🚀','🛸'],['🚗','🚌','🚲','🚜']],
];
function oddBig(level){
  const tier = level<=3 ? 0 : level<=6 ? 1 : level<=9 ? 2 : 3; let ok, bad;
  if(tier <= 1){ const k = tier ? R(3,9) : pick([2,5,10]); ok = () => k*R(2, tier?15:12); bad = () => { let v; do v = R(k*2, k*13); while(v%k === 0); return v; }; }
  else if(tier === 2){ if(Math.random()<.5){ ok = () => R(2,15)**2; bad = () => { const n = R(3,14); return n*n + pick([1,-1,2]); }; }
                       else { ok = () => 2**R(1,10); bad = () => { let v; do v = 2**R(3,9) + pick([2,-2,4,6,-4]); while((v & (v-1)) === 0); return v; }; } }
  else if(Math.random()<.5){ const P=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97], C=[21,27,33,39,49,51,57,63,69,77,81,87,91,93]; ok = () => pick(P); bad = () => pick(C); }
  else { const s = R(9,14), ds = v => v%10 + Math.floor(v/10);
    ok = () => { let v; do v = R(19,99); while(ds(v) !== s); return v; };
    bad = () => { let v; do v = R(19,99); while(Math.abs(ds(v)-s) !== 1); return v; }; }
  const set = new Set(); let t = 0; while(set.size < 4 && t++ < 500) set.add(ok());
  const b = bad(); return { items: shuffle([...set, b]), ans: b };
}
async function oddRound(level, ctx){
  let q;
  if(ctx.little){ const [A,B] = pick(level < 4 ? ODD_LITTLE.slice(0,3) : ODD_LITTLE); const same = level<3 ? 2 : level<7 ? 3 : 4;
    const odd = pick(B); q = { items: shuffle([...shuffle(A).slice(0,same), odd]), ans: odd }; }
  else q = oddBig(level);
  ctx.prompt('Which number breaks the pattern?', 'Which one does not belong?');
  return pickOne(ctx, q.items, q.ans);
}

/* ===== 7. Balance (more/fewer · symbol algebra) ===== */
const FRUIT = ['🍎','🍌','🍇','🍋','🍒','🥝'];
async function balanceRound(level, ctx){
  if(ctx.little){
    const e = pick(['🍓','🐞','⚽','🌟','🐥']);
    const a = R(1, Math.min(3+level, 10)); const diff = Math.max(1, 4 - Math.floor(level/2));
    let b = a + (Math.random()<.5 ? diff : -diff); if(b < 1) b = a + diff;
    const trick = level >= 6; // the side with fewer gets bigger pictures
    const grp = (n, big) => h('div',{class:'count', style:`font-size:${big?44:26}px;max-width:200px;gap:6px`}, Array.from({length:n}, () => h('span',{}, e)));
    ctx.prompt('Which side has more?', 'Which side has more?');
    return pickOne(ctx, ['L','R'], a > b ? 'L' : 'R', s => s==='L' ? grp(a, trick && a<b) : grp(b, trick && b<a));
  }
  const [A,B,C] = shuffle(FRUIT); const tier = level<=4 ? 0 : level<=9 ? 1 : 2; let lines, ans, ask;
  if(tier === 0){ const a=R(2,9), b=R(2,9); lines=[`${A} + ${A} = ${2*a}`, `${A} + ${B} = ${a+b}`]; ans=b; ask=B; }
  else if(tier === 1){ const a=R(2,9), b=R(2,9), c=R(2,9); lines=[`${A} + ${A} + ${A} = ${3*a}`, `${A} + ${B} = ${a+b}`, `${B} + ${C} = ${b+c}`]; ans=c; ask=C; }
  else { const a=R(2,9), b=R(2,9), c=R(-5,b-1); lines=[`${A} × ${A} = ${a*a}`, `${A} × ${B} = ${a*b}`, `${B} − ${C} = ${b-c}`]; ans=c; ask=C; }
  ctx.stage.append(h('div',{style:'font-size:30px;font-weight:800;line-height:1.7;text-align:center'}, lines.map(l => h('div',{},l)), h('div',{style:'border-top:3px solid #c7d2fe;margin-top:6px'}, `${ask} = ?`)));
  ctx.prompt('Each fruit is a number. Work it out.');
  return pickOne(ctx, uniqOpts(ans, () => ans + pick([-3,-2,-1,1,2,3]), 4), ans);
}

/* ===== 8. Arrow Walk (spatial) ===== */
const DIRS = [['⬆️',0,-1],['⬇️',0,1],['⬅️',-1,0],['➡️',1,0]];
async function walkRound(level, ctx){
  const little = ctx.little, g = little ? 3 : Math.min(4 + Math.floor(level/5), 6);
  const n = little ? Math.min(1 + Math.floor((level-1)/2), 4) : Math.min(3 + Math.floor(level/2), 10);
  let x = rnd(g), y = rnd(g); const sx = x, sy = y, steps = [];
  for(let i=0;i<n;i++){ const ok = DIRS.filter(([,dx,dy]) => x+dx>=0 && x+dx<g && y+dy>=0 && y+dy<g); const d = pick(ok); steps.push(d[0]); x += d[1]; y += d[2]; }
  const end = y*g + x, start = sy*g + sx, hero = little ? '🐰' : '★';
  const arrows = h('div',{class:'seq', style:'font-size:30px'}, steps.map(s => h('span',{style:'min-width:48px;height:52px'}, s)));
  const [field, cells] = cellGrid(g*g, g, i => i === start ? hero : '');
  ctx.stage.append(arrows, field);
  const hide = !little && level >= 8;
  ctx.prompt(hide ? 'Memorize the moves…' : 'Follow the arrows from ★. Where do you end up?', 'Where will the bunny hop? Follow the arrows!');
  if(hide){ cells.forEach(c => c.disabled = true); await sleep(1200 + n*450); arrows.replaceChildren(h('span',{style:'font-size:18px;padding:0 14px'},'Moves hidden — from memory!')); cells.forEach(c => c.disabled = false); ctx.prompt('Where do you end up?'); }
  const [p, done] = roundPromise(); let fired = false;
  cells.forEach((c,i) => c.onclick = () => { if(fired) return; fired = true; const ok = i === end;
    c.classList.add(ok?'good':'oops'); if(!ok){ cells[end].classList.add('good'); cells[end].textContent = hero; }
    setTimeout(() => done(ok), ok ? 400 : 1200); });
  return p;
}

/* ===== 9. What Changed? (memory) ===== */
const CH_LITTLE = ['🐶','🐱','🐸','🐵','🐷','🐮','🦁','🐯','🐻','🐼','🐨','🐰','🦊','🐔'];
const CH_BIG = ['🍎','🚗','⚽','🎸','📚','🔑','⏰','🌵','🎩','🧲','🔭','🪁','🧩','🎲','🚀','🕯️','🧭','🪐','🦉','🍄'];
async function changedRound(level, ctx){
  const little = ctx.little, pool = shuffle(little ? CH_LITTLE : CH_BIG);
  const n = little ? Math.min(3 + Math.floor((level-1)/2), 6) : Math.min(5 + Math.floor(level/2), 14);
  const view = little ? 3200 : Math.max(1500, 4200 - level*150);
  const items = pool.slice(0, n), fresh = pool[n], idx = rnd(n);
  const [field, cells] = cellGrid(n, Math.ceil(Math.sqrt(n*1.5)), i => items[i]);
  cells.forEach(c => c.disabled = true); ctx.stage.append(field);
  ctx.prompt('Remember these…', 'Remember these!');
  await sleep(view); cells.forEach(c => c.textContent = '❔'); ctx.prompt('…', 'Hmm!'); await sleep(800);
  cells.forEach((c,i) => { c.textContent = i === idx ? fresh : items[i]; c.disabled = false; });
  ctx.prompt('One thing changed. Which one is new?', 'Which one is new?');
  const [p, done] = roundPromise(); let fired = false;
  cells.forEach((c,i) => c.onclick = () => { if(fired) return; fired = true; const ok = i === idx;
    c.classList.add(ok?'good':'oops'); if(!ok) cells[idx].classList.add('good'); setTimeout(() => done(ok), ok ? 400 : 1200); });
  return p;
}

/* ===== 10. Middle Arrow (focus: ignore the neighbors) ===== */
async function flankRound(level, ctx){
  const little = ctx.little, trials = 5;
  const flank = little ? (level<3 ? 0 : level<6 ? 1 : 2) : Math.min(2 + Math.floor(level/4), 4);
  const limit = little ? 0 : Math.max(700, 2200 - level*80);
  const show = h('div',{style:'font-size:60px;letter-spacing:8px;min-height:90px;font-weight:900;font-family:system-ui;display:flex;align-items:center'});
  const tally = h('div',{style:'font-weight:800;color:var(--muted)'});
  const L = h('button',{class:'opt', style:'font-size:48px;min-width:120px'}, '←'), Rb = h('button',{class:'opt', style:'font-size:48px;min-width:120px'}, '→');
  ctx.stage.append(tally, show, h('div',{class:'opts'}, L, Rb));
  ctx.prompt('Which way does the MIDDLE arrow point? Ignore the others. (← → keys work)', 'Which way does the middle arrow point?');
  let right = 0;
  for(let t=0;t<trials;t++){
    tally.textContent = (t+1)+' / '+trials;
    const dir = pick(['←','→']), other = dir === '←' ? '→' : '←', side = (Math.random()<.5 ? dir : other).repeat(flank);
    show.innerHTML = ''; await sleep(350);
    show.innerHTML = `<span style="opacity:.75">${side}</span><span style="border-bottom:5px solid var(--accent)">${dir}</span><span style="opacity:.75">${side}</span>`;
    const got = await new Promise(res => { let tm; const f = v => { clearTimeout(tm); L.onclick = Rb.onclick = null; document.removeEventListener('keydown', k); res(v); };
      const k = e => { if(e.key==='ArrowLeft') f('←'); if(e.key==='ArrowRight') f('→'); };
      document.addEventListener('keydown', k); L.onclick = () => f('←'); Rb.onclick = () => f('→'); if(limit) tm = setTimeout(() => f(null), limit); });
    const ok = got === dir; if(ok) right++;
    show.innerHTML = ok ? '✓' : `<span style="font-size:22px">${got ? '✗' : '⏱'} The middle arrow pointed</span> ${dir}`; tone(ok ? 700 : 220, 100); await sleep(ok ? 400 : 1600);
  }
  return right >= 4;
}

/* ===== 11. Mirror Maker (spatial: symmetry) ===== */
function gridSvg(rows, size){ const H = rows.length, W = rows[0].length; let s = `<svg width="${W*size+4}" height="${H*size+4}">`;
  rows.forEach((r,y) => r.forEach((v,x) => { s += `<rect x="${x*size+2}" y="${y*size+2}" width="${size-3}" height="${size-3}" rx="3" fill="${v===null?'#fff':v?'#4338ca':'#eef2ff'}" stroke="${v?'#1e1b4b':'#c7d2fe'}" stroke-width="1.5" ${v===null?'stroke-dasharray="3 2"':''}/>`; }));
  s += `<line x1="${W/2*size+1}" y1="0" x2="${W/2*size+1}" y2="${H*size+4}" stroke="#78350f" stroke-width="3" stroke-dasharray="5 3"/></svg>`;
  return h('span',{html:s}); }
async function mirrorRound(level, ctx){
  const little = ctx.little, w = little ? 2 : Math.min(2 + Math.floor(level/4), 4), hh = little ? (level<4 ? 2 : 3) : Math.min(3 + Math.floor(level/5), 5);
  let half; const pal = r => r.every((v,i) => v === r[r.length-1-i]);
  do half = Array.from({length:hh}, () => Array.from({length:w}, () => Math.random() < .5));
  while(!half.flat().some(Boolean) || half.every(pal));
  const correct = half.map(r => r.concat(r.slice().reverse()));
  const cands = [half.map(r => r.concat(r))];
  if(!little || level >= 5){ const t = correct.map(r => r.slice()); const ty = rnd(hh), tx = w + rnd(w); t[ty][tx] = !t[ty][tx]; cands.push(t); }
  if(!little && level >= 6) cands.push(half.map((r,y) => r.concat(half[hh-1-y].slice().reverse())));
  const seen = new Set([JSON.stringify(correct)]); const opts = [correct];
  for(const c of cands){ const k = JSON.stringify(c); if(!seen.has(k)){ seen.add(k); opts.push(c); } }
  ctx.stage.append(gridSvg(half.map(r => r.concat(Array(w).fill(null))), little ? 46 : 34));
  ctx.prompt('Fold it over the dashed line. Which picture is the finished mirror?', 'Which one is the mirror picture?');
  return pickOne(ctx, shuffle(opts), correct, o => gridSvg(o, little ? 30 : 20));
}

/* ===== 12. Number Line (big) / Peek & Count (little) ===== */
async function lineRound(level, ctx){
  if(ctx.little){
    const n = R(1, Math.min(3 + level, 9)), time = Math.max(700, 1800 - level*100);
    const box = h('div',{class:'count', style:'min-height:160px;font-size:40px;max-width:300px'}, Array.from({length:n}, () => h('span',{},'⚫')));
    ctx.stage.append(box); ctx.prompt('Peek!', 'Peek! How many dots?');
    await sleep(time); box.replaceChildren(h('span',{style:'font-size:90px'},'🙈')); ctx.prompt('How many?', 'How many dots did you see?');
    return pickOne(ctx, uniqOpts(n, () => Math.max(1, n + pick([-2,-1,1,2])), level < 3 ? 2 : 3), n);
  }
  const tier = level<=4 ? 0 : level<=8 ? 1 : level<=12 ? 2 : 3;
  const [lo, hi, dp] = [[0,100,0],[0,1000,0],[-50,50,0],[0,1,2]][tier];
  let v; do v = +(lo + Math.random()*(hi-lo)).toFixed(dp); while(Math.abs(v-lo) < (hi-lo)*.06 || Math.abs(hi-v) < (hi-lo)*.06);
  const tol = Math.max(.03, .08 - level*.003), frac = (v-lo)/(hi-lo);
  const bar = h('div',{style:'position:relative;width:100%;max-width:620px;height:90px;cursor:crosshair;touch-action:manipulation'});
  bar.innerHTML = `<div style="position:absolute;left:0;right:0;top:44px;height:6px;background:#334155;border-radius:3px"></div>
    <div style="position:absolute;left:0;top:30px;width:3px;height:34px;background:#334155"></div><div style="position:absolute;right:0;top:30px;width:3px;height:34px;background:#334155"></div>
    ${tier===0||tier===2 ? '<div style="position:absolute;left:50%;top:36px;width:2px;height:22px;background:#94a3b8"></div>' : ''}
    <div style="position:absolute;left:0;top:68px;font-weight:800;transform:translateX(-30%)">${lo}</div><div style="position:absolute;right:0;top:68px;font-weight:800;transform:translateX(30%)">${hi}</div>`;
  ctx.stage.append(h('div',{class:'q-math'}, String(v)), bar);
  ctx.prompt('Tap where this number sits on the line.');
  const [p, done] = roundPromise();
  bar.onclick = e => { bar.onclick = null; const r = bar.getBoundingClientRect(), f = Math.min(1, Math.max(0, (e.clientX - r.left)/r.width)), ok = Math.abs(f - frac) <= tol;
    const mark = (x, txt, top) => bar.insertAdjacentHTML('beforeend', `<div style="position:absolute;left:${x*100}%;top:${top}px;transform:translateX(-50%);font-size:22px;font-weight:900">${txt}</div>`);
    mark(f, '<div style="font-size:12px;text-align:center">you</div>▼', -6); if(!ok) mark(frac, '<div style="font-size:12px;text-align:center">here</div>★', -6);
    setTimeout(() => done(ok), ok ? 600 : 1300); };
  return p;
}

/* ===== 13. Order Up (logic) ===== */
const SUP = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
function orderBig(level, n){
  const tier = level<=3 ? 0 : level<=7 ? 1 : level<=11 ? 2 : 3, out = [], seen = new Set();
  const add = (label, v) => { const k = v.toFixed(6); if(!seen.has(k)){ seen.add(k); out.push({label, v}); } };
  while(out.length < n){
    if(tier === 0){ const v = R(-20, 99); add(String(v), v); }
    else if(tier === 1){ const b = R(2,12), a = R(1,b-1); add(a+'/'+b, a/b); }
    else if(tier === 2){ if(Math.random()<.5){ const v = R(1,99)/100; add(v.toFixed(2).replace(/^0/,''), v); } else { const b = R(2,9), a = R(1,b-1); add(a+'/'+b, a/b); } }
    else { const k = pick([0,1,2,3]);
      if(k===0){ const e = R(3,9); add('2'+SUP[e], 2**e); } else if(k===1){ const b = R(4,15); add(b+'²', b*b); }
      else if(k===2){ const b = R(5,20); add('√'+(b*b), b); } else { const e = R(2,5); add('3'+SUP[e], 3**e); } }
  }
  return out;
}
async function orderRound(level, ctx){
  const little = ctx.little; let items;
  if(little){ const e = pick(['🐘','🐶','🌳','🍎','⭐','🐟']), n = level<3 ? 3 : level<6 ? 4 : 5;
    items = shuffle([22,34,48,64,84]).slice(0,n).map(s => ({ label: h('span',{style:`font-size:${s}px;line-height:1`}, e), v: s })); }
  else items = orderBig(level, Math.min(4 + Math.floor(level/5), 6));
  const sorted = items.slice().sort((a,b) => a.v - b.v);
  ctx.prompt('Tap them from smallest to biggest.', 'Tap from the smallest to the biggest!');
  const [p, done] = roundPromise(); let k = 0, over = false;
  ctx.stage.append(h('div',{class:'opts'}, shuffle(items).map(it => { const b = h('button',{class:'opt', style: little ? 'min-width:100px;min-height:100px' : ''}, it.label);
    b.onclick = () => { if(over || b.classList.contains('good')) return;
      if(it === sorted[k]){ b.classList.add('good'); b.append(h('span',{class:'ordn', style:'position:absolute;bottom:2px;left:6px;font-size:13px'}, String(k+1))); tone(500 + k*90, 100); if(++k === sorted.length){ over = true; setTimeout(() => done(true), 400); } }
      else { over = true; b.classList.add('oops','shake');
        [...b.parentNode.children].forEach(x => { const n = sorted.indexOf(x._it) + 1; if(!x.querySelector('.ordn')) x.append(h('span',{class:'ordn', style:'position:absolute;bottom:2px;left:6px;font-size:15px;font-weight:900'}, String(n))); });
        ctx.prompt('The right order is numbered 1, 2, 3… from smallest.', 'Here is the right order.'); setTimeout(() => done(false), 900); } };
    b._it = it; return b; })));
  return p;
}

/* ===== 14. Secret Code (logic + memory) ===== */
const CODE_PAIRS = [['🐶','🦴'],['🐱','🐟'],['🐰','🥕'],['🐵','🍌'],['🐝','🌻'],['🐭','🧀'],['🐼','🎋'],['🐦','🐛']];
async function codeRound(level, ctx){
  const keyBox = h('div',{style:'display:flex;gap:12px;flex-wrap:wrap;justify-content:center;font-size:30px;font-weight:800;background:#fef3c7;border:3px solid #78350f;border-radius:18px;padding:10px 16px'});
  ctx.stage.append(keyBox);
  if(ctx.little){
    const k = Math.min(2 + Math.floor((level-1)/2), 5), pairs = shuffle(CODE_PAIRS).slice(0,k), q = pick(pairs);
    keyBox.append(...pairs.map(([a,b]) => h('span',{}, a+' → '+b)));
    if(level >= 5){ ctx.prompt('Remember!', 'Remember who likes what!'); await sleep(3500); keyBox.replaceChildren(h('span',{style:'font-size:44px'},'🙈')); }
    ctx.stage.append(h('div',{style:'font-size:90px;line-height:1'}, q[0]));
    ctx.prompt('What does this one like?', 'What does this one like?');
    const opts = shuffle([q[1], ...shuffle(pairs.filter(p => p !== q).map(p => p[1])).slice(0, Math.min(k-1, 3))]);
    return pickOne(ctx, opts, q[1]);
  }
  const syms = shuffle(['★','▲','●','◆','■']), terms = Math.min(2 + Math.floor(level/4), 5);
  const ops = level < 4 ? ['+'] : level < 8 ? ['+','−'] : ['+','−','×'];
  const used = syms.slice(0, Math.min(terms, 4)), val = {}; used.forEach(s => val[s] = R(1,9));
  keyBox.append(...used.map(s => h('span',{style:'font-family:system-ui'}, s+' = '+val[s])));
  let show = '', js = ''; for(let i=0;i<terms;i++){ const s = pick(used); if(i){ const o = pick(ops); show += ' '+o+' '; js += {'+':'+','−':'-','×':'*'}[o]; } show += s; js += val[s]; }
  const ans = Function('return ('+js+')')();
  const hide = level >= 10;
  if(hide){ ctx.prompt('Memorize the key…'); await sleep(3500); keyBox.replaceChildren(h('span',{style:'font-size:18px'},'Key hidden — from memory!')); }
  ctx.stage.append(h('div',{class:'q-math', style:'font-family:system-ui'}, show+' = ?'));
  ctx.prompt('Decode it. (× before + and −)');
  return pickOne(ctx, uniqOpts(ans, () => ans + pick([-6,-4,-3,-2,-1,1,2,3,4,6]), 4), ans);
}

/* ===== 15. Catch It! (focus: tap only the target) ===== */
const CATCH_ANIMALS = ['🐸','🐱','🐶','🐵','🐷','🐮','🐰','🦊'];
const isPrime = n => { if(n<2) return false; for(let i=2;i*i<=n;i++) if(n%i===0) return false; return true; };
async function catchRound(level, ctx){
  const little = ctx.little, N = 10, d = little ? Math.max(1000, 1700 - level*60) : Math.max(650, 1300 - level*30);
  let rule, label, spoken, make;
  if(little){ const t = pick(CATCH_ANIMALS.slice(0,4)), others = CATCH_ANIMALS.filter(a => a !== t);
    label = 'Tap only '+t; spoken = 'Tap only when you see this one!'; rule = v => v === t; make = tgt => tgt ? t : pick(others);
    ctx.stage.append(h('div',{class:'target'}, t)); }
  else { const tier = level<=3 ? 0 : level<=6 ? 1 : level<=9 ? 2 : 3;
    const rules = [[v => v%2===0, 'Tap EVEN numbers only'], [v => v%3===0, 'Tap multiples of 3 only'], [isPrime, 'Tap PRIME numbers only'], [null, 'Tap when the number is BIGGER than the one before']];
    [rule, label] = rules[tier]; make = tgt => { let v; do v = R(2,99); while(rule && rule(v) !== tgt); return v; }; }
  const box = h('button',{class:'opt', style:'font-size:64px;min-width:180px;min-height:150px'}, '');
  const tally = h('div',{style:'font-weight:800;color:var(--muted)'});
  ctx.stage.append(tally, box, h('div',{style:'color:var(--muted);font-size:14px'}, little ? '' : 'Tap the box (or press Space)'));
  ctx.prompt(label, spoken);
  await sleep(little ? 2500 : 1500);
  let errors = 0, prev = null;
  for(let i=0;i<N;i++){
    tally.textContent = (i+1)+' / '+N;
    let v, tgt;
    if(!little && !rule){ v = R(2,99); tgt = prev !== null && v > prev; if(i === 0) tgt = null; }
    else { tgt = Math.random() < .4; v = make(tgt); }
    box.className = 'opt'; box.textContent = String(v);
    const tapped = await new Promise(res => { let tm; const f = x => { clearTimeout(tm); box.onclick = null; document.removeEventListener('keydown', k); res(x); };
      const k = e => { if(e.key === ' '){ e.preventDefault(); f(true); } };
      document.addEventListener('keydown', k); box.onclick = () => f(true); tm = setTimeout(() => f(false), d); });
    if(tgt !== null){ const ok = tapped === tgt; if(!ok) errors++;
      if(tapped){ box.classList.add(ok ? 'good' : 'oops'); tone(ok ? 700 : 200, 90); } else if(!ok){ box.classList.add('oops'); box.textContent = '⏱ ' + v; }
      if(!ok){ tally.textContent = v + (tgt ? ' was a match — tap it next time' : ' was not a match — don’t tap'); await sleep(1500); } }
    prev = v; await sleep(tapped ? 300 : 200); box.textContent = ''; box.className = 'opt'; await sleep(200);
  }
  return errors <= 1;
}

/* ===== add to catalog ===== */
Object.assign(GAMES, {
  odd:     { little:{ icon:'🐮', name:'Odd One Out', blurb:'Which one doesn’t belong?', round:oddRound },
             big:   { icon:'🧐', name:'Odd One Out', blurb:'Four numbers share a secret rule. Find the rule-breaker.', round:oddRound } },
  balance: { little:{ icon:'🍓', name:'Which Has More?', blurb:'Tap the side with more.', round:balanceRound },
             big:   { icon:'⚖️', name:'Fruit Algebra', blurb:'Each fruit hides a number. Use the clues to crack it.', round:balanceRound } },
  walk:    { little:{ icon:'🐰', name:'Bunny Hop', blurb:'Follow the arrows. Where does the bunny land?', round:walkRound },
             big:   { icon:'🧭', name:'Arrow Walk', blurb:'Trace the moves in your head — later from memory.', round:walkRound } },
  changed: { little:{ icon:'🦁', name:'What’s New?', blurb:'Look, then find the new animal.', round:changedRound },
             big:   { icon:'👀', name:'What Changed?', blurb:'Study the scene. One item gets swapped — spot it.', round:changedRound } },
  flank:   { little:{ icon:'⬅️', name:'Middle Arrow', blurb:'Which way does the middle arrow point?', round:flankRound },
             big:   { icon:'🎯', name:'Middle Arrow', blurb:'Fast: call the middle arrow, ignore the crowd.', round:flankRound } },
  mirror:  { little:{ icon:'🦋', name:'Mirror Picture', blurb:'Find the mirror half.', round:mirrorRound },
             big:   { icon:'🪞', name:'Mirror Maker', blurb:'Fold the pattern over the line — which is right?', round:mirrorRound } },
  line:    { little:{ icon:'🙈', name:'Peek & Count', blurb:'Peek at the dots, then say how many.', round:lineRound },
             big:   { icon:'📏', name:'Number Line', blurb:'Place numbers, negatives and decimals by feel.', round:lineRound } },
  order:   { little:{ icon:'🐘', name:'Small to Big', blurb:'Tap from smallest to biggest.', round:orderRound },
             big:   { icon:'📶', name:'Order Up', blurb:'Sort fractions, decimals, powers and roots.', round:orderRound } },
  code:    { little:{ icon:'🦴', name:'Who Likes What?', blurb:'Match each animal to its food.', round:codeRound },
             big:   { icon:'🔐', name:'Secret Code', blurb:'Decode symbol math — later with the key hidden.', round:codeRound } },
  catch:   { little:{ icon:'🐵', name:'Catch It!', blurb:'Tap only your animal.', round:catchRound },
             big:   { icon:'🚦', name:'Catch It!', blurb:'Tap only what fits the rule. Hold back on the rest.', round:catchRound } },
});
