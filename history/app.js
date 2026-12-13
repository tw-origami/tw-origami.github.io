// History Heroes — 3 games reading from window.HIST (library.js).
(function(){
  const H = window.HIST;
  const $ = id => document.getElementById(id);
  const el = (t,c,h)=>{ const e=document.createElement(t); if(c)e.className=c; if(h!=null)e.innerHTML=h; return e; };
  const pick = a => a[Math.floor(Math.random()*a.length)];
  const shuffle = a => { const b=a.slice(); for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];} return b; };
  const sample = (a,n) => shuffle(a).slice(0,n);
  const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const portrait = f => f.img ? '<img src="img/'+f.img+'" alt="'+esc(f.name)+'">' : '<div style="width:84px;height:84px;border-radius:12px;background:var(--accent-soft);display:flex;align-items:center;justify-content:center;font-size:34px">'+f.emoji+'</div>';

  const menu=$('menu'), stage=$('stage');
  let correct=0, streak=0;
  const tabs=[...document.querySelectorAll('#gametabs button')];
  function setTab(name){ tabs.forEach(t=>t.classList.toggle('on', t.dataset.game===name)); }
  const pronEl = f => f.pron ? '<div class="pron">'+esc(f.pron)+'</div>' : '';

  function bump(ok){ if(ok){ correct++; streak++; } else streak=0;
    $('correctCount').textContent=correct; $('streak').textContent=streak;
    if(ok && streak>0 && streak%5===0) celebrate();
  }
  function celebrate(){ const colors=['#b45309','#f59e0b','#7c3aed','#16a34a','#0ea5e9','#dc2626'], box=$('confetti');
    for(let i=0;i<80;i++){ const c=el('div','conf'); c.style.left=Math.random()*100+'vw'; c.style.background=colors[i%colors.length];
      c.style.animationDuration=(1.6+Math.random()*1.4)+'s'; c.style.animationDelay=(Math.random()*0.4)+'s'; box.appendChild(c); setTimeout(()=>c.remove(),3400); } }

  function showMenu(){ stage.classList.add('hidden'); stage.innerHTML=''; menu.classList.remove('hidden');
    $('scorebar').style.display='none'; $('navMenu').classList.add('on'); setTab(null);
    $('subtitle').textContent='Meet people who changed the world — pick a game!'; $('credit').textContent=''; }
  function openGame(name){ menu.classList.add('hidden'); stage.classList.remove('hidden'); $('scorebar').style.display='flex';
    $('navMenu').classList.remove('on'); setTab(name);
    $('credit').textContent='Portraits from Wikipedia — mostly public-domain historical images.';
    GAMES[name](); }
  function backBtn(){ const b=el('button','btn btn-ghost','← Menu'); b.onclick=showMenu; return b; }
  function mkBtn(label,fn,cls){ const b=el('button','btn '+(cls||'btn-primary'),label); b.onclick=fn; return b; }

  // How long "Next" stays shut after an answer. The point is that the explanation and the
  // extra facts get read instead of being clicked straight past — and a wrong answer is
  // worth sitting with a little longer than a right one.
  const WAIT_RIGHT = 10, WAIT_WRONG = 15;
  function mkWaitBtn(label, fn, seconds){
    const b = el('button','btn btn-wait', label);
    let left = Math.max(0, seconds|0);
    b.disabled = left > 0;
    const paint = () => { b.textContent = left > 0 ? label+' · '+left+'s' : label; };
    paint();
    const tick = setInterval(()=>{
      left--;
      if(left <= 0){
        clearInterval(tick);
        b.disabled = false;
        b.className = 'btn btn-primary';
      }
      paint();
    }, 1000);
    b.onclick = () => { if(b.disabled) return; clearInterval(tick); fn(); };
    return b;
  }

  // ============ 1) WHO DID IT? ============
  function gameMatch(){
    $('subtitle').textContent='Who did this? Tap the right person.';
    // A shuffled queue rather than a random pick, so every figure is the answer once
    // before any of them comes round again. Picking at random meant it took roughly 130
    // rounds to cover all 32 people, and some would barely show up at all.
    let queue = shuffle(H.FIGURES.slice());
    function round(){
      if(!queue.length) queue = shuffle(H.FIGURES.slice());
      const answer = queue.shift();
      const fact = pick(answer.facts);
      const others = sample(H.FIGURES.filter(f=>f.name!==answer.name), 3);
      const options = shuffle([answer, ...others]);
      stage.innerHTML='';
      const card=el('div','card');
      card.appendChild(el('div','promptsub','Which person did this?'));
      card.appendChild(el('div','factbox', esc(fact)));
      const grid=el('div','people');
      const fb=el('div','feedback',''); const ctr=el('div','center');
      options.forEach(f=>{
        const t=el('div','person', portrait(f)+'<div class="nm">'+esc(f.name)+'</div>'+pronEl(f)+'<div class="meta">'+f.flag+' '+esc(f.role)+'</div>');
        t.onclick=()=>{ if(card.dataset.done) return; card.dataset.done='1';
          const ok=f.name===answer.name;
          [...grid.children].forEach(x=>x.setAttribute('disabled',''));
          t.classList.add(ok?'correct':'wrong');
          if(!ok){ [...grid.children].forEach((x,i)=>{ if(options[i].name===answer.name) x.classList.add('correct'); }); }
          bump(ok);
          fb.textContent = ok?'🎉 Correct!':'That was '+answer.name+'.'; fb.className='feedback '+(ok?'good':'bad');
          // reveal a short bio of the answer
          // Everything known about this person, not just the one fact that was asked —
          // the reveal is the part that actually teaches, so it carries the whole set.
          const moreFacts = answer.facts.map(x =>
            '<li'+(x===fact?' class="asked"':'')+'>'+esc(x)+'</li>').join('');
          const bioCard=el('div','revealbio');
          bioCard.innerHTML = portrait(answer).replace('width:84px;height:84px','width:70px;height:70px')+
            '<div class="rb-text"><div class="rb-nm">'+esc(answer.name)+'</div>'+pronEl(answer)+
            '<div class="rb-meta">'+answer.flag+' '+esc(answer.country)+' · '+esc(answer.eraLabel)+' · '+esc(answer.role)+'</div>'+
            '<div class="rb-bio">'+esc(answer.bio)+'</div>'+
            '<ul class="rb-more">'+moreFacts+'</ul></div>';
          card.insertBefore(bioCard, fb);
          ctr.innerHTML=''; ctr.appendChild(mkWaitBtn('Next ▶', round, ok?WAIT_RIGHT:WAIT_WRONG)); ctr.appendChild(backBtn());
        };
        grid.appendChild(t);
      });
      card.appendChild(grid);
      ctr.appendChild(backBtn());
      card.appendChild(fb); card.appendChild(ctr);
      stage.appendChild(card);
    }
    round();
  }

  // ============ 2) QUOTE FLIP ============
  const STATUS = {
    paraphrase:{t:'📝 A popular paraphrase or translation', c:'st-para'},
    attributed:{t:'≈ Commonly linked to this person', c:'st-attr'},
    misattributed:{t:'⚠️ Often credited to them — but likely not their exact words', c:'st-mis'} };
  function gameQuote(){
    $('subtitle').textContent='Read the quote — can you guess who? Flip to find out.';
    const quoted = H.FIGURES.filter(f=>f.quote).concat(H.QUOTES||[]);
    let queue = shuffle(quoted.slice());
    function next(){
      if(!queue.length) queue=shuffle(quoted.slice());
      const f=queue.shift();
      stage.innerHTML='';
      const card=el('div','card');
      // quote stays pinned above the flip box, visible on both sides
      card.appendChild(el('div','quotebar','“'+esc(f.quote)+'”'));
      const flip=el('div','flip');
      flip.innerHTML =
        '<div class="flip-inner">'+
          '<div class="face front"><div class="qmark">❓</div><div class="hint">Who said it? Tap to flip 🔄</div></div>'+
          '<div class="face back">'+portrait(f).replace('width:84px;height:84px','width:96px;height:96px')+
            '<div class="nm">'+esc(f.name)+'</div>'+pronEl(f)+
            '<div class="meta">'+f.flag+' '+esc(f.country)+' · '+esc(f.eraLabel)+' · '+esc(f.role)+'</div>'+
            '<div class="bio">'+esc(f.bio)+'</div>'+
            (f.status && STATUS[f.status] ? '<div class="qstatus '+STATUS[f.status].c+'">'+esc(STATUS[f.status].t)+'</div>' : '')+
            (f.quoteCtx ? '<div class="qctx"><div class="qctx-h">📖 The story behind the quote</div><div class="qctx-t">'+esc(f.quoteCtx)+'</div></div>' : '')+
          '</div>'+
        '</div>';
      flip.onclick=()=> flip.classList.toggle('flipped');
      card.appendChild(flip);
      const ctr=el('div','center');
      ctr.appendChild(backBtn());                                             // Menu — left
      ctr.appendChild(mkBtn('Flip 🔄',()=>flip.classList.toggle('flipped'))); // Flip — middle, highlighted
      ctr.appendChild(mkBtn('Next quote ▶',next,'btn-ghost'));                // Next — right
      card.appendChild(ctr);
      stage.appendChild(card);
    }
    next();
  }

  // ============ 3) READING DETECTIVE ============
  function gameRead(){
    $('subtitle').textContent='Read the story, then answer like a test detective.';
    const artA = w => /^[aeiou]/i.test(w) ? 'an ' : 'a ';
    // hand-written passages override the auto ones by slug (and can add new figures)
    const AUTH = {}; (window.HIST_AUTHORED||[]).forEach(a=>AUTH[a.slug]=a);
    const libSlugs = new Set(H.PASSAGES.map(p=>p.slug));
    const extras = (window.HIST_AUTHORED||[]).filter(a=>!libSlugs.has(a.slug) && a.title)
      .map(a=>({ slug:a.slug, title:a.title, emoji:a.emoji||'📜', img:a.img||null, region:a.region||'W', text:a.text, facts:a.facts }));
    const allPassages = H.PASSAGES.concat(extras);
    // fact pools for distractors, built from all fact-based passages (auto + authored facts)
    const auto = allPassages.filter(p=>p.facts).map(p=> AUTH[p.slug] ? Object.assign({},p,{facts:AUTH[p.slug].facts}) : p);
    const poolOf = k => [...new Set(auto.map(p=>p.facts[k]).filter(Boolean))];
    const POOL = { country:poolOf('country'), field:poolOf('field'), birthplace:poolOf('birthplace'),
      spouse:poolOf('spouse'), work:poolOf('work'),
      era:['in ancient times, before the year 1','over a thousand years ago','in the Middle Ages',
           'in the 1500s and 1600s','in the 1700s','in the 1800s','in the 1900s','in the 2000s'] };
    const descOf = p => 'The life of '+p.title+(p.facts.field?', '+artA(p.facts.field)+p.facts.field:'')+'.';

    // choose 3 random questions supported by this passage's facts
    function buildQuestions(P){
      const f=P.facts, n=P.title, cand=[];
      const mkQ=(q,ans,pool,explain)=>{ const opts=shuffle([ans,...sample(pool.filter(x=>x!==ans),3)]);
        return { q, choices:opts, answer:opts.indexOf(ans), explain }; };
      // main idea
      const others=sample(auto.filter(p=>p.title!==n),3).map(descOf);
      const md=shuffle([descOf(P),...others]);
      cand.push({ q:'What is this passage mostly about?', choices:md, answer:md.indexOf(descOf(P)), explain:'The whole passage is about '+n+'.' });
      if(f.country)    cand.push(mkQ('What country was '+n+' from?', f.country, POOL.country, 'The passage says '+n+' was from '+f.country+'.'));
      if(f.field)      cand.push(mkQ('What was '+n+' best known as?', f.field, POOL.field, 'The passage calls '+n+' '+artA(f.field)+f.field+'.'));
      if(f.birthplace) cand.push(mkQ('In what city was '+n+' born?', f.birthplace, POOL.birthplace, 'The passage says '+n+' was born in '+f.birthplace+'.'));
      if(f.era)        cand.push(mkQ('About when did '+n+' live?', f.era, POOL.era, 'The passage says '+n+' lived '+f.era+'.'));
      if(f.spouse)     cand.push(mkQ('Who was '+n+' married to?', f.spouse, POOL.spouse, 'The passage says '+n+' was married to '+f.spouse+'.'));
      if(f.work)       cand.push(mkQ('What is '+n+' famous for?', f.work, POOL.work, 'The passage says '+n+' is famous for '+f.work+'.'));
      return sample(cand, Math.min(3, cand.length));
    }

    const isNew = p => !!(p.sections || (AUTH[p.slug] && AUTH[p.slug].sections));   // expanded stories come up first
    const fresh = () => shuffle(allPassages.filter(isNew)).concat(shuffle(allPassages.filter(p=>!isNew(p))));
    let queue = fresh();
    function next(){
      if(!queue.length) queue=fresh();
      const P0=queue.shift(); const a=AUTH[P0.slug];
      const P = a ? Object.assign({}, P0, a) : P0;  // hand-written override (text, sections, questions, facts)
      let qi=0;
      // custom questions: correct answer written first, shuffled here
      const QS = P.questions ? P.questions.map(q => { const c = shuffle(q.choices.slice()); return { q:q.q, choices:c, answer:c.indexOf(q.choices[q.answer||0]), explain:q.explain }; })
                             : buildQuestions(P);
      const storyHTML = (P.img?'<img class="pimg" src="img/'+P.img+'" alt="">':'')+'<h4>'+(P.emoji?P.emoji+' ':'')+esc(P.title)+'</h4>'+
        (P.sections ? P.sections.map(x=>'<h5>'+esc(x.h)+'</h5><p>'+esc(x.p)+'</p>').join('') : '<div class="ptext">'+esc(P.text)+'</div>');
      let reading = !!P.sections;   // long stories: read first, then quiz
      function render(){
        stage.innerHTML='';
        const card=el('div','card');
        if(reading){
          card.appendChild(el('div','passage', storyHTML));
          const c0=el('div','center'); c0.appendChild(mkBtn('Start the quiz ('+QS.length+' questions) ▶',()=>{ reading=false; render(); }));
          c0.appendChild(backBtn()); card.appendChild(c0); stage.appendChild(card); window.scrollTo(0,0); return;
        }
        if(P.sections){ const d=el('details','passage lookback','<summary>📖 Look back at the story</summary>'+storyHTML); card.appendChild(d); }
        else card.appendChild(el('div','passage', storyHTML));
        card.appendChild(el('div','qdots','Question '+(qi+1)+' of '+QS.length));
        const Q=QS[qi];
        card.appendChild(el('div','qtext', esc(Q.q)));
        const box=el('div','choices');
        const fb=el('div','feedback',''); const why=el('div','why',''); const ctr=el('div','center');
        Q.choices.forEach((c,i)=>{ const b=el('button','choice', esc(c));
          b.onclick=()=>{ if(card.dataset.done) return; card.dataset.done='1';
            [...box.children].forEach((x,j)=>{ x.setAttribute('disabled',''); if(j===Q.answer) x.classList.add('correct'); else if(j===i) x.classList.add('wrong'); });
            const ok=i===Q.answer; bump(ok);
            fb.textContent=ok?'✅ Correct!':'❌ Not quite.'; fb.className='feedback '+(ok?'good':'bad');
            why.textContent=Q.explain;
            const more=qi<QS.length-1;
            ctr.appendChild(mkWaitBtn(more?'Next question ▶':'New story ▶',
              ()=>{ if(more){ qi++; render(); } else next(); }, ok?WAIT_RIGHT:WAIT_WRONG));
            ctr.appendChild(backBtn());
          };
          box.appendChild(b);
        });
        card.appendChild(box); card.appendChild(fb); card.appendChild(why);
        ctr.appendChild(backBtn()); card.appendChild(ctr);
        stage.appendChild(card);
        window.scrollTo(0,0);
      }
      render();
    }
    next();
  }

  const GAMES={ match:gameMatch, quote:gameQuote, read:gameRead };
  document.querySelectorAll('.gamecard').forEach(c=> c.onclick=()=>openGame(c.dataset.game));
  tabs.forEach(t=> t.onclick=()=>openGame(t.dataset.game));
  $('navMenu').onclick=showMenu;
})();
