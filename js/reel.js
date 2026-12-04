/* Studee motion player.
   A reel is {rem:[3 points], ch:[{n:'chapter', f:[frames]}]}.
   frame: [text, visual, opts]   text appears ON the video, visual shows exactly what the text says.
          {q, o:[...], a, why, v}  pause-and-predict
          {do, w:{widget}, test(st,base), ok}  your turn (interactive widget with controls)
   visual: ['kind', params] for SR.V scenes, ['w', {type,...}] for an SR.W widget, null = keep the previous one. */
{
const SR=window.SR;const esc=SR.esc;
const q=(s,r)=>(r||document).querySelector(s),qa=(s,r)=>[...(r||document).querySelectorAll(s)];
const I={play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',pause:'<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/>',prev:'<path d="M18 6L9 12l9 6zM6 6v12" />',next:'<path d="M6 6l9 6-9 6zM18 6v12"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',hand:'<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V3.5a1.5 1.5 0 0 1 3 0V10M13 10V5a1.5 1.5 0 0 1 3 0v6M16 11V8a1.5 1.5 0 0 1 3 0v6a8 8 0 0 1-8 8c-3 0-5-2-7-5l-2-3a1.5 1.5 0 0 1 2.5-1.5L7 15"/>',
  redo:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>'};
const ico=(n,s)=>`<svg viewBox="0 0 24 24" width="${s||20}" height="${s||20}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const plain=s=>String(s||'').replace(/\*\*/g,'');
const nWords=s=>plain(s).split(/\s+/).filter(Boolean).length;
function kinetic(s){const parts=String(s).split(/(\*\*[^*]+\*\*)/);let i=0,out='';
  parts.forEach(p=>{if(!p)return;const hl=p.startsWith('**');const txt=hl?p.slice(2,-2):p;
    txt.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){out+=' ';return}out+=`<span class="kw${hl?' hl':''}" style="--d:${i++*60}ms">${esc(w)}</span>`})});return out}
SR.kinetic=kinetic;
const frameDur=s=>s.k==='f'?Math.min(10,Math.max(3.2,2.3+nWords(s.t)*.3))+(s.o&&s.o.hold||0):0;

function buildSteps(reel){const steps=[];reel.ch.forEach((c,ci)=>c.f.forEach((f,fi)=>{let s;
  if(Array.isArray(f))s={k:'f',t:f[0],v:f[1],o:f[2]||{}};else if(f.q)s=Object.assign({k:'q'},f);else if(f.do)s=Object.assign({k:'do'},f);else return;
  s.ch=ci;s.first=fi===0;steps.push(s)}));
  let last=null;steps.forEach(s=>{const v=s.k==='do'?['w',s.w]:s.v;if(v)last=v;s.vis=v||last});return steps}
SR.reelSteps=buildSteps;
SR.reelDur=reel=>buildSteps(reel).reduce((a,s)=>a+(s.k==='f'?frameDur(s):s.k==='q'?12:18),0);
SR.reelPoster=reel=>{if(reel.poster)return reel.poster;for(const c of reel.ch)for(const f of c.f){const v=Array.isArray(f)?f[1]:f.v;if(v&&v[0]!=='w'&&v[0]!=='stat')return v}return null};

/* ---------- visual layers (shared by the player and the home preview) ---------- */
const SAMEKEYS=['hl','mode','spin','A','f','lam','duck','lbl','temp','coat','bub','to','count','cap','still'];
const struct=p=>{const o={};Object.keys(p||{}).forEach(k=>{if(!SAMEKEYS.includes(k))o[k]=p[k]});return JSON.stringify(o)};
function Stage(host,col){const L={host,col,cur:null,clock:0,run:true,raf:0,last:0,pt:0};
  function mk(cls){const el=document.createElement('div');el.className='vl '+cls;host.appendChild(el);return el}
  function show(vis,opts){opts=opts||{};const kind=vis[0],p=vis[1]||{};const c=L.cur;
    if(c&&!opts.force&&!opts.ctrls&&!c.ctrls){
      if(kind==='w'&&c.kind==='w'&&c.p.type===p.type&&c.m){const diff={};Object.keys(p).forEach(k=>{if(k!=='type'&&JSON.stringify(p[k])!==JSON.stringify(c.p[k]))diff[k]=p[k]});c.p=Object.assign({},p);if(Object.keys(diff).length){try{c.m.setMany(diff)}catch(e){}}return c}
      if(kind!=='w'&&c.kind===kind&&struct(c.p)===struct(p)){c.p=p;c.h0=L.clock;return c}}
    const el=mk('in');const lay={kind,p:kind==='w'?Object.assign({},p):p,el,t0:L.clock,h0:L.clock,ctrls:!!opts.ctrls};
    if(kind==='w'){const sc=document.createElement('div');sc.className='scene';el.appendChild(sc);try{lay.m=SR.mount(sc,opts.ctrls||null,Object.assign({},p),col)}catch(e){console.error(e)}}
    else{el.innerHTML='<svg class="vs"></svg>';lay.svg=el.firstChild;paint(lay)}
    if(c)drop(c);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.remove('in')));L.cur=lay;return lay}
  function drop(c){c.el.classList.add('out');const m=c.m;setTimeout(()=>{try{m&&m.destroy()}catch(e){}c.el.remove()},450)}
  function paint(lay){const W=lay.el.clientWidth||host.clientWidth||800,H=lay.el.clientHeight||host.clientHeight||500;lay.svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    lay.svg.innerHTML=SR.vis(lay.kind,lay.p,{W,H,t:L.clock,e:L.clock-lay.t0,h:L.clock-lay.h0,col:L.col})}
  function loop(ts){L.raf=requestAnimationFrame(loop);const dt=Math.min(.1,(ts-(L.last||ts))/1000);L.last=ts;if(L.run)L.clock+=dt;
    if(L.cur&&L.cur.svg&&L.run&&ts-L.pt>30){L.pt=ts;paint(L.cur)}}
  L.raf=requestAnimationFrame(loop);
  L.show=show;L.destroy=()=>{cancelAnimationFrame(L.raf);if(L.cur){try{L.cur.m&&L.cur.m.destroy()}catch(e){}}host.innerHTML=''};
  return L}
SR.Stage=Stage;

/* ---------- the full-screen player ---------- */
SR.playReel=function(topic,reel,opts){opts=opts||{};const col=SR.SUBJ[topic.s].c;
  const steps=buildSteps(reel);const chN=reel.ch.length;const prefs=Object.assign({speed:1},opts.prefs||{});let speed=prefs.speed||1;
  const durs=steps.map(s=>s.k==='f'?frameDur(s):s.k==='q'?12:18),tot=durs.reduce((a,b)=>a+b,0);
  const chDur=reel.ch.map((_,ci)=>steps.reduce((a,s,i)=>a+(s.ch===ci?durs[i]:0),0));
  const root=document.createElement('div');root.className='rp';root.style.setProperty('--sc',col);root.setAttribute('role','dialog');root.setAttribute('aria-label',topic.t);
  root.innerHTML=`<div class="rp-bg"></div>
   <header class="rp-top"><div class="rp-ti"><b>${esc(topic.t)}</b><span class="rp-chn"></span></div><button class="rp-ib" data-a="close" aria-label="Close">${ico('close',22)}</button></header>
   <div class="rp-main"><section class="rp-txt" aria-live="polite"></section><section class="rp-visw"><div class="rp-vis"></div><div class="rp-dock ctrls"></div></section></div>
   <footer class="rp-bot"><div class="rp-tl">${reel.ch.map((c,i)=>`<button class="rp-seg" data-ch="${i}" style="flex:${chDur[i].toFixed(1)}" aria-label="Chapter ${i+1}: ${esc(c.n)}"><i></i><span>${esc(c.n)}</span></button>`).join('')}</div>
    <div class="rp-ctl"><button class="rp-ib" data-a="prev" aria-label="Previous">${ico('prev')}</button><button class="rp-ib rp-pp" data-a="pp" aria-label="Pause">${ico('pause',24)}</button><button class="rp-ib" data-a="next" aria-label="Next">${ico('next')}</button>
     <span class="rp-time"></span><span class="sp"></span><button class="rp-pill" data-a="explore">${ico('hand',18)}<span>Explore</span></button><button class="rp-pill" data-a="speed" aria-label="Speed">${speed}×</button></div></footer>`;
  document.body.appendChild(root);document.documentElement.classList.add('rp-open');
  const txt=q('.rp-txt',root),dock=q('.rp-dock',root);const stage=Stage(q('.rp-vis',root),col);
  let i=-1,el=0,playing=true,waiting=false,exploring=false,ended=false,taskOff=null,raf=0,last=0,cdT=null,hideT=null;
  const answers={right:0,total:0};

  function setText(html,cls){qa('.rp-tb',txt).forEach(o=>{o.classList.add('out');setTimeout(()=>o.remove(),350)});const b=document.createElement('div');b.className='rp-tb '+(cls||'');b.innerHTML=html;txt.appendChild(b);return b}
  function sizeCls(t){const n=nWords(t);return n<=5?'xl':n<=11?'lg':'md'}
  function go(n){if(taskOff){taskOff();taskOff=null}dock.innerHTML='';root.classList.remove('task','ask','won');waiting=false;
    if(n>=steps.length){end();return}if(n<0)n=0;i=n;el=0;const s=steps[i];
    q('.rp-chn',root).textContent=`Chapter ${s.ch+1} of ${chN}: ${reel.ch[s.ch].n}`;
    if(s.k==='f'){stage.show(s.vis);setText(`${s.first?`<div class="rp-chap">${esc(reel.ch[s.ch].n)}</div>`:''}<h2 class="rp-h ${sizeCls(s.t)}">${kinetic(s.t)}</h2>`)}
    else if(s.k==='q'){waiting=true;root.classList.add('ask');if(s.vis)stage.show(s.vis);const b=setText(`<div class="rp-tag">Pause and predict</div><h2 class="rp-h ${sizeCls(s.q)==='xl'?'lg':'md'}">${kinetic(s.q)}</h2><div class="rp-opts">${s.o.map((o,j)=>`<button data-j="${j}"><span>${String.fromCharCode(65+j)}</span><em></em></button>`).join('')}</div><div class="rp-why"></div>`,'ask');
      qa('.rp-opts em',b).forEach((x,j)=>x.textContent=s.o[j]);
      qa('.rp-opts button',b).forEach(btn=>btn.onclick=()=>{if(b.dataset.done)return;b.dataset.done=1;const j=+btn.dataset.j,ok=j===s.a;answers.total++;if(ok)answers.right++;
        qa('.rp-opts button',b).forEach((x,k)=>{x.disabled=true;x.classList.toggle('ok',k===s.a);x.classList.toggle('no',k===j&&!ok)});
        const w=q('.rp-why',b);w.innerHTML=`<p><b>${ok?'Yes.':'Not quite.'}</b> <span></span></p><button class="rp-go">Continue ${ico('next',16)}</button>`;q('span',w).textContent=s.why||'';q('.rp-go',w).onclick=()=>go(i+1);q('.rp-go',w).focus({preventScroll:true});opts.onAnswer&&opts.onAnswer(ok)})}
    else if(s.k==='do'){waiting=true;root.classList.add('task');const lay=stage.show(['w',s.w],{ctrls:dock});const b=setText(`<div class="rp-tag">Your turn</div><h2 class="rp-h ${sizeCls(s.do)==='xl'?'lg':'md'}">${kinetic(s.do)}</h2><p class="rp-hint">Use the controls under the picture${/tap|drag|click/i.test(s.do)?', or touch the picture itself':''}.</p><div class="rp-why"></div><button class="rp-skip">Skip</button>`,'ask');
      q('.rp-skip',b).onclick=()=>go(i+1);const m=lay&&lay.m;if(m){const base=JSON.parse(JSON.stringify(m.st));const me=s;taskOff=m.listen(st=>{let ok=false;try{ok=me.test(st,base)}catch(e){}if(ok&&steps[i]===me){if(taskOff){taskOff();taskOff=null}
        const w=q('.rp-why',b);w.innerHTML=`<p class="yes"><b>Nailed it.</b> <span></span></p>`;q('span',w).textContent=me.ok||'';const sk=q('.rp-skip',b);if(sk)sk.remove();root.classList.add('won');opts.onTask&&opts.onTask();setTimeout(()=>{if(steps[i]===me)go(i+1)},2300)}})}}
    paintBar();poke()}
  function end(){ended=true;root.classList.add('ended');setPlay(false);opts.onDone&&opts.onDone();const nx=opts.next&&opts.next();
    const b=document.createElement('div');b.className='rp-end';b.innerHTML=`<div class="rp-endc"><h2>Remember these three things</h2><ol>${reel.rem.map(()=>'<li></li>').join('')}</ol>
      ${answers.total?`<p class="rp-score">You predicted ${answers.right} of ${answers.total} correctly.</p>`:''}
      <div class="rp-endb"><button class="rp-btn pri" data-e="practice">Practise it</button><button class="rp-btn" data-e="replay">${ico('redo',18)} Watch again</button>${nx?`<button class="rp-btn ghost" data-e="next">Next: <span class="nxn"></span> <i class="rp-cd">10</i></button>`:''}</div></div>`;
    qa('li',b).forEach((li,k)=>li.innerHTML=esc(reel.rem[k]).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>'));
    root.appendChild(b);if(nx)q('.nxn',b).textContent=nx.t;
    q('[data-e=practice]',b).onclick=()=>{close();opts.onPractice&&opts.onPractice()};q('[data-e=replay]',b).onclick=()=>{clearInterval(cdT);b.remove();ended=false;root.classList.remove('ended');setPlay(true);go(0)};
    if(nx){let n=10;const cd=q('.rp-cd',b);q('[data-e=next]',b).onclick=()=>{close();opts.onNext&&opts.onNext(nx)};cdT=setInterval(()=>{n--;if(cd)cd.textContent=n;if(n<=0){clearInterval(cdT);close();opts.onNext&&opts.onNext(nx)}},1000);
      b.addEventListener('pointerdown',e=>{if(!e.target.closest('[data-e=next]')){clearInterval(cdT);if(cd)cd.remove()}},{once:true})}}
  function paintBar(){const s=steps[i];if(!s)return;let done=0;for(let k=0;k<i;k++)done+=durs[k];done+=Math.min(durs[i],el);
    qa('.rp-seg',root).forEach((seg,ci)=>{const st=steps.reduce((a,x,k)=>a+(x.ch<ci?durs[k]:0),0);const f=Math.max(0,Math.min(1,(done-st)/(chDur[ci]||1)));q('i',seg).style.transform=`scaleX(${f})`;seg.classList.toggle('on',ci===s.ch)});
    const m=x=>`${Math.floor(x/60)}:${String(Math.floor(x%60)).padStart(2,'0')}`;q('.rp-time',root).textContent=`${m(done)} / ${m(tot)}`}
  function setPlay(v){playing=v;root.classList.toggle('paused',!v);const b=q('[data-a=pp]',root);b.innerHTML=ico(v?'pause':'play',24);b.setAttribute('aria-label',v?'Pause':'Play')}
  function tick(ts){raf=requestAnimationFrame(tick);const dt=Math.min(.1,(ts-(last||ts))/1000);last=ts;stage.run=(playing||waiting||exploring)&&!ended;
    if(playing&&!waiting&&!exploring&&!ended&&steps[i]){el+=dt*speed;if(el>=durs[i])go(i+1);else paintBar()}}
  function explore(on){exploring=on;root.classList.toggle('exploring',on);q('[data-a=explore]',root).classList.toggle('on',on);
    if(on){if(taskOff){taskOff();taskOff=null}const w=(steps.find(s=>s.vis&&s.vis[0]==='w')||{}).vis||['w',topic.beats[0][2]];dock.innerHTML='';stage.show(w,{ctrls:dock,force:true});
      setText(`<div class="rp-tag">Explore</div><h2 class="rp-h md">Play with it. Drag, tap and slide anything you see.</h2><p class="rp-hint">Press Explore again to carry on watching.</p>`,'ask')}
    else{dock.innerHTML='';const s=steps[i];stage.show(s.k==='do'?['w',s.w]:s.vis,{force:true});go(i)}}
  function close(){if(root.classList.contains('closing'))return;cancelAnimationFrame(raf);clearInterval(cdT);clearTimeout(hideT);if(taskOff)taskOff();stage.destroy();document.removeEventListener('keydown',key);root.classList.add('closing');document.documentElement.classList.remove('rp-open');
    setTimeout(()=>root.remove(),300);if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});opts.onClose&&opts.onClose()}
  function poke(){root.classList.remove('idle');clearTimeout(hideT);hideT=setTimeout(()=>{if(playing&&!waiting&&!exploring&&!ended)root.classList.add('idle')},2600)}
  function key(e){if(e.target.closest&&e.target.closest('input,textarea,select'))return;const k=e.key;
    if(k==='Escape'){e.preventDefault();if(exploring)explore(false);else close();return}
    if(ended)return;if(k===' '||k==='k'){e.preventDefault();setPlay(!playing)}else if(k==='ArrowRight'){e.preventDefault();go(i+1)}else if(k==='ArrowLeft'){e.preventDefault();go(i-1)}poke()}
  root.addEventListener('click',e=>{const a=e.target.closest('[data-a]');poke();
    if(!a){if(!waiting&&!exploring&&!ended&&e.target.closest('.rp-main')&&!e.target.closest('.rp-dock,button,input'))setPlay(!playing);return}
    const k=a.dataset.a;
    if(k==='close')close();else if(k==='pp')setPlay(!playing);else if(k==='next')go(i+1);else if(k==='prev')go(el<1.5?i-1:i);else if(k==='explore')explore(!exploring);
    else if(k==='speed'){const L=[.75,1,1.25,1.5];speed=L[(L.indexOf(speed)+1)%L.length];a.textContent=speed+'×';prefs.speed=speed;opts.onPrefs&&opts.onPrefs(prefs)}});
  qa('.rp-seg',root).forEach(b=>b.onclick=e=>{e.stopPropagation();const ci=+b.dataset.ch;if(exploring)explore(false);go(steps.findIndex(s=>s.ch===ci))});
  root.addEventListener('pointermove',poke);document.addEventListener('keydown',key);
  if(matchMedia('(max-width:760px)').matches&&root.requestFullscreen){root.requestFullscreen().catch(()=>{})}
  setPlay(true);go(opts.start||0);raf=requestAnimationFrame(tick);q('[data-a=pp]',root).focus({preventScroll:true});
  return{close}};

/* ---------- silent looping preview (home hero) ---------- */
SR.previewReel=function(host,topic,reel){const col=SR.SUBJ[topic.s].c;const fr=buildSteps(reel).filter(s=>s.k==='f'&&s.vis&&s.vis[0]!=='w').slice(0,6);
  host.innerHTML='<div class="pv-vis"></div><div class="pv-txt"></div>';const stage=Stage(host.firstChild,col);const tx=host.lastChild;let j=0,tm;
  if(!fr.length)return{destroy:()=>stage.destroy()};
  const step=()=>{const s=fr[j%fr.length];stage.show(s.vis,{force:true});tx.innerHTML=`<p class="pv-h">${kinetic(s.t)}</p>`;j++;tm=setTimeout(step,Math.max(3600,frameDur(s)*900))};step();
  return{destroy(){clearTimeout(tm);stage.destroy()}}};
/* ---------- script helpers used by reels-*.js ---------- */
SR.REELS=SR.REELS||{};
SR.R={reel:(id,rem,...ch)=>{SR.REELS[id]={rem,ch}},ch:(n,...f)=>({n,f}),w:(type,p)=>['w',Object.assign({type},p||{})],
  q:(q,o,a,why,v)=>({q,o,a,why,v}),D:(d,w,test,ok)=>({do:d,w,test,ok}),
  Dp:(d,w,ok)=>({do:d,w,test:(s,b)=>(s._pressed||0)>(b._pressed||0),ok}),Dt:(d,w,part,ok)=>({do:d,w,test:s=>s.tap===part,ok})};
}
