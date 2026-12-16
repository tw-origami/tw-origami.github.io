/* Brain Gym — isometric "infographic world" games (Big mode only, no numbers in play).
   Uses helpers from index.html (h, rnd, pick, shuffle, wait, tone, roundPromise, reveal) and games2.js (pickOne, R). */

/* ---------- tiny isometric renderer ----------
   Faces are shaded light (top) / mid (left) / dark (right): depth reads from lightness, not hue. */
const SH = {
  indigo:['#e0e7ff','#818cf8','#3730a3'], stone:['#f1f5f9','#94a3b8','#475569'], honey:['#fef3c7','#f59e0b','#78350f'],
  lava:['#fde68a','#ea580c','#7c2d12'], dark:['#475569','#1e293b','#0f172a'], grass:['#ecfccb','#a3a3a3','#525252'],
};
function Iso(s = 26){
  const F = []; let gid = null;
  const P = (x,y,z) => [(x-y)*s*0.866, (x+y)*s*0.5 - z*s];
  const poly = (pts, fill, key) => F.push({ pts: pts.map(p => P(...p)), fill, key, gid });
  return {
    group(id, fn){ const o = gid; gid = id; fn(); gid = o; },
    tile(x, y, fill = '#f1f5f9', z = 0, key){ poly([[x,y,z],[x+1,y,z],[x+1,y+1,z],[x,y+1,z]], fill, key ?? (-1000 + x + y)); },
    cube(x, y, z, sh = SH.indigo){ const k = x + y + z*0.001;
      poly([[x,y,z+1],[x+1,y,z+1],[x+1,y+1,z+1],[x,y+1,z+1]], sh[0], k);
      poly([[x,y+1,z+1],[x+1,y+1,z+1],[x+1,y+1,z],[x,y+1,z]], sh[1], k);
      poly([[x+1,y,z+1],[x+1,y+1,z+1],[x+1,y+1,z],[x+1,y,z]], sh[2], k); },
    label(x, y, z, text, size = s*0.95, key, badge = false){ const [px,py] = P(x+.5, y+.5, z); F.push({ text, px, py, size, badge, key: badge ? 1e6 : key ?? (x + y + z*0.001 + 0.0005), gid }); },
    path(pts, key = -500){ F.push({ path: pts.map(p => P(...p)), key, gid }); },
    svg(maxW = 560){
      const all = F.flatMap(f => f.pts || f.path || [[f.px - f.size/2, f.py - f.size], [f.px + f.size/2, f.py + f.size/2]]);
      const x0 = Math.min(...all.map(p=>p[0])) - 6, x1 = Math.max(...all.map(p=>p[0])) + 6, y0 = Math.min(...all.map(p=>p[1])) - 6, y1 = Math.max(...all.map(p=>p[1])) + 6;
      const sorted = F.map((f,i) => [f,i]).sort((a,b) => a[0].key - b[0].key || a[1] - b[1]).map(a => a[0]);
      let out = '', open = null;
      for(const f of sorted){
        if(f.gid !== open){ if(open !== null) out += '</g>'; if(f.gid !== null) out += `<g data-i="${f.gid}" style="cursor:pointer">`; open = f.gid; }
        if(f.pts) out += `<polygon points="${f.pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${f.fill}" stroke="#1e293b" stroke-width="1" stroke-linejoin="round"/>`;
        else if(f.path){ const d = f.path.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');
          out += `<polyline points="${d}" fill="none" stroke="#1e293b" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${d}" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`; }
        else { if(f.badge) out += `<circle cx="${f.px.toFixed(1)}" cy="${(f.py - f.size*0.3).toFixed(1)}" r="${(f.size*0.62).toFixed(1)}" fill="#fff" stroke="#1e293b" stroke-width="2"/>`;
          out += `<text x="${f.px.toFixed(1)}" y="${(f.py - f.size*0.3).toFixed(1)}" font-size="${f.size.toFixed(0)}" text-anchor="middle" dominant-baseline="central" style="pointer-events:none;font-family:system-ui;font-weight:800">${f.text}</text>`; }
      }
      if(open !== null) out += '</g>';
      const w = x1 - x0, hh = y1 - y0;
      return `<svg viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${w.toFixed(0)} ${hh.toFixed(0)}" width="${Math.min(maxW, w*2).toFixed(0)}" style="max-width:100%;height:auto">${out}</svg>`;
    },
  };
}
function isoBox(onPick){ const box = h('div',{style:'display:flex;justify-content:center;width:100%'}); if(onPick) box.addEventListener('click', e => { const g = e.target.closest('[data-i]'); if(g) onPick(g.dataset.i); }); return box; }
const SYMS = ['★','▲','●','◆','■'];

/* ===== 1. Pipe Tracer (city water) ===== */
async function pipeRound(level, ctx){
  const n = Math.min(3 + Math.floor(level/4), 5), cols = Math.min(3 + level, 10);
  const rows = [[...Array(n).keys()]];
  for(let c=0;c<cols;c++){ const o = rows[rows.length-1].slice(); for(let r=0;r<n-1;r++) if(Math.random() < .55){ [o[r],o[r+1]] = [o[r+1],o[r]]; r++; } rows.push(o); }
  const I = Iso(30), W = cols*2 + 2, syms = shuffle(SYMS).slice(0,n);
  for(let x=0;x<W;x++) for(let y=0;y<n*2;y++) I.tile(x, y, (x+y)%2 ? '#f8fafc' : '#eef2ff');
  for(let s=0;s<n;s++){ const pts = rows.map((o,c) => [1 + c*2, o.indexOf(s)*2 + 1, 0]); I.path([[0, s*2+1, 0], ...pts, [W, pts[pts.length-1][1], 0]]); }
  const tr = rnd(n), ans = syms[rows[rows.length-1][tr]];
  for(let s=0;s<n;s++){ I.cube(-1.2, s*2 + .5, 0, SH.stone); I.label(-1.2, s*2 + .5, 1, syms[s], 18, null, true); }
  for(let r=0;r<n;r++){ I.cube(W + .2, r*2 + .5, 0, r === tr ? SH.honey : SH.stone); I.label(W + .2, r*2 + .5, 1, r === tr ? '⭐' : '🏠', 18, null, true); }
  const box = isoBox(); box.innerHTML = I.svg(900); ctx.stage.append(box);
  ctx.prompt('Which valve feeds the ⭐ house? Trace its pipe.');
  return pickOne(ctx, syms, ans);
}

/* ===== 2. Mail Route (post office memory) ===== */
const HOUSE_TAGS = ['🌻','🎈','🐟','⚓','🍄','🔔','🌙','🎸','🍀','🍎','🎩','🪁','🦋','🌵','🧲','🦉'];
async function mailRound(level, ctx){
  const g = level < 7 ? 3 : 4, nH = g*g, tags = shuffle(HOUSE_TAGS).slice(0, nH);
  const len = Math.min(3 + Math.floor(level/2), 9), seq = [];
  while(seq.length < len){ const i = rnd(nH); if(i !== seq[seq.length-1]) seq.push(i); }
  const reverse = level >= 10 && Math.random() < .5;
  let pickHandler = null; const box = isoBox(i => pickHandler && pickHandler(+i));
  const draw = (hi = -1, mark = null) => { const I = Iso(24);
    for(let x=-1;x<g*2;x++) for(let y=-1;y<g*2;y++) I.tile(x, y, (x%2 && y%2) ? '#f1f5f9' : '#e2e8f0');
    for(let i=0;i<nH;i++){ const x = (i%g)*2, y = Math.floor(i/g)*2;
      I.group(i, () => { I.cube(x, y, 0, i === hi ? SH.honey : (mark && mark[i]) ? SH.indigo : SH.stone); I.label(x, y, 1, tags[i]); if(i === hi) I.label(x, y, 1.9, '📦'); }); }
    box.innerHTML = I.svg(480); };
  ctx.stage.append(box); draw();
  ctx.prompt('Watch the mail truck’s route…'); await wait(700);
  const speed = Math.max(420, 800 - level*20);
  for(const i of seq){ draw(i); tone(440 + (i%8)*60, 120); await wait(speed); draw(); await wait(speed*.3); }
  const want = reverse ? seq.slice().reverse() : seq;
  ctx.prompt(reverse ? 'Deliver in REVERSE order ⟲' : 'Now deliver in the same order.');
  const [p, done] = roundPromise(); let k = 0; const visited = {};
  pickHandler = i => { if(k >= want.length) return;
    if(i !== want[k]){ k = want.length; draw(i); ctx.prompt('The route was: ' + want.map(w => tags[w]).join(' → ')); setTimeout(() => done(false), 400); return; }
    visited[i] = 1; k++; draw(i, visited); tone(660, 90); setTimeout(() => draw(-1, visited), 200);
    if(k === want.length) setTimeout(() => done(true), 400); };
  return p;
}

/* ===== 3. Hive Top View (beehive crates: 3D → plan view) ===== */
function topSvg(hgt, size = 20){ const g = hgt.length, F = ['#ffffff','#fde68a','#f59e0b','#78350f'];
  let s = `<svg width="${g*size+24}" height="${g*size+24}"><text x="2" y="12" font-size="13">🐝</text>`;
  hgt.forEach((row,x) => row.forEach((v,y) => { s += `<rect x="${x*size+16}" y="${y*size+16}" width="${size-2}" height="${size-2}" rx="2" fill="${F[v]}" stroke="#475569" stroke-width="1.2"/>`; }));
  return h('span',{html: s + '</svg>'}); }
async function topRound(level, ctx){
  const g = level < 5 ? 3 : 4, nOpts = level < 4 ? 3 : 4;
  const T = m => m[0].map((_,i) => m.map(r => r[i])), R180 = m => m.slice().reverse().map(r => r.slice().reverse()), R90 = m => T(m).map(r => r.slice().reverse());
  let hgt, opts;
  for(;;){
    hgt = Array.from({length:g}, () => Array.from({length:g}, () => Math.random() < .3 ? 0 : 1 + rnd(3)));
    const alt = hgt.map(r => r.slice()); const [ax, ay] = Math.random() < .5 ? [g-1, rnd(g)] : [rnd(g), g-1]; // front row: always visible alt[ax][ay] = (alt[ax][ay] + 1 + rnd(3)) % 4;
    const seen = new Set([JSON.stringify(hgt)]); opts = [hgt];
    for(const c of [T(hgt), alt, R180(hgt), R90(hgt)]){ const k = JSON.stringify(c); if(!seen.has(k) && opts.length < nOpts){ seen.add(k); opts.push(c); } }
    if(opts.length === nOpts) break;
  }
  const I = Iso(22); I.label(-1.2, -1.2, 0, '🐝', 20);
  for(let x=0;x<g;x++) for(let y=0;y<g;y++){ I.tile(x, y, '#f8fafc'); for(let z=0;z<hgt[x][y];z++) I.cube(x, y, z, SH.honey); }
  const box = isoBox(); box.innerHTML = I.svg(320); ctx.stage.append(box);
  ctx.prompt('Honey crates from the side. Which is the view from directly ABOVE? (darker = taller, 🐝 marks the same corner)');
  return pickOne(ctx, shuffle(opts), hgt, o => topSvg(o));
}

/* ===== 4. Lava Flow (volcano logic) ===== */
async function lavaRound(level, ctx){
  const g = level < 6 ? 4 : 5, nV = level < 8 ? 3 : 4;
  let H, path, peak;
  for(let tries=0;;tries++){
    const px = 1 + rnd(g-2), py = 1 + rnd(g-2), top = g < 5 ? 4 : 5;
    H = Array.from({length:g}, (_,x) => Array.from({length:g}, (_,y) => Math.max(0, top - Math.round((Math.abs(x-px) + Math.abs(y-py)) * .9) - rnd(level < 6 ? 2 : 3))));
    H[px][py] = top + 1; peak = [px,py]; path = [peak];
    let [cx,cy] = peak, ok = true;
    for(;;){ const nb = [[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy]) => [cx+dx, cy+dy]).filter(([x,y]) => x>=0 && y>=0 && x<g && y<g && H[x][y] < H[cx][cy]);
      if(!nb.length) break; const m = Math.min(...nb.map(([x,y]) => H[x][y])), lows = nb.filter(([x,y]) => H[x][y] === m);
      if(lows.length > 1){ ok = false; break; } [cx,cy] = lows[0]; path.push([cx,cy]); }
    if(ok && path.length >= 3) break;
  }
  const end = path[path.length-1], onPath = new Set(path.map(p => p.join())), villages = [end];
  for(const [x,y] of shuffle(Array.from({length:g*g}, (_,i) => [i%g, Math.floor(i/g)]))){ if(villages.length >= nV) break;
    if(!onPath.has(x+','+y) && villages.every(([a,b]) => Math.abs(a-x) + Math.abs(b-y) >= 2)) villages.push([x,y]); }
  const syms = shuffle(SYMS).slice(0, villages.length), vAt = {}; villages.forEach((v,i) => vAt[v.join()] = syms[i]);
  const I = Iso(34);
  for(let x=0;x<g;x++) for(let y=0;y<g;y++){ const hh = H[x][y]; I.tile(x, y, '#f5f5f4');
    for(let z=0;z<hh;z++) I.cube(x, y, z, (x === peak[0] && y === peak[1] && z === hh-1) ? SH.lava : SH.stone);
    if(x === peak[0] && y === peak[1]) I.label(x, y, hh, '🔥');
    if(vAt[x+','+y]) I.label(x, y, hh, vAt[x+','+y], 20, null, true); }
  const box = isoBox(); box.innerHTML = I.svg(540); ctx.stage.append(box);
  ctx.prompt('Lava always flows to the LOWEST next-door block (no diagonals) until it can’t go lower. Which village does it reach?');
  return pickOne(ctx, syms, vAt[end.join()]);
}

/* ===== 5. Farm to Table (process order) ===== */
const CHAINS = [
  ['Bread 🥖', [['🌱','Plant seeds'],['🌾','Grow wheat'],['🚜','Harvest'],['🏭','Mill into flour'],['🥣','Mix dough'],['🔥','Bake'],['🏪','Sell']]],
  ['Chocolate 🍫', [['🌳','Grow cacao trees'],['🧺','Pick the pods'],['☀️','Ferment & dry beans'],['🚢','Ship beans'],['🔥','Roast'],['⚙️','Grind & mix'],['🍫','Mold & wrap']]],
  ['T-shirt 👕', [['🌱','Plant cotton'],['☁️','Pick cotton bolls'],['🧹','Clean the fiber'],['🧵','Spin thread'],['🪡','Weave cloth'],['✂️','Cut & sew'],['👕','Wear it']]],
  ['Newspaper 📰', [['🌲','Grow trees'],['🪓','Cut logs'],['🪵','Chip the wood'],['🫧','Make pulp'],['📜','Press & dry sheets'],['🖨️','Print'],['📰','Deliver']]],
  ['Honey 🍯', [['🌸','Flowers bloom'],['🐝','Bees gather nectar'],['🏠','Store it in the hive'],['💨','Bees fan it thick'],['🧑‍🌾','Beekeeper collects'],['🫙','Strain & jar'],['🍯','Spread on toast']]],
  ['Tap water 🚰', [['🌧️','Rain falls'],['🏞️','Flows into rivers'],['🏔️','Stored in a reservoir'],['🧪','Filtered & cleaned'],['⚙️','Pumped uphill'],['🗼','Held in a water tower'],['🚰','Comes out the tap']]],
];
async function farmRound(level, ctx){
  const [title, steps] = pick(CHAINS), n = Math.min(4 + Math.floor(level/3), 7), icons = level >= 10;
  const keep = shuffle([...Array(7).keys()]).slice(0, n).sort((a,b) => a-b), chain = keep.map(i => steps[i]);
  const belt = isoBox(); const placed = [];
  const draw = () => { const I = Iso(26); for(let x=0;x<n;x++){ I.tile(x, 0, x%2 ? '#e2e8f0' : '#cbd5e1'); if(placed[x]) I.label(x, 0, 0, placed[x], 28); } belt.innerHTML = I.svg(460); };
  draw(); ctx.stage.append(h('div',{style:'font-weight:900;font-size:22px'}, 'Make: '+title), belt);
  ctx.prompt(icons ? 'Put the steps in order — pictures only now.' : 'Tap the steps in the order they happen.');
  const [p, done] = roundPromise(); let k = 0, over = false;
  ctx.stage.append(h('div',{class:'opts'}, shuffle(chain).map(st => { const b = h('button',{class:'opt', style:'flex-direction:column;font-size:30px;min-width:110px'}, st[0], icons ? null : h('span',{style:'font-size:13px;font-weight:700'}, st[1]));
    b.onclick = () => { if(over || b.classList.contains('good')) return;
      if(st === chain[k]){ b.classList.add('good'); placed[k] = st[0]; draw(); tone(500 + k*80, 100); if(++k === n){ over = true; setTimeout(() => done(true), 500); } }
      else { over = true; b.classList.add('oops','shake'); chain.forEach((c,i) => placed[i] = c[0]); draw(); setTimeout(() => done(false), 1400); } };
    return b; })));
  return p;
}

/* ===== 6. Packet Path (internet routing) ===== */
async function packetRound(level, ctx){
  const g = Math.min(4 + Math.floor(level/4), 6), shortest = level >= 6;
  const id = (x,y) => y*g + x, xy = i => [i%g, Math.floor(i/g)];
  let broken, start, end, dist;
  for(;;){
    start = id(0, rnd(g)); end = id(g-1, rnd(g));
    broken = new Set(); const nb = Math.min(2 + Math.floor(level/2), Math.floor(g*g*.35));
    while(broken.size < nb){ const i = rnd(g*g); if(i !== start && i !== end) broken.add(i); }
    const D = {[start]:0}, q = [start];
    while(q.length){ const c = q.shift(), [x,y] = xy(c); for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy; if(nx<0||ny<0||nx>=g||ny>=g) continue; const n = id(nx,ny); if(broken.has(n) || n in D) continue; D[n] = D[c]+1; q.push(n); } }
    if(end in D && D[end] >= g){ dist = D[end]; break; }
  }
  const path = [start]; let over = false;
  const canGo = i => { const [ax,ay] = xy(path[path.length-1]), [bx,by] = xy(i); return Math.abs(ax-bx) + Math.abs(ay-by) === 1 && !path.includes(i) && !broken.has(i); };
  // Rebuild one shortest route (walk back from the end through distance - 1 each step) to show after a miss.
  const D2 = {[start]:0}, q2 = [start];
  while(q2.length){ const c = q2.shift(), [x,y] = xy(c); for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy; if(nx<0||ny<0||nx>=g||ny>=g) continue; const n = id(nx,ny); if(broken.has(n) || n in D2) continue; D2[n] = D2[c]+1; q2.push(n); } }
  const showBest = () => { const best = [end]; while(best[0] !== start){ const [x,y] = xy(best[0]);
      const prev = [[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy]) => [x+dx,y+dy]).filter(([nx,ny]) => nx>=0&&ny>=0&&nx<g&&ny<g).map(([nx,ny]) => id(nx,ny)).find(n => D2[n] === D2[best[0]] - 1); best.unshift(prev); }
    path.length = 0; path.push(...best); draw(); ctx.prompt('A shortest route: ' + dist + ' steps (shown with dots).'); };
  const [p, done] = roundPromise();
  const box = isoBox(si => { if(over) return; const i = +si, last = path[path.length-1];
    if(i === last && path.length > 1){ path.pop(); draw(); stepInfo(); return; }
    const [ax,ay] = xy(last), [bx,by] = xy(i);
    if(Math.abs(ax-bx) + Math.abs(ay-by) !== 1 || path.includes(i)){ info.textContent = 'Tap a server touching your last one (the ones marked +).'; return; }
    if(broken.has(i)){ over = true; path.push(i); draw(i); info.textContent = '✗ That server is broken.'; setTimeout(showBest, 900); setTimeout(() => done(false), 700); return; }
    path.push(i); tone(520 + path.length*20, 70); draw(); stepInfo();
    if(i === end){ over = true; const ok = !shortest || path.length-1 === dist; if(!ok) showBest(); setTimeout(() => done(ok), 500); }
    else if(shortest && path.length-1 >= dist){ over = true; showBest(); setTimeout(() => done(false), 600); } });
  const draw = (bad = -1) => { const I = Iso(24);
    for(let i=0;i<g*g;i++){ const [x,y] = xy(i);
      I.group(i, () => { if(broken.has(i)){ I.cube(x, y, 0, i === bad ? SH.lava : SH.dark); I.label(x, y, 1, '✗', 18, null, true); }
        else { const on = path.includes(i), nxt = !over && canGo(i); I.cube(x, y, 0, on ? SH.indigo : SH.stone); if(on && i !== start && i !== end) I.label(x, y, 1, '•', 26);
          if(nxt && i !== end) I.label(x, y, 1, '+', 24);
          if(i === start) I.label(x, y, 1, '📡', 18, null, true); if(i === end) I.label(x, y, 1, '💻', 18, null, true); } }); }
    box.innerHTML = I.svg(460); };
  const info = h('div',{style:'font-weight:800;min-height:24px;color:var(--muted);text-align:center'});
  const stepInfo = () => { if(!over) info.textContent = shortest ? 'Steps: ' + (path.length-1) + ' of ' + dist + ' (the shortest route is ' + dist + ' steps)' : 'Steps: ' + (path.length-1); };
  draw(); ctx.stage.append(box, info); stepInfo();
  ctx.prompt('Send the message from 📡 to 💻: tap a server marked + to move there. Avoid ✗ (broken).' + (shortest ? ' Get there in exactly ' + dist + ' steps.' : '') + ' Tap your last one again to undo.');
  return p;
}

/* ===== 7. Sort Line (recycling) ===== */
const BINS = [
  { icon:'📄', name:'Paper',   items:['📰','📦','📚','✉️','🗞️'] },
  { icon:'🧴', name:'Plastic', items:['🧴','🥤','🪣','🍼','🛍️'] },
  { icon:'🫙', name:'Glass',   items:['🫙','🍾','🍷','🥃'] },
  { icon:'🍂', name:'Compost', items:['🍌','🍎','🥕','🥚','🍂','🌽'] },
  { icon:'🗑️', name:'Trash',   items:['🧽','🪥','🩹','🎈'] },
];
async function sortRound(level, ctx){
  const bins = level >= 8 ? BINS : BINS.slice(0,4), N = 8, d = Math.max(1300, 3800 - level*130);
  const belt = isoBox(), msg = h('div',{style:'font-weight:800;min-height:24px;color:var(--muted)'});
  const draw = item => { const I = Iso(30); for(let x=0;x<5;x++) I.tile(x, 0, x%2 ? '#d1d5db' : '#e5e7eb'); if(item) I.label(2, 0, 0, item, 44); belt.innerHTML = I.svg(380); };
  draw(); let resolve = null;
  ctx.stage.append(belt, msg, h('div',{class:'opts'}, bins.map(b => h('button',{class:'opt', style:'flex-direction:column;font-size:30px;min-width:96px', on:{click:() => resolve && resolve(b)}}, b.icon, h('span',{style:'font-size:13px'}, b.name)))));
  ctx.prompt('Quick! Tap the right bin for each item on the belt.');
  let errors = 0;
  for(let i=0;i<N;i++){
    const bin = pick(bins), item = pick(bin.items); draw(item); msg.textContent = '';
    const got = await new Promise(res => { const t = setTimeout(() => { resolve = null; res(null); }, d); resolve = b => { clearTimeout(t); resolve = null; res(b); }; });
    const ok = got === bin; if(!ok) errors++;
    msg.textContent = ok ? '✓ '+bin.name : (got ? '✗ that goes in '+bin.name : '⏱ that goes in '+bin.name); tone(ok ? 700 : 220, 90);
    await wait(ok ? 300 : 1500);
  }
  return errors <= 1;
}

/* ===== 8. Castle Turn (3D mental rotation) ===== */
const n3 = cs => { const m = [0,1,2].map(a => Math.min(...cs.map(c => c[a]))); return cs.map(c => c.map((v,a) => v - m[a])).sort((a,b) => a[0]-b[0] || a[1]-b[1] || a[2]-b[2]); };
const k3 = cs => n3(cs).map(c => c.join(',')).join(';');
const rz = cs => cs.map(([x,y,z]) => [y,-x,z]), mz = cs => cs.map(([x,y,z]) => [-x,y,z]);
const rz4 = cs => { const o = [cs]; for(let i=0;i<3;i++) o.push(rz(o[i])); return o; };
function genCastle(k, tall){
  for(;;){ const cs = [[0,0,0]], has = new Set(['0,0,0']);
    for(let t=0; cs.length < k && t < 400; t++){ const [x,y,z] = pick(cs), [dx,dy,dz] = pick([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,1]]), c = [x+dx, y+dy, z+dz], key = c.join();
      if(c[2] < 0 || c[2] > 2 || has.has(key) || Math.abs(c[0]) > 2 || Math.abs(c[1]) > 2) continue;
      if(c[2] > 0 && !has.has([c[0],c[1],c[2]-1].join())) continue; has.add(key); cs.push(c); }
    if(cs.length < k || (tall && !cs.some(c => c[2] > 0))) continue;
    const rk = new Set(rz4(cs).map(k3)); if(!rz4(mz(cs)).some(m => rk.has(k3(m)))) return cs; }
}
function castleSvg(cs, s, maxW){ const I = Iso(s); n3(cs).forEach(([x,y,z]) => I.cube(x, y, z, SH.stone)); return I.svg(maxW); }
async function castleRound(level, ctx){
  const k = Math.min(4 + Math.floor(level/3), 8), shape = genCastle(k, level >= 3), rk = new Set(rz4(shape).map(k3));
  const correct = rz4(shape)[1 + rnd(3)], nOpts = level < 4 ? 3 : 4, seen = new Set([k3(correct)]), dis = [];
  for(const m of shuffle(rz4(mz(shape)))){ if(dis.length >= nOpts-1 || (level < 7 && dis.length >= 1)) break; const kk = k3(m); if(!seen.has(kk)){ seen.add(kk); dis.push(m); } }
  while(dis.length < nOpts-1){ const o = genCastle(k, level >= 3), kk = k3(o); if(!rk.has(kk) && !seen.has(kk)){ seen.add(kk); dis.push(rz4(o)[rnd(4)]); } }
  const box = isoBox(); box.innerHTML = castleSvg(shape, 28, 240);
  ctx.stage.append(h('div',{style:'border:3px solid #78350f;background:#fef3c7;border-radius:18px;padding:8px'}, box));
  ctx.prompt('This castle keep spins on a turntable. Which one is the SAME keep, just turned? (Mirror images don’t count.)');
  return pickOne(ctx, shuffle([correct, ...dis]), correct, o => h('span',{html: castleSvg(o, 22, 130)}));
}

/* ===== 9. Switchboard (power grid logic) ===== */
function genCircuit(nLeaves){ const leaves = shuffle(SYMS).slice(0, nLeaves).map(s => ({ s, on: Math.random() < .5 }));
  const build = arr => arr.length === 1 ? arr[0] : (() => { const cut = 1 + rnd(arr.length-1); return { t: pick(['S','P']), a: build(arr.slice(0,cut)), b: build(arr.slice(cut)) }; })();
  return { tree: build(leaves), leaves }; }
const ev = n => n.s ? n.on : n.t === 'S' ? ev(n.a) && ev(n.b) : ev(n.a) || ev(n.b);
function circuitEl(n){
  if(n.s) return h('div',{style:`display:flex;flex-direction:column;align-items:center;padding:4px 8px;border-radius:10px;font-weight:900;min-width:52px;${n.on ? 'background:#1e293b;color:#fff;border:2px solid #1e293b' : 'background:#fff;color:#1e293b;border:2px dashed #64748b'}`},
    h('span',{style:'font-size:20px'}, n.s), h('span',{style:'font-size:11px'}, n.on ? '━ ON' : '╱ OFF'));
  if(n.t === 'S') return h('div',{style:'display:flex;align-items:center;gap:2px'}, circuitEl(n.a), h('span',{style:'font-weight:900'},'━'), circuitEl(n.b));
  return h('div',{style:'display:flex;flex-direction:column;align-items:center;gap:6px;border-left:3px solid #1e293b;border-right:3px solid #1e293b;padding:4px 6px;border-radius:6px'}, circuitEl(n.a), circuitEl(n.b));
}
async function switchRound(level, ctx){
  const L = Math.min(2 + Math.floor(level/3), 5); let c, ans;
  for(let t=0;t<2000;t++){ c = genCircuit(L); if(ev(c.tree)) continue;
    const fixes = c.leaves.filter(l => { l.on = !l.on; const r = ev(c.tree); l.on = !l.on; return r; });
    if(fixes.length === 1){ ans = fixes[0].s; break; } }
  if(!ans) return switchRound(Math.max(1, level-1), ctx);
  const lamp = h('span',{style:'font-size:44px;filter:grayscale(1) brightness(.6)'}, '💡');
  ctx.stage.append(h('div',{style:'display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center'}, h('span',{style:'font-size:36px'},'🔋'), h('span',{style:'font-weight:900'},'━'), circuitEl(c.tree), h('span',{style:'font-weight:900'},'━'), lamp));
  ctx.stage.append(h('div',{style:'color:var(--muted);font-size:13px;text-align:center'}, 'Side by side = power must pass through BOTH. Stacked between rails = EITHER path works.'));
  ctx.prompt('The lamp is dark. Flip exactly ONE switch to light it. Which one?');
  const r = await pickOne(ctx, c.leaves.map(l => l.s), ans);
  if(r){ lamp.style.filter = 'none'; await wait(300); }
  return r;
}

/* ===== 10. Memory Palace (how memory works) ===== */
const ROOM_THINGS = ['🪴','🛋️','🎹','🕰️','🧸','📚','🎨','🏺','🪑','🛏️','🧳','🔭','🎻','🖼️'];
async function palaceRound(level, ctx){
  const g = level < 5 ? 3 : level < 10 ? 4 : 5, n = Math.min(2 + Math.floor(level/2), 7), asks = level < 6 ? 1 : level < 12 ? 2 : 3;
  const cells = shuffle([...Array(g*g).keys()]).slice(0, n), things = shuffle(ROOM_THINGS).slice(0, n), at = {}; cells.forEach((c,i) => at[c] = things[i]);
  let handler = null; const box = isoBox(i => handler && handler(+i));
  const draw = (show, marks = {}) => { const I = Iso(30);
    for(let x=0;x<g;x++) I.cube(x, -1, 0, SH.indigo); for(let y=0;y<g;y++) I.cube(-1, y, 0, SH.indigo);
    for(let i=0;i<g*g;i++){ const x = i%g, y = Math.floor(i/g);
      I.group(i, () => { I.tile(x, y, marks[i] === 'good' ? '#d1fae5' : marks[i] === 'oops' ? '#3f1d2b' : (x+y)%2 ? '#f8fafc' : '#e2e8f0');
        if(show && at[i]) I.label(x, y, 0, at[i], 30); if(marks[i] === 'oops') I.label(x, y, 0, '✗', 22); }); }
    box.innerHTML = I.svg(440); };
  draw(true); ctx.stage.append(box);
  ctx.prompt('Walk through the room and remember where everything is…');
  await wait(Math.max(2500, 6000 - level*200));
  draw(false);
  const asked = shuffle(cells).slice(0, asks), q = h('div',{style:'font-size:56px;line-height:1'});
  ctx.stage.prepend(q);
  for(let a=0;a<asked.length;a++){
    q.textContent = at[asked[a]]; ctx.prompt('Where was this? Tap its spot on the floor.' + (asked.length > 1 ? ` (${'•'.repeat(a+1)}${'◦'.repeat(asked.length-a-1)})` : ''));
    const pickI = await new Promise(res => handler = res); handler = null;
    if(pickI !== asked[a]){ draw(true, {[pickI]:'oops', [asked[a]]:'good'}); await wait(1300); return false; }
    tone(700, 90); draw(false, {[pickI]:'good'}); await wait(400); draw(false);
  }
  return true;
}

/* ===== catalog: Big mode only ===== */
Object.assign(GAMES, {
  pipes:   { big:{ icon:'🚰', name:'Pipe Tracer',   blurb:'City water: follow the tangled pipes to the right valve.', round:pipeRound } },
  mail:    { big:{ icon:'📮', name:'Mail Route',    blurb:'Remember the truck’s route through town, then deliver it.', round:mailRound } },
  hive:    { big:{ icon:'🐝', name:'Hive Top View', blurb:'See stacked honey crates from the side — pick the view from above.', round:topRound } },
  lava:    { big:{ icon:'🌋', name:'Lava Flow',     blurb:'Read the terrain and predict which village the lava reaches.', round:lavaRound } },
  farm:    { big:{ icon:'🚜', name:'Farm to Table', blurb:'Put the steps that make bread, chocolate, honey and more in order.', round:farmRound } },
  packet:  { big:{ icon:'📡', name:'Packet Path',   blurb:'Route a message across the internet around broken servers.', round:packetRound } },
  recycle: { big:{ icon:'♻️', name:'Sort Line',     blurb:'Items roll down the belt — get each into the right bin, fast.', round:sortRound } },
  castle:  { big:{ icon:'🏰', name:'Castle Turn',   blurb:'3D: spot the same castle keep turned, not mirrored.', round:castleRound } },
  power:   { big:{ icon:'💡', name:'Switchboard',   blurb:'Series and parallel switches: flip one to light the lamp.', round:switchRound } },
  palace:  { big:{ icon:'🏛️', name:'Memory Palace', blurb:'Remember where everything sits in the room.', round:palaceRound } },
});
