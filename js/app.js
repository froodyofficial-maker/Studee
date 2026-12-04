/* Studee app */
{
const SR=window.SR;const esc=SR.esc;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const H=html=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};
const pad2=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const today=()=>ymd(new Date());
const parseD=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const daysUntil=s=>Math.round((parseD(s)-parseD(today()))/864e5);
const SUBS=['math','chem','phys','bio'],SCI=['chem','phys','bio'],ASUBS=['sci','math','chem','phys','bio'];
const SUB=SR.SUBJ;const cv=k=>`var(${(SUB[k]||SUB.math).v})`;
const subsOf=k=>k==='sci'?SCI:[k];
const RM=()=>SR.RM||document.documentElement.dataset.motion==='low';
const ago=ms=>{const s=(Date.now()-ms)/1000;if(s<60)return'just now';if(s<3600)return Math.floor(s/60)+' min ago';if(s<86400)return Math.floor(s/3600)+' h ago';return Math.floor(s/86400)+' days ago'};
const fmtDate=s=>parseD(s).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});
const when=d=>d===0?'today':d===1?'tomorrow':'in '+d+' days';
const bold=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
const plain=s=>String(s||'').replace(/\*\*/g,'');
const ic=(n,s)=>SR.iconSVG(n,s||20);

/* ---------------- state + storage ---------------- */
const SKINMAP={midnight:'night',mint:'paper',nebula:'ink',sunset:'paper'};
const DEF=()=>({v:2,setup:false,nick:'',color:'#2fd3c1',interests:[],self:{math:'ok',chem:'ok',phys:'ok',bio:'ok'},adj:{math:0,chem:0,phys:0,bio:0},acc:{math:[0,0],chem:[0,0],phys:[0,0],bio:[0,0]},
  assess:[],prog:{},results:[],xp:0,stats:{},days:[],bot:{conf:80,cur:null,log:[],sub:'any'},settings:{skin:'night',acc:'',motion:'full',size:'md'},code:'',tiers:{},friends:[],last:null});
let S=DEF();
const St={db:null,user:null,uid:null,ref:null,ok:false,dbOK:false,t:null,busy:false,again:false,pubLast:'',profiles:{},names:{}};
function lsGet(){try{return JSON.parse(localStorage.getItem('studyreel')||'null')}catch(e){return null}}
function lsSet(){try{localStorage.setItem('studyreel',JSON.stringify(S))}catch(e){}}
function merge(d){const b=DEF();const o=Object.assign(b,d||{});['stats','settings','adj','acc','self','bot','tiers','prog'].forEach(k=>o[k]=Object.assign(DEF()[k],(d||{})[k]||{}));
  if(SKINMAP[o.settings.skin])o.settings.skin=SKINMAP[o.settings.skin];return o}
function save(){lsSet();if(!St.dbOK)return;clearTimeout(St.t);St.t=setTimeout(flush,1200)}
async function flush(){if(St.busy){St.again=true;return}St.busy=true;
  try{await St.ref.set(JSON.parse(JSON.stringify(S)))}catch(e){if(e&&e.code==='invalid_argument'){St.dbOK=false;toast('Saving on this device only','Your access level can’t save to the shared store, so progress stays in this browser.')}}
  St.busy=false;if(St.again){St.again=false;flush()}publish()}
async function publish(){if(!St.dbOK||!St.uid)return;const L=SR.levelOf(S.xp);
  const pub={code:S.code,nick:S.nick.slice(0,40),color:S.color,lvl:L.lvl,xp:S.xp,friends:S.friends.slice(0,100),status:S.last||null,badges:Object.values(S.tiers).reduce((a,b)=>a+b,0)};
  const j=JSON.stringify(pub);if(j===St.pubLast)return;St.pubLast=j;try{await St.db.doc('profiles/'+St.uid).set(pub)}catch(e){}}
async function initStore(){
  const get=n=>window.claude&&claude.use?claude.use(n).catch(()=>null):Promise.resolve(null);
  const[user,db]=await Promise.all([get('user'),get('db')]);St.user=user;St.db=db;
  if(user){try{St.uid=await user.id()}catch(e){}}
  let data=null;
  if(db&&St.uid){try{St.ref=db.doc('data/users/'+St.uid+'/state');const snap=await Promise.race([St.ref.get(),new Promise((_,r)=>setTimeout(()=>r('t'),10000))]);St.dbOK=true;if(snap.exists)data=snap.data()}catch(e){St.dbOK=false}}
  if(!data)data=lsGet();S=merge(data);
  if(!S.code)S.code=Math.random().toString(36).slice(2,8).toUpperCase();
  if(!S.nick&&user){try{const me=await user.me();if(me&&me.name)S.nick=me.name.split(' ')[0]}catch(e){}}
  St.ok=true}

/* ---------------- look ---------------- */
const darkQ=matchMedia('(prefers-color-scheme: dark)');
function theme(){const k=S.settings.skin;return k==='auto'?(darkQ.matches?'night':'paper'):(k||'night')}
function applyLook(){const r=document.documentElement,s=S.settings;r.dataset.theme=theme();r.dataset.motion=s.motion;r.dataset.size=s.size;
  ['--acc','--acc-t','--acc-ink','--glow1'].forEach(k=>r.style.removeProperty(k));
  if(s.acc){const c=s.acc,light=theme()==='paper';r.style.setProperty('--acc',c);r.style.setProperty('--acc-t',light?`color-mix(in srgb,${c} 72%,black)`:c);r.style.setProperty('--acc-ink',hexLum(c)>.55?'#0a0b0f':'#fff');r.style.setProperty('--glow1',`color-mix(in srgb,${c} 20%,transparent)`)}
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=theme()==='paper'?'#f5f4ef':'#0a0b0f'}
darkQ.addEventListener&&darkQ.addEventListener('change',()=>{if(S.settings.skin==='auto')applyLook()});
function hexLum(h){const n=parseInt(h.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255;return .2126*r+.7152*g+.0722*b}

/* ---------------- learning model ---------------- */
const PRI={strong:.82,ok:.66,weak:.45};
function autoWeak(k){if(k==='sci')return Math.round(SCI.reduce((a,x)=>a+autoWeak(x),0)/3);const[c,t]=S.acc[k];const p=PRI[S.self[k]]||.66;return Math.round(100-(p*8+c)/(8+t)*100)}
function weak(k){if(k==='sci')return Math.round(SCI.reduce((a,x)=>a+weak(x),0)/3);return SR.clamp(autoWeak(k)+(S.adj[k]||0),0,100)}
function weakest(){return SUBS.slice().sort((a,b)=>weak(b)-weak(a))[0]}
function upcoming(){return S.assess.filter(a=>daysUntil(a.date)>=0).sort((a,b)=>a.date<b.date?-1:1)}
function poolOf(a){return a.topics&&a.topics.length?a.topics.map(id=>SR.T_BY[id]).filter(Boolean):SR.TOPICS.filter(t=>subsOf(a.sub).includes(t.s))}
function focus(){const a=upcoming()[0];const order=t=>{const p=S.prog[t.id]||{};const q=p.q||[0,0];return(p.done?100:0)+(q[1]?q[0]/q[1]*40:20)-weak(t.s)/5};
  let list;if(a){const pool=poolOf(a);list=pool.slice().sort((x,y)=>order(x)-order(y));if(a.type!=='TEA'){const rest=SR.TOPICS.filter(t=>!pool.includes(t)).sort((x,y)=>order(x)-order(y));list=list.concat(rest)}}
  else list=SR.TOPICS.slice().sort((x,y)=>order(x)-order(y));return{a,list}}
function touch(){const d=today();if(!S.days.includes(d)){S.days.push(d);S.days=S.days.slice(-120)}
  let n=0,cur=new Date();while(S.days.includes(ymd(cur))){n++;cur.setDate(cur.getDate()-1)}S.stats.streak=n;S.stats.bestStreak=Math.max(S.stats.bestStreak||0,n);
  if(new Date().getHours()>=22&&S.stats.nightDay!==d){S.stats.night=(S.stats.night||0)+1;S.stats.nightDay=d}}
function gain(xp){const before=SR.levelOf(S.xp).lvl;S.xp+=xp;touch();const L=SR.levelOf(S.xp);if(L.lvl>before){toast(`Level ${L.lvl}`,'You levelled up. Keep going.',levelArt(L.lvl));confetti()}checkBadges();save();updNav()}
function checkBadges(){for(let k=0;k<3;k++){let any=false;SR.BADGES.forEach(b=>{const t=SR.tierOf(b,S),o=S.tiers[b.id]||0;if(t>o){S.tiers[b.id]=t;any=true;S.xp+=50;toast(`${b.n} ${['','I','II','III'][t]} unlocked`,b.d+'. +50 XP',SR.badgeSVG(b,t,46));if(t===3)confetti()}});if(!any)break}}
function record(sub,ok){const a=S.acc[sub];if(!a)return;a[1]++;if(ok){a[0]++;S.stats.correct=(S.stats.correct||0)+1}}

/* ---------------- UI primitives ---------------- */
function toast(t,d,art){const box=$('.toasts');if(!box)return;const el=H(`<div class="toast" role="status">${art||''}<div><b></b><div class="small mute"></div></div></div>`);el.querySelector('b').textContent=t;el.querySelector('.small').textContent=d||'';box.appendChild(el);setTimeout(()=>{el.style.transition='all .4s var(--ease)';el.style.opacity=0;el.style.transform='translateY(10px)';setTimeout(()=>el.remove(),400)},4200)}
function levelArt(l){return `<svg viewBox="0 0 46 46"><circle cx="23" cy="23" r="21" fill="var(--acc)"/><text x="23" y="29" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="16" fill="var(--acc-ink)">${l}</text></svg>`}
function confetti(){if(RM())return;const c=document.createElement('canvas');c.className='confetti';c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const x=c.getContext('2d');const cols=['#6f8dff','#b58cff','#ffb547','#ff7a9c','#2fd3c1','#8fe36c'];
  const P=[...Array(140)].map(()=>({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+3,c:cols[Math.floor(Math.random()*6)],a:Math.random()*6,s:Math.random()*.3-.15}));let f=0;
  (function tick(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.s;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore()});if(++f<160)requestAnimationFrame(tick);else c.remove()})()}
function modal(html,onMount){const sc=H(`<div class="scrim"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`);const close=()=>{sc.style.transition='opacity .25s';sc.style.opacity=0;setTimeout(()=>sc.remove(),250)};
  sc.addEventListener('click',e=>{if(e.target===sc||e.target.closest('[data-close]'))close()});document.body.appendChild(sc);onMount&&onMount(sc.firstElementChild,close);return close}
function ava(nick,color,size,on){return `<span class="ava" style="--s:${size||40}px;background:${/^#[0-9a-f]{6}$/i.test(color||'')?color:'#2fd3c1'}">${esc((nick||'?').trim().charAt(0).toUpperCase()||'?')}${on?'<i class="on"></i>':''}</span>`}
function hold(btn,ms,fn){let t;const start=e=>{e.preventDefault();btn.classList.add('holding');t=setTimeout(()=>{btn.classList.remove('holding');fn()},ms)},stop=()=>{clearTimeout(t);btn.classList.remove('holding')};
  btn.addEventListener('pointerdown',start);['pointerup','pointerleave','pointercancel'].forEach(e=>btn.addEventListener(e,stop));btn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){fn()}})}
let io=null;function reveal(root){if(!io)io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});$$('.rv',root).forEach((el,i)=>{el.style.setProperty('--i',i%8);io.observe(el)})}
function ring(p,s){const r=s/2-6,c=2*Math.PI*r;return `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}"><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="var(--soft2)" stroke-width="7"/><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="var(--acc)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p)}" transform="rotate(-90 ${s/2} ${s/2})" style="transition:stroke-dashoffset 1.2s var(--ease)"/></svg>`}

/* ---------------- shell ---------------- */
const NI={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',browse:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
  prep:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',papers:'<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  plan:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',bot:'<rect x="5" y="8" width="14" height="11" rx="4"/><path d="M12 8V4"/><circle cx="12" cy="3.5" r="1.2"/><circle cx="9.5" cy="13" r="1.3" fill="currentColor"/><circle cx="14.5" cy="13" r="1.3" fill="currentColor"/>',
  friends:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14.5c2.4 0 4.1 1.6 4.6 4"/>',
  play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1.5 1 2 2 2 3 1-2 1-4 1-6z"/>',
  print:'<path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
  check:'<path d="M5 12l5 5 9-10"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',hand:'<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V3.5a1.5 1.5 0 0 1 3 0V10M13 10V5a1.5 1.5 0 0 1 3 0v6M16 11V8a1.5 1.5 0 0 1 3 0v6a8 8 0 0 1-8 8c-3 0-5-2-7-5l-2-3a1.5 1.5 0 0 1 2.5-1.5L7 15"/>',
  q:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'};
const ni=(n,s)=>`<svg viewBox="0 0 24 24" width="${s||20}" height="${s||20}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NI[n]}</svg>`;
const LOGO=s=>`<svg viewBox="0 0 32 32" width="${s}" height="${s}" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="9" fill="var(--acc)"/><path d="M12.5 10.5v11l9-5.5z" fill="var(--acc-ink)"/></svg>`;
const NAV=[['home','Home'],['browse','Browse'],['prep','Last-minute prep'],['papers','Papers'],['plan','Plan'],['bot','Dum-Dum'],['friends','Friends']];
const TABS=[['home','Home'],['browse','Browse'],['prep','Prep'],['papers','Papers'],['plan','Plan']];
function shell(){document.body.innerHTML=`<header class="nav"><div class="nav-in"><a class="brand" href="#home" aria-label="Studee home">${LOGO(30)}Studee</a>
   <nav class="links" aria-label="Main">${NAV.map(([k,n])=>`<a href="#${k}" data-k="${k}">${n}</a>`).join('')}</nav>
   <div class="nav-r"><a class="icon-btn mob" href="#bot" data-k="bot" aria-label="Dum-Dum">${ni('bot')}</a><a class="icon-btn mob" href="#friends" data-k="friends" aria-label="Friends">${ni('friends')}</a><a class="xp" href="#me" id="xp"></a><a href="#me" id="me" aria-label="Your profile"></a></div></div></header>
  <main id="main"></main><nav class="tabbar" aria-label="Sections">${TABS.map(([k,n])=>`<a href="#${k}" data-k="${k}">${ni(k,22)}${n}</a>`).join('')}</nav><div class="toasts" aria-live="polite"></div>`;updNav()}
function updNav(){const m=$('#me'),x=$('#xp');if(m)m.innerHTML=ava(S.nick,S.color,40);if(x){const L=SR.levelOf(S.xp);x.innerHTML=`${ni('flame',18)}<b>${S.stats.streak||0}</b><span>day streak, level ${L.lvl}</span>`}}
function markNav(k){$$('[data-k]').forEach(a=>{if(a.closest('.nav,.tabbar'))a.classList.toggle('on',a.dataset.k===k)})}

/* ---------------- router ---------------- */
let cleanup=[];const addClean=f=>cleanup.push(f);
function route(){let h=(location.hash||'#home').slice(1);if(h==='learn')h='browse';cleanup.forEach(f=>{try{f()}catch(e){}});cleanup=[];
  const main=$('#main');if(!main)return;main.innerHTML='';const v=document.createElement('div');v.className='view';main.appendChild(v);
  const k=h.startsWith('t-')?'browse':(h==='paper'||h==='exam')?'papers':h;markNav(k);
  try{if(h.startsWith('t-')&&SR.T_BY[h.slice(2)])vTopic(v,SR.T_BY[h.slice(2)]);else(VIEWS[h]||VIEWS.home)(v)}catch(e){console.error(e);v.innerHTML='<div class="empty">Something went wrong drawing this page.</div>'}
  window.scrollTo({top:0,behavior:'instant'in window?'instant':'auto'});reveal(v)}
addEventListener('hashchange',route);

/* ---------------- reels ---------------- */
const VIEWS={};
let AUTOPLAY=null,PRACTICE=false;
const reelOf=t=>SR.REELS&&SR.REELS[t.id];
const mins=sec=>{const m=Math.max(1,Math.round(sec/60));return m+' min'};
function reelStats(t){const r=reelOf(t);if(!r)return{q:0,d:0,ch:0,sec:0};const st=SR.reelSteps(r);return{q:st.filter(s=>s.k==='q').length,d:st.filter(s=>s.k==='do').length,ch:r.ch.length,sec:SR.reelDur(r)}}
const ART={};
function posterArt(t){if(ART[t.id])return ART[t.id];const r=reelOf(t);const v=r&&SR.reelPoster(r);
  return ART[t.id]=v?SR.visStatic(v[0],v[1],480,300,SUB[t.s].c):`<div class="gl">${esc(t.t)}</div>`}
function poster(t){const p=S.prog[t.id]||{},st=reelStats(t);return `<a class="poster rv" href="#t-${t.id}" data-play="${t.id}" style="--sc:${SUB[t.s].c}"><div class="poster-art">${posterArt(t)}${p.done?`<span class="done">${ni('check',13)}Watched</span>`:''}<span class="play">${ni('play',18)}</span></div>
  <div><h3>${esc(t.t)}</h3><div class="pm"><span class="s">${SUB[t.s].n}</span><span>${mins(st.sec)}</span><span>${st.d} hands-on</span></div></div></a>`}
function wirePosters(root){$$('[data-play]',root).forEach(a=>a.addEventListener('click',e=>{if(e.target.closest('.play')){e.preventDefault();const t=SR.T_BY[a.dataset.play];if(t){AUTOPLAY=t.id;if(location.hash==='#t-'+t.id)route();else location.hash='t-'+t.id}}}))}
function chapterStart(t,ch){const r=reelOf(t);let n=0;for(let i=0;i<ch;i++)n+=r.ch[i].f.length;return n}
function play(t,start){const r=reelOf(t);if(!r)return;S.last={t:t.t,s:t.s,at:Date.now()};touch();save();publish();
  SR.playReel(t,r,{start:start||0,prefs:S.settings.reel||{},onPrefs:p=>{S.settings.reel=p;save()},
    onAnswer:ok=>{record(t.s,ok);if(ok)gain(5);else save()},onTask:()=>gain(5),
    onDone:()=>{const p=S.prog[t.id]=S.prog[t.id]||{};const first=!p.done;p.done=true;p.watched=(p.watched||0)+1;p.at=Date.now();if(first){S.stats.lessons=(S.stats.lessons||0)+1;gain(40);confetti()}else gain(10)},
    next:()=>focus().list.find(x=>x.id!==t.id&&!(S.prog[x.id]||{}).done&&reelOf(x))||null,
    onNext:nx=>{AUTOPLAY=nx.id;location.hash='t-'+nx.id},
    onPractice:()=>{PRACTICE=true;if(location.hash==='#t-'+t.id)route();else location.hash='t-'+t.id},
    onClose:()=>{setTimeout(()=>{if(location.hash==='#t-'+t.id&&!PRACTICE&&!AUTOPLAY)route()},30)}})}
function preview(host,t){const r=reelOf(t);if(!r)return;const pv=SR.previewReel(host,t,r);addClean(()=>pv.destroy())}
function aLabel(a){return `${SUB[a.sub].n} ${a.type}`}

/* ----- home ----- */
VIEWS.home=v=>{const{a,list}=focus();const queue=list.filter(t=>!(S.prog[t.id]||{}).done&&reelOf(t));const first=queue[0]||list[0];const st=reelStats(first);
  const dU=a?daysUntil(a.date):0,wk=weakest();
  const lead=a?`Your ${aLabel(a)} is ${when(dU)}`:`${SUB[first.s].n} is ${weak(first.s)>=55?'your weakest subject':'next in line'}`;
  const r=reelOf(first);const blurb=r?plain(r.rem[0]):first.u;
  const prepSub=a&&a.sub!=='math'?a.sub:null;
  v.innerHTML=`<section class="hero rv" style="--sc:${SUB[first.s].c}"><div class="hero-vis" id="hv"></div>
    <div class="hero-txt"><span class="lead">${ni('clock',16)}${esc(lead)}</span><h1>${esc(first.t)}</h1><p>${esc(blurb)}</p>
     <div class="facts"><span class="fact">${SUB[first.s].n}</span><span class="fact">${mins(st.sec)}</span><span class="fact">${st.ch} chapters</span><span class="fact">${st.q} predictions</span><span class="fact">${st.d} hands-on</span></div>
     <div class="row" style="margin-top:6px"><button class="btn pri lg" id="pn">${ni('play',18)}Play</button><a class="btn lg" href="#t-${first.id}">Details</a></div></div></section>
   ${a?`<a class="strip rv" href="#plan" style="--c:${cv(a.sub)}"><span class="big">${dU}</span><div class="sp"><b>${dU===1?'day':'days'} until your ${esc(aLabel(a))}${a.title?': '+esc(a.title):''}</b><div class="small mute">${fmtDate(a.date)}. ${a.type==='TEA'?`Only ${SUB[a.sub].n} is queued until then.`:'Its topics are queued first, then your weakest areas.'}</div></div><span class="go">Plan</span></a>`
     :`<a class="strip rv" href="#plan"><span class="big">+</span><div class="sp"><b>Add your next FA, SA or TEA</b><div class="small mute">Studee lines up what to watch first. Pick “Science” for a combined chemistry, physics and biology paper.</div></div><span class="go">Plan</span></a>`}
   ${prepSub&&dU<=14?`<a class="strip rv" href="#prep" style="--c:${cv(prepSub)}" id="prepS"><span class="big">${ni('prep',34)}</span><div class="sp"><b>Last-minute prep for your ${esc(aLabel(a))}</b><div class="small mute">Short notes for ${prepSub==='sci'?'every chemistry, physics and biology topic':'every '+SUB[prepSub].n+' topic'}: key points, formulas and common mistakes.</div></div><span class="go">Open notes</span></a>`:''}
   <div class="sec"><div class="sec-h"><h2>${a?'Up next for your '+esc(aLabel(a)):'Up next for you'}</h2><a href="#browse">Browse all ${SR.TOPICS.length}</a></div><div class="shelf">${queue.slice(1,13).map(poster).join('')}</div></div>
   <div class="sec"><div class="sec-h"><h2>Practise</h2></div><div class="tiles">
     <a class="tile rv" href="#bot" style="--c:var(--bio)"><span class="ti">${ni('bot',24)}</span><b>Teach Dum-Dum</b><span>Dum-Dum has a wrong idea. Explain the right one and watch its confusion drop.</span></a>
     <button class="tile rv" id="qp" style="--c:var(--math)"><span class="ti">${ni('clock',24)}</span><b>10-minute paper</b><span>Six quick questions picked from what you need most.</span></button>
     <a class="tile rv" href="#papers" style="--c:var(--phys)"><span class="ti">${ni('papers',24)}</span><b>Exam practice</b><span>FA, SA and TEA style written answers, marked point by point.</span></a>
     <a class="tile rv" href="#prep" style="--c:var(--sci)"><span class="ti">${ni('prep',24)}</span><b>Last-minute prep</b><span>The whole science syllabus as short notes, on one page.</span></a></div></div>
   <div class="sec"><div class="sec-h"><h2>Your weakest subject: <span style="color:${cv(wk)}">${SUB[wk].n}</span></h2><a href="#me">Adjust</a></div><div class="shelf">${SR.TOPICS.filter(t=>t.s===wk&&reelOf(t)).sort((x,y)=>((S.prog[x.id]||{}).done?1:0)-((S.prog[y.id]||{}).done?1:0)).slice(0,12).map(poster).join('')}</div></div>
   <div class="sec" id="frSec"></div>`;
  preview($('#hv',v),first);
  $('#pn',v).onclick=()=>{AUTOPLAY=first.id;location.hash='t-'+first.id};
  $('#qp',v).onclick=()=>startPaper(list.slice(0,6).map(t=>t.id));
  if($('#prepS',v))$('#prepS',v).onclick=()=>{S._prep=prepSub==='sci'?'all':prepSub};
  wirePosters(v);friendStrip($('#frSec',v))};

/* ----- browse ----- */
VIEWS.browse=v=>{const cur=S._sub||'all';
  v.innerHTML=`<div class="page-h"><div class="sp"><h1>Browse</h1><p>${SR.TOPICS.length} interactive reels for MYP 4, Term 1. Each one shows the idea as it explains it, stops to let you predict, then hands you the controls.</p></div></div>
   <div class="filters" role="tablist">${[['all','All subjects'],...SUBS.map(k=>[k,SUB[k].n])].map(([k,n])=>`<button class="chip ${cur===k?'on':''}" data-k="${k}" style="--c:${k==='all'?'var(--pri)':cv(k)}">${k==='all'?'':'<span class="dot"></span>'}${n}</button>`).join('')}</div><div id="units"></div>`;
  const draw=k=>{const ts=SR.TOPICS.filter(t=>k==='all'||t.s===k);const units=[...new Set(ts.map(t=>t.s+'|'+t.u))];
    $('#units',v).innerHTML=units.map(u=>{const[s,n]=u.split('|');const tt=ts.filter(t=>t.s+'|'+t.u===u),done=tt.filter(t=>(S.prog[t.id]||{}).done).length;
      return `<div class="sec"><div class="unit-h" style="--c:${cv(s)}"><h2><em>${SUB[s].n}</em> ${esc(n)}</h2><span class="small mute">${done} of ${tt.length} watched</span></div><div class="shelf">${tt.map(poster).join('')}</div></div>`}).join('');reveal(v);wirePosters(v)};
  $$('.filters .chip',v).forEach(b=>b.onclick=()=>{S._sub=b.dataset.k;$$('.filters .chip',v).forEach(x=>x.classList.toggle('on',x===b));draw(b.dataset.k)});draw(cur)};
VIEWS.learn=VIEWS.browse;

/* ----- topic ----- */
function vTopic(v,t){const r=reelOf(t),p=S.prog[t.id]||{},st=reelStats(t),N=SR.PREP&&SR.PREP[t.id];
  v.innerHTML=`<div class="crumb"><a href="#browse">Browse</a> / <span style="color:${cv(t.s)}">${SUB[t.s].n}</span> / ${esc(t.u)}</div>
   <section class="t-head"><div class="t-vis rv" id="tv" style="--sc:${SUB[t.s].c}"><div id="tvp" style="position:absolute;inset:0"></div><button class="bigplay" id="tpp" aria-label="Play ${esc(t.t)}">${ni('play',30)}</button></div>
    <div class="t-info rv"><h1>${esc(t.t)}</h1>${r?`<p class="mute">${bold(r.rem[0])}</p>`:''}
     <div class="row"><span class="tag" style="--c:${cv(t.s)}">${SUB[t.s].n}</span><span class="tag">${mins(st.sec)}</span><span class="tag">${st.q} predictions</span><span class="tag">${st.d} hands-on</span>${p.done?`<span class="tag" style="--c:var(--good)">Watched</span>`:''}</div>
     <div class="row"><button class="btn pri lg" id="tpp2">${ni('play',18)}${p.done?'Watch again':'Play'}</button><a class="btn lg" href="#practice" id="tpr">Practise</a></div>
     ${r?`<ol class="chapters">${r.ch.map((c,i)=>`<li><button data-ch="${i}"><span>${i+1}</span>${esc(c.n)}<em>${c.f.length} scenes</em></button></li>`).join('')}</ol>`:''}</div></section>
   ${r?`<section class="sec"><div class="sec-h"><h2>Remember these three things</h2></div><div class="grid g3">${r.rem.map((x,i)=>`<div class="card pad rv" style="border-top:3px solid ${cv(t.s)}"><b style="font:800 28px Archivo;color:${cv(t.s)}">${i+1}</b><p style="margin-top:6px">${bold(x)}</p></div>`).join('')}</div></section>`:''}
   <section class="sec" id="practice"><div class="sec-h"><h2>Practise</h2><span class="small mute">Two minutes locks it into memory.</span></div><div id="after"></div></section>
   ${N?`<section class="sec"><div class="sec-h"><h2>Short notes</h2><a href="#prep" id="toPrep">All science notes</a></div>${noteCard(t,N)}</section>`:''}
   <section class="sec"><details class="more"><summary>Extra details for top marks</summary><div class="body"><ul>${t.more.map(x=>`<li>${x}</li>`).join('')}</ul></div></details></section>`;
  preview($('#tvp',v),t);
  const go=()=>play(t);$('#tpp',v).onclick=e=>{e.stopPropagation();go()};$('#tv',v).onclick=go;$('#tpp2',v).onclick=go;$('#tpr',v).onclick=e=>{e.preventDefault();$('#practice',v).scrollIntoView({behavior:RM()?'auto':'smooth'})};
  if($('#toPrep',v))$('#toPrep',v).onclick=()=>{S._prep=t.s};
  $$('[data-ch]',v).forEach(b=>b.onclick=()=>play(t,chapterStart(t,+b.dataset.ch)));
  afterLesson($('#after',v),t);
  if(AUTOPLAY===t.id){AUTOPLAY=null;setTimeout(()=>play(t),60)}
  else if(PRACTICE){PRACTICE=false;setTimeout(()=>$('#practice',v).scrollIntoView({behavior:RM()?'auto':'smooth'}),120)}}

function afterLesson(box,t){const ex=SR.EXAM.filter(x=>x.t===t.id);box.innerHTML=`<div class="split"><div class="col"><h3>Flashcards</h3><div id="fc"></div></div><div class="col"><h3>Quick check</h3><div class="card pad" id="qc"></div></div></div>
   ${ex.length?`<div class="card pad col" style="margin-top:20px"><span class="tag" style="align-self:flex-start;--c:${cv(t.s)}">FA and SA style</span><h2>${ex.length} written exam question${ex.length>1?'s':''} on this topic</h2><p class="mute">Write full answers like in the real paper. They’re marked point by point against a mark scheme.</p><div><button class="btn pri" id="exq">Try them</button></div></div>`:''}`;
  if(ex.length)$('#exq',box).onclick=()=>startExam(ex.map(x=>x.id),t.t);
  flash($('#fc',box),t.cards.map(c=>({c,s:t.s})),()=>{});quiz($('#qc',box),t)}
function flash(box,cards,done){let i=0;const draw=()=>{if(i>=cards.length){box.innerHTML=`<div class="empty">All ${cards.length} cards reviewed. <button class="btn sm" id="again">Shuffle again</button></div>`;$('#again',box).onclick=()=>{i=0;cards.sort(()=>Math.random()-.5);draw()};done&&done();return}
    const[q,a]=cards[i].c;box.innerHTML=`<div class="fc-wrap" style="--c:${cv(cards[i].s)}"><div class="fc" tabindex="0" role="button" aria-label="Flip card"><div class="f"><small>Card ${i+1} of ${cards.length}. Tap to flip.</small><span></span></div><div class="b"><small>Answer</small><span></span></div></div><div class="row" style="margin-top:14px"><button class="btn" id="ag">Again</button><button class="btn pri" id="ok">Got it</button></div></div>`;
    $('.f span',box).textContent=q;$('.b span',box).textContent=a;const fc=$('.fc',box);fc.onclick=()=>fc.classList.toggle('flip');fc.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();fc.classList.toggle('flip')}};
    $('#ok',box).onclick=()=>{S.stats.cards=(S.stats.cards||0)+1;i++;gain(2);draw()};$('#ag',box).onclick=()=>{S.stats.cards=(S.stats.cards||0)+1;cards.push(cards[i]);i++;save();draw()}};draw()}
function quiz(box,t){let i=0,right=0;const qs=t.quiz;const draw=()=>{if(i>=qs.length){const p=S.prog[t.id]=S.prog[t.id]||{};const first=!p.done;p.done=true;p.q=[(p.q||[0,0])[0]+right,(p.q||[0,0])[1]+qs.length];p.at=Date.now();
      if(first)S.stats.lessons=(S.stats.lessons||0)+1;gain(first?40:10);if(first)confetti();
      const nxt=focus().list.find(x=>!(S.prog[x.id]||{}).done);box.innerHTML=`<div class="col"><h2>${right} of ${qs.length} correct</h2><p class="mute">${right===qs.length?'Clean sweep. That topic is in the bag.':'Re-watch a chapter or read the short notes, then try again.'}</p><div class="row">${nxt?`<a class="btn pri" href="#t-${nxt.id}">Next: ${esc(nxt.t)}</a>`:''}<button class="btn" id="rt">Retry</button><a class="btn ghost" href="#bot">Teach Dum-Dum</a></div></div>`;$('#rt',box).onclick=()=>{i=0;right=0;draw()};return}
    const[q,o,a,why]=qs[i];box.innerHTML=`<div class="q"><div class="small mute">Question ${i+1} of ${qs.length}</div><div class="stem"></div><div class="opts">${o.map((x,j)=>`<button class="opt" data-j="${j}"></button>`).join('')}</div><div id="w"></div></div>`;
    $('.stem',box).textContent=q;$$('.opt',box).forEach((b,j)=>b.textContent=o[j]);
    $$('.opt',box).forEach(b=>b.onclick=()=>{if(box.dataset.lock)return;box.dataset.lock=1;const j=+b.dataset.j,ok=j===a;b.classList.add(ok?'ok':'no');if(!ok)$$('.opt',box)[a].classList.add('ok');if(ok)right++;record(t.s,ok);
      const w=$('#w',box);w.innerHTML=`<div class="why"><b>${ok?'Correct.':'Not quite.'}</b> <span></span></div><div class="row" style="margin-top:10px"><button class="btn pri">Continue</button></div>`;$('.why span',w).textContent=why;$('button',w).onclick=()=>{delete box.dataset.lock;i++;draw()};if(ok)gain(10);else save()})};draw()}

/* ----- last-minute prep ----- */
function noteCard(t,N,q){const hl=s=>{let h=bold(s);if(q){const re=new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');h=h.replace(/(<[^>]+>)|([^<]+)/g,(m,tag,txt)=>tag||txt.replace(re,'<mark>$1</mark>'))}return h};
  return `<article class="nt rv" id="n-${t.id}" style="--c:${cv(t.s)}"><div class="nt-h"><h3>${hl(t.t)}</h3><span class="tag" style="--c:${cv(t.s)}">${esc(t.u)}</span><span class="sp"></span><a href="#t-${t.id}">Watch the reel</a></div>
   <ul>${N.k.map(x=>`<li>${hl(x)}</li>`).join('')}</ul>
   ${N.f.length||N.x.length?`<div class="nt-x">${N.f.length?`<div class="fx"><b>Formulas and equations</b>${N.f.map(x=>`<div>${hl(x)}</div>`).join('')}</div>`:''}${N.x.length?`<div class="wo"><b>Watch out</b>${N.x.map(x=>`<div>${hl(x)}</div>`).join('')}</div>`:''}</div>`:''}</article>`}
VIEWS.prep=v=>{const up=upcoming().find(a=>a.sub!=='math'&&daysUntil(a.date)<=21);let f=S._prep||(up?(up.sub==='sci'?'all':up.sub):'all');let qy='';
  v.innerHTML=`<div class="page-h"><div class="sp"><h1>Last-minute prep</h1><p>The whole Term 1 science syllabus on one page. Key points, the formulas you need and the mistakes that lose marks, for every chemistry, physics and biology topic.</p></div><button class="btn" id="pr">${ni('print',18)}Print</button></div>
   ${up?`<div class="alert" style="--c:${cv(up.sub)}"><span class="ic">${ni('clock',26)}</span><div><b>Your ${esc(aLabel(up))} is ${when(daysUntil(up.date))}.</b><div class="small mute">${up.sub==='sci'?'A Science paper covers chemistry, physics and biology together, so all three are below.':'Everything for '+SUB[up.sub].n+' is below.'}${up.topics&&up.topics.length?' Topics on your test are listed first.':''}</div></div></div>`:''}
   <div class="prep-tools"><div class="filters" style="margin:0">${[['all','All science'],...SCI.map(k=>[k,SUB[k].n])].map(([k,n])=>`<button class="chip ${f===k?'on':''}" data-f="${k}" style="--c:${k==='all'?'var(--sci)':cv(k)}">${k==='all'?'':'<span class="dot"></span>'}${n}</button>`).join('')}</div><span class="sp"></span><input type="search" id="q" placeholder="Search notes, e.g. isotope or v = f × λ" aria-label="Search notes"></div>
   <div class="prep"><nav class="prep-nav" id="pn" aria-label="Topics"></nav><div class="notes" id="nl"></div></div>`;
  const draw=()=>{const subs=f==='all'?SCI:[f];const q=qy.trim().toLowerCase();let first=up&&up.topics&&up.topics.length?up.topics:[];
    let nav='',out='';subs.forEach(s=>{let ts=SR.TOPICS.filter(t=>t.s===s&&SR.PREP[t.id]);ts.sort((a,b)=>(first.includes(b.id)?1:0)-(first.includes(a.id)?1:0));
      if(q)ts=ts.filter(t=>{const N=SR.PREP[t.id];return (t.t+' '+t.u+' '+N.k.join(' ')+' '+N.f.join(' ')+' '+N.x.join(' ')).replace(/\*\*/g,'').toLowerCase().includes(q)});
      if(!ts.length)return;nav+=`<b style="--c:${cv(s)}">${SUB[s].n}</b>`+ts.map(t=>`<a href="#n-${t.id}" data-n="${t.id}">${esc(t.t)}</a>`).join('');
      out+=`<div class="subj-h" style="--c:${cv(s)}"><i></i><h2>${SUB[s].n}</h2><span class="small mute">${ts.length} topics</span></div>`+ts.map(t=>noteCard(t,SR.PREP[t.id],q)).join('')});
    $('#pn',v).innerHTML=nav;$('#nl',v).innerHTML=out||`<div class="empty">Nothing matches “${esc(qy)}”. Try a shorter word.</div>`;reveal(v);
    $$('#pn a',v).forEach(a=>a.onclick=e=>{e.preventDefault();const el=$('#n-'+a.dataset.n,v);if(el)el.scrollIntoView({behavior:RM()?'auto':'smooth'})})};
  $$('[data-f]',v).forEach(b=>b.onclick=()=>{f=b.dataset.f;S._prep=f;$$('[data-f]',v).forEach(x=>x.classList.toggle('on',x===b));draw()});
  let qt;$('#q',v).oninput=e=>{clearTimeout(qt);qt=setTimeout(()=>{qy=e.target.value;draw()},150)};
  $('#pr',v).onclick=()=>{$$('.rv',v).forEach(x=>x.classList.add('in'));window.print()};
  S.stats.prep=(S.stats.prep||0)+1;save();draw()};

/* ----- papers ----- */
function paperIds(k){let ts=SR.TOPICS.filter(t=>k==='mix'||subsOf(k).includes(t.s)).sort(()=>Math.random()-.5);
  if(k==='sci'){const by={};ts.forEach(t=>(by[t.s]=by[t.s]||[]).push(t));ts=[0,1].flatMap(i=>SCI.map(s=>by[s][i])).filter(Boolean)}return ts.map(t=>t.id)}
VIEWS.papers=v=>{const{a,list}=focus();const R=S.results.slice(-8).reverse();
  v.innerHTML=`<div class="page-h"><div class="sp"><h1>Papers</h1><p>Ten-minute papers for speed, and written exam practice for marks. Both feed your weak-subject scores.</p></div></div>
   <div class="grid g2"><div class="card pad col rv"><span class="tag" style="align-self:flex-start;--c:${a?cv(a.sub):'var(--acc)'}">Recommended</span><h2>${a?`Prep for your ${esc(aLabel(a))}`:'Your focus mix'}</h2><p class="mute">Six questions in ten minutes, built from the topics you need most${a&&a.type==='TEA'?', only from this subject':''}. Themed on ${(S.interests.length?S.interests:['sw','mario']).slice(0,3).map(k=>SR.POP[k]?SR.POP[k].n:k).join(', ')}.</p><div><button class="btn pri lg" id="go">Start paper</button></div></div>
    <div class="card pad col rv"><h2>Pick a subject</h2><p class="mute">Science mixes chemistry, physics and biology in one paper.</p><div class="row">${ASUBS.map(k=>`<button class="chip" data-s="${k}" style="--c:${cv(k)}"><span class="dot"></span>${SUB[k].n}</button>`).join('')}<button class="chip" data-s="mix">Everything</button></div></div></div>
   <div class="sec"><div class="sec-h"><h2>Written exam practice</h2><span class="sp"></span><button class="btn sm" id="cmdt">Command terms</button></div><p class="mute" style="margin:-6px 0 16px">FA, SA and TEA style questions with criteria A to D and mark schemes.</p>
    <div class="tiles">${[['sci','Science','Chemistry, physics and biology in one paper, like a TEA'],['phys','Physics','Written answers, marked point by point'],['chem','Chemistry','Written answers, marked point by point'],['bio','Biology','Written answers, marked point by point']].map(([k,n,d])=>{const pool=k==='sci'?SR.EXAM:SR.EXAM.filter(x=>x.s===k);return `<button class="tile rv" data-x="${k}" style="--c:${cv(k)}"><span class="ti">${ni('papers',24)}</span><b>${n}</b><span>${d}. ${pool.length} questions.</span></button>`}).join('')}</div>
    <p class="note" style="margin-top:10px">Modelled on your school’s MYP 4 papers. There are no maths exemplars in the shared folder, so maths practice stays in the ten-minute papers.</p></div>
   <div class="sec"><div class="sec-h"><h2>Past papers</h2></div><div class="col" id="hist">${R.length?R.map(r=>`<div class="hist rv"><span class="sc" style="color:${r.score===r.total?'var(--good)':'var(--ink)'}">${r.score}/${r.total}</span><div class="sp row" style="gap:6px">${Object.entries(r.subs).map(([k,[c,t]])=>`<span class="tag" style="--c:${cv(k)}">${SUB[k].n} ${c}/${t}</span>`).join('')}</div><span class="small mute">${ago(r.at)}, ${Math.round(r.time/60)} min</span></div>`).join(''):'<div class="empty">No papers yet. Your scores here also teach Studee which subjects are weakest.</div>'}</div></div>`;
  $('#go',v).onclick=()=>startPaper(a&&a.sub==='sci'?paperIds('sci'):list.slice(0,6).map(t=>t.id));
  $$('[data-x]',v).forEach(b=>b.onclick=()=>{const k=b.dataset.x;let pool=(k==='sci'?SR.EXAM.slice():SR.EXAM.filter(x=>x.s===k)).sort(()=>Math.random()-.5);
    if(k==='sci'){const by={};pool.forEach(x=>(by[x.s]=by[x.s]||[]).push(x));pool=[...(by.phys||[]).slice(0,2),...(by.chem||[]).slice(0,2),...(by.bio||[]).slice(0,2)].sort(()=>Math.random()-.5)}else pool=pool.slice(0,5);
    startExam(pool.map(x=>x.id),k==='sci'?'Science paper (TEA style)':SUB[k].n+' exam practice')});
  $('#cmdt',v).onclick=()=>modal(`<h2>Command terms</h2><p class="mute small" style="margin:6px 0 14px">The verb in the question tells you how much to write.</p><div id="ctf"></div><div class="row" style="margin-top:14px"><span class="sp"></span><button class="btn ghost" data-close>Close</button></div>`,md=>flash($('#ctf',md),SR.CMD.slice().sort(()=>Math.random()-.5).map(([a,b])=>({c:['What does “'+a+'” ask you to do?',b],s:'sci'})),null));
  $$('[data-s]',v).forEach(b=>b.onclick=()=>startPaper(paperIds(b.dataset.s)))};
let PAPER=null;
function startPaper(ids){PAPER={qs:SR.makePaper(ids,S.interests.length?S.interests:Object.keys(SR.POP),6),ans:[],i:0,t0:Date.now(),lim:600};S.last={t:'a 10-minute paper',s:SR.T_BY[ids[0]]?SR.T_BY[ids[0]].s:'math',at:Date.now()};save();if(location.hash==='#paper')route();else location.hash='paper'}
VIEWS.paper=v=>{if(!PAPER){location.hash='papers';return}const P=PAPER;let m=null,tick;
  v.innerHTML=`<div class="page-h"><div class="sp"><h1 id="pq">Question 1</h1></div><div class="timer" id="tm">10:00</div></div>
   <div class="dots" id="dots">${P.qs.map(()=>'<i></i>').join('')}</div>
   <div class="card pad col" id="card"></div><div class="row" style="margin-top:16px"><button class="btn" id="pv">Previous</button><span class="sp"></span><button class="btn" id="nx">Next</button><button class="btn pri hold" id="sub"><i></i>Hold to submit</button></div>`;
  const draw=()=>{const q=P.qs[P.i],T=SR.T_BY[q.id],pop=SR.POP[q.th];m&&m.destroy();m=null;$('#pq',v).textContent=`Question ${P.i+1} of ${P.qs.length}`;
    $$('#dots i',v).forEach((d,j)=>{d.className=(P.ans[j]!=null?'done ':'')+(j===P.i?'cur':'')});
    $('#card',v).innerHTML=`<div class="row"><span class="theme-tag"><svg viewBox="0 0 50 50" width="30" height="30">${SR.POPART[q.th]}</svg><b style="color:var(--ink)">${pop.n}</b></span><span class="sp"></span><span class="tag" style="--c:${cv(T.s)}">${esc(T.t)}</span></div>
     ${q.viz?'<div class="mini stage"><div class="scene" style="height:100%"></div></div>':''}<div class="q"><div class="stem"></div></div><div class="opts">${q.o.map((o,j)=>`<button class="opt ${P.ans[P.i]===j?'ok':''}" data-j="${j}"></button>`).join('')}</div>`;
    $('#card .stem',v).textContent=q.q;$$('#card .opt',v).forEach((b,j)=>{b.textContent=q.o[j];b.onclick=()=>{P.ans[P.i]=j;$$('#card .opt',v).forEach(x=>x.classList.toggle('ok',x===b));$$('#dots i',v)[P.i].classList.add('done');if(P.i<P.qs.length-1)setTimeout(()=>{P.i++;draw()},350)}});
    if(q.viz){m=SR.mount($('#card .scene',v),null,{...q.viz,mini:true},SUB[T.s].c)}
    $('#pv',v).disabled=P.i===0;$('#nx',v).disabled=P.i===P.qs.length-1};
  $('#pv',v).onclick=()=>{P.i--;draw()};$('#nx',v).onclick=()=>{P.i++;draw()};
  const fin=()=>{clearInterval(tick);m&&m.destroy();finishPaper(v)};hold($('#sub',v),900,fin);
  const upd=()=>{const left=Math.max(0,P.lim-Math.floor((Date.now()-P.t0)/1000));const el=$('#tm',v);if(!el)return;el.textContent=`${Math.floor(left/60)}:${pad2(left%60)}`;el.classList.toggle('low',left<60);if(!left)fin()};
  tick=setInterval(upd,1000);upd();addClean(()=>{clearInterval(tick);m&&m.destroy()});draw()};
function finishPaper(v){const P=PAPER;if(!P||P.done)return;P.done=true;let sc=0;const subs={};
  P.qs.forEach((q,j)=>{const s=SR.T_BY[q.id].s,ok=P.ans[j]===q.a;subs[s]=subs[s]||[0,0];subs[s][1]++;if(ok){subs[s][0]++;sc++}record(s,ok);const p=S.prog[q.id]=S.prog[q.id]||{};p.q=[(p.q||[0,0])[0]+(ok?1:0),(p.q||[0,0])[1]+1]});
  const time=Math.min(P.lim,Math.floor((Date.now()-P.t0)/1000));S.results.push({at:Date.now(),score:sc,total:P.qs.length,subs,time});S.results=S.results.slice(-50);
  S.stats.papers=(S.stats.papers||0)+1;if(sc===P.qs.length){S.stats.perfect=(S.stats.perfect||0)+1;confetti()}gain(30+sc*15);
  v.innerHTML=`<div class="page-h"><div class="sp"><h1>${sc} out of ${P.qs.length}</h1><p>Finished in ${Math.floor(time/60)} min ${time%60} s. +${30+sc*15} XP, and your subject scores have been updated.</p></div><a class="btn pri" href="#papers">Done</a></div><div class="col" id="rev"></div>`;
  P.qs.forEach((q,j)=>{const ok=P.ans[j]===q.a;const el=H(`<div class="card pad col rv"><div class="row"><span class="tag" style="--c:${ok?'var(--good)':'var(--bad)'}">${ok?'Correct':'Missed'}</span><span class="tag" style="--c:${cv(SR.T_BY[q.id].s)}">${esc(SR.T_BY[q.id].t)}</span></div><div class="stem" style="font-weight:600"></div><div class="small"><span class="mute">Your answer:</span> <span class="ya"></span><br><span class="mute">Correct answer:</span> <b class="ca"></b></div><div class="why"></div><a class="small" href="#t-${q.id}">Re-watch the reel</a></div>`);
    $('.stem',el).textContent=q.q;$('.ya',el).textContent=P.ans[j]!=null?q.o[P.ans[j]]:'(no answer)';$('.ca',el).textContent=q.o[q.a];$('.why',el).textContent=q.why;$('#rev',v).appendChild(el)});reveal(v);PAPER=null}

/* ----- written exam practice ----- */
let EXAM=null;
let SAMPLE;const sampleP=(window.claude&&claude.use?claude.use('sample').catch(()=>null):Promise.resolve(null)).then(s=>SAMPLE=s);
function startExam(ids,title){EXAM={ids,title,i:0,ans:{},res:{}};S.last={t:title,s:SR.EX_BY[ids[0]].s,at:Date.now()};save();if(location.hash==='#exam')route();else location.hash='exam'}
async function markExam(x,ans){let pts=null,fb='';await sampleP;
  if(SAMPLE){try{const r=await SAMPLE.json(`You are an MYP 4 (Grade 9) science teacher marking one written answer against a mark scheme. Award each marking point only if the student's answer clearly contains that idea (allow equivalent wording, ignore spelling; for calculations accept correct working and answer). Do not award marks for ideas that are vague or wrong.\nCriterion ${x.c}, command term "${x.cmd}", ${x.m} marks.\nContext: ${x.ctx}\nQuestion: ${x.q}\nMarking points (one mark each):\n${x.pts.map((p,i)=>`${i+1}. ${p}`).join('\n')}\nStudent answer (between the markers):\n<<<\n${ans.slice(0,2500)}\n>>>\nReturn JSON only: {"awarded":[true or false for each marking point, in order],"feedback":"2 short, encouraging sentences for a 14-year-old: what earned marks and exactly what to add for full marks."}`,{modelTier:'quick',cache:false});
    if(r&&Array.isArray(r.awarded)&&r.awarded.length===x.pts.length){pts=r.awarded.map(Boolean);fb=String(r.feedback||'')}}catch(e){}}
  if(!pts){pts=SR.markOffline(x,ans);fb='Marked offline by matching key ideas, so compare carefully with the model answer below.'}
  return{pts,fb,score:pts.filter(Boolean).length}}
VIEWS.exam=v=>{if(!EXAM){location.hash='papers';return}const X=EXAM;
  v.innerHTML=`<div class="page-h"><div class="sp"><h1 id="xt"></h1><p id="xk"></p></div><a class="btn" href="#papers">Leave</a></div><div class="dots" id="xd">${X.ids.map(()=>'<i></i>').join('')}</div><div id="xb"></div>`;
  $('#xt',v).textContent=X.title;
  const total=()=>X.ids.reduce((a,id)=>a+SR.EX_BY[id].m,0),got=()=>Object.values(X.res).reduce((a,r)=>a+r.score,0);
  const draw=()=>{const box=$('#xb',v);$$('#xd i',v).forEach((d,j)=>{d.className=(X.res[X.ids[j]]?'done ':'')+(j===X.i?'cur':'')});
    if(X.i>=X.ids.length){const T=total(),G=got(),pc=Math.round(G/T*100);$('#xk',v).textContent='Exam practice complete';
      box.innerHTML=`<div class="card pad col"><h2>${G} of ${T} marks (${pc}%)</h2><p class="mute">${pc>=80?'Excellent: that’s top-band answering.':pc>=55?'Solid. Read the model answers for the points you missed.':'Keep going: re-watch the reels below and try again.'} +${G*8} XP</p>
       <div class="col" id="xr"></div><div class="row"><a class="btn pri" href="#papers">Back to papers</a></div></div>`;
      X.ids.forEach(id=>{const x=SR.EX_BY[id],r=X.res[id];const el=H(`<div class="as"><div class="when">${r.score}/${x.m}<small>marks</small></div><div class="sp col" style="gap:2px"><b class="qq"></b><span class="small mute">Criterion ${x.c}, “${esc(x.cmd)}”</span></div><a class="btn sm" href="#t-${x.t}">Reel</a></div>`);$('.qq',el).textContent=x.q;$('#xr',box).appendChild(el)});
      if(!X.done){X.done=true;S.stats.exams=(S.stats.exams||0)+1;S.stats.papers=(S.stats.papers||0)+1;if(G===T)S.stats.perfect=(S.stats.perfect||0)+1;gain(G*8);if(pc>=80)confetti()}return}
    const id=X.ids[X.i],x=SR.EX_BY[id],r=X.res[id],cmd=(SR.CMD.find(c=>c[0]===x.cmd)||['',''])[1],T=SR.T_BY[x.t];
    $('#xk',v).textContent=`Question ${X.i+1} of ${X.ids.length}. ${got()} of ${total()} marks so far.`;
    box.innerHTML=`<div class="card pad col"><div class="row"><span class="tag" style="--c:${cv(x.s)}">${SUB[x.s].n}</span><span class="tag">Criterion ${x.c}: ${SR.CRIT[x.c][0]}</span><span class="sp"></span><b>${x.m} mark${x.m>1?'s':''}</b></div>
      <div class="ctx"></div><div class="q"><div class="stem"></div></div><p class="small mute cmdd"></p>
      <textarea id="xa" rows="7" placeholder="Write your answer like you would in the exam. Show working for calculations."></textarea>
      <div class="row"><button class="btn pri" id="xm">Mark my answer</button>${T?`<a class="btn" href="#t-${T.id}">Reel: ${esc(T.t)}</a>`:''}<span class="sp"></span><span class="small mute" id="wc"></span></div><div id="xf"></div></div>`;
    $('.ctx',box).textContent=x.ctx;$('.stem',box).textContent=x.q;$('.cmdd',box).innerHTML=`<b style="color:var(--acc-t)"></b> <span></span>`;$('.cmdd b',box).textContent=`“${x.cmd}”`;$('.cmdd span',box).textContent=cmd;
    const ta=$('#xa',box);ta.value=X.ans[id]||'';const wc=()=>{$('#wc',box).textContent=(ta.value.trim().split(/\s+/).filter(Boolean).length)+' words'};wc();ta.oninput=()=>{X.ans[id]=ta.value;wc()};
    const showRes=r=>{ta.readOnly=true;const mb=$('#xm',box);if(mb)mb.remove();const f=$('#xf',box);f.innerHTML=`<div class="col" style="gap:10px;margin-top:6px"><h3>${r.score} of ${x.m} marks</h3><div class="col" style="gap:6px" id="pl"></div><div class="why fbk"></div><details class="more"><summary>Model answer</summary><div class="body ma"></div></details><div class="row"><span class="sp"></span><button class="btn pri" id="xn">${X.i===X.ids.length-1?'See results':'Next question'}</button></div></div>`;
      x.pts.forEach((p,j)=>{const el=H(`<div class="row" style="gap:10px;flex-wrap:nowrap;align-items:flex-start"><span class="mark" style="background:${r.pts[j]?'var(--good)':'var(--bad)'}">${r.pts[j]?'✓':'✕'}</span><span class="small"></span></div>`);$('.small',el).textContent=p;$('#pl',f).appendChild(el)});
      $('.fbk',f).textContent=r.fb;$('.ma',f).textContent=x.model;$('#xn',f).onclick=()=>{X.i++;draw();window.scrollTo({top:0,behavior:RM()?'auto':'smooth'})}};
    if(r)showRes(r);
    else $('#xm',box).onclick=async()=>{const a=ta.value.trim();if(a.length<3){toast('Write an answer first','Even a short attempt gets feedback.');return}const b=$('#xm',box);b.disabled=true;b.textContent='Marking…';
      const res=await markExam(x,a);X.res[id]=res;S.acc[x.s][0]+=res.score/x.m;S.acc[x.s][1]+=1;const p=S.prog[x.t]=S.prog[x.t]||{};p.q=[(p.q||[0,0])[0]+res.score/x.m,(p.q||[0,0])[1]+1];save();showRes(res);$$('#xd i',v)[X.i].classList.add('done');$('#xk',v).textContent=`Question ${X.i+1} of ${X.ids.length}. ${got()} of ${total()} marks so far.`}};
  draw()};

/* ----- plan ----- */
VIEWS.plan=v=>{let mo=new Date();mo.setDate(1);if(S._mo)mo=new Date(S._mo);
  const draw=()=>{const y=mo.getFullYear(),m=mo.getMonth(),first=(new Date(y,m,1).getDay()+6)%7;const cells=[];for(let i=0;i<42;i++)cells.push(new Date(y,m,1-first+i));
    const up=upcoming();const nxt=up[0];
    v.innerHTML=`<div class="page-h"><div class="sp"><h1>Plan</h1><p>Add your FAs, SAs and TEAs. The next one decides what Studee puts first. Choose “Science” when chemistry, physics and biology are in one paper.</p></div><button class="btn pri" id="add">Add assessment</button></div>
     ${nxt?`<div class="alert" style="--c:${cv(nxt.sub)}"><span class="ic">${ni('clock',26)}</span><div><b>Your ${esc(aLabel(nxt))} is ${when(daysUntil(nxt.date))}.</b><div class="small mute" id="prio"></div></div>${nxt.sub!=='math'?`<span class="sp"></span><a class="btn sm" href="#prep" id="pp">Last-minute prep</a>`:''}</div>`:''}
     <div class="plan"><div class="card pad"><div class="row" style="margin-bottom:12px"><button class="btn sm" id="pm" aria-label="Previous month">←</button><h2 class="sp" style="text-align:center;font-size:22px">${mo.toLocaleDateString(undefined,{month:'long',year:'numeric'})}</h2><button class="btn sm" id="nm" aria-label="Next month">→</button></div>
     <div class="cal">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div class="h">${d}</div>`).join('')}${cells.map(d=>{const s=ymd(d),ev=S.assess.filter(a=>a.date===s);return `<div class="d ${d.getMonth()!==m?'o':''} ${s===today()?'t':''}" data-d="${s}"><span class="n">${d.getDate()}</span>${ev.map(a=>`<span class="ev" style="--c:${cv(a.sub)}">${a.type} ${SUB[a.sub].n}</span>`).join('')}</div>`}).join('')}</div></div>
     <div class="col"><h2>Coming up</h2><div class="col" id="asl">${up.length?'':'<div class="empty">Nothing scheduled. Tap a date or “Add assessment”.</div>'}</div><p class="note">TEA: only that subject is suggested. FA and SA: that subject’s topics first, then your weakest areas. Science covers chemistry, physics and biology together.</p></div></div>`;
    if(nxt)$('#prio',v).textContent=nxt.type==='TEA'?`Only ${SUB[nxt.sub].n} topics are suggested until then.`:`${SUB[nxt.sub].n} topics come first, then your weakest subjects.`;
    if($('#pp',v))$('#pp',v).onclick=()=>{S._prep=nxt.sub==='sci'?'all':nxt.sub};
    up.forEach(a=>{const el=H(`<div class="as rv" style="--c:${cv(a.sub)}"><div class="when">${daysUntil(a.date)}<small>days</small></div><div class="sp col" style="gap:4px"><div class="row" style="gap:8px"><span class="typ">${a.type}</span><b class="tt"></b></div><span class="small mute">${fmtDate(a.date)}, ${a.topics&&a.topics.length?a.topics.length+' topics':'all '+SUB[a.sub].n+' topics'}</span></div><button class="btn sm ghost" data-e>Edit</button></div>`);
      $('.tt',el).textContent=a.title||SUB[a.sub].n;$('[data-e]',el).onclick=()=>editA(a);$('#asl',v).appendChild(el)});
    $('#pm',v).onclick=()=>{mo.setMonth(mo.getMonth()-1);S._mo=+mo;draw()};$('#nm',v).onclick=()=>{mo.setMonth(mo.getMonth()+1);S._mo=+mo;draw()};
    $('#add',v).onclick=()=>editA(null);$$('.cal .d',v).forEach(d=>d.onclick=()=>{const ev=S.assess.find(a=>a.date===d.dataset.d);editA(ev||null,d.dataset.d)});reveal(v)};
  function editA(a,date){const isNew=!a;a=a?{...a,topics:(a.topics||[]).slice()}:{id:Math.random().toString(36).slice(2,9),type:'FA',sub:'sci',date:date||ymd(new Date(Date.now()+7*864e5)),title:'',topics:[]};
    modal(`<h2>${isNew?'Add':'Edit'} assessment</h2><div class="col" style="margin-top:18px"><div class="seg" id="ty" style="align-self:flex-start">${['FA','SA','TEA'].map(t=>`<button type="button" data-t="${t}" class="${a.type===t?'on':''}">${t}</button>`).join('')}</div>
      <label class="f">Subject<select id="su">${ASUBS.map(k=>`<option value="${k}" ${a.sub===k?'selected':''}>${SUB[k].n}${k==='sci'?' (chemistry, physics and biology in one paper)':''}</option>`).join('')}</select></label>
      <label class="f">Date<input type="date" id="dt" value="${a.date}"></label><label class="f">Title (optional)<input type="text" id="ti" maxlength="60" placeholder="e.g. Criterion A test"></label>
      <div class="f">Topics covered (none selected means all)<div class="row" id="tp" style="gap:6px"></div></div>
      <div class="row"><button class="btn pri" id="sv">Save</button>${isNew?'':'<button class="btn ghost" id="del" style="color:var(--bad)">Delete</button>'}<span class="sp"></span><button class="btn ghost" data-close>Cancel</button></div></div>`,(md,close)=>{
      $('#ti',md).value=a.title;const tps=()=>{$('#tp',md).innerHTML=SR.TOPICS.filter(t=>subsOf(a.sub).includes(t.s)).map(t=>`<button type="button" class="chip ${a.topics.includes(t.id)?'on':''}" data-id="${t.id}" style="--c:${cv(t.s)}">${esc(t.t)}</button>`).join('');$$('#tp .chip',md).forEach(c=>c.onclick=()=>{const id=c.dataset.id;a.topics=a.topics.includes(id)?a.topics.filter(x=>x!==id):[...a.topics,id];c.classList.toggle('on')})};tps();
      $$('#ty button',md).forEach(b=>b.onclick=()=>{a.type=b.dataset.t;$$('#ty button',md).forEach(x=>x.classList.toggle('on',x===b))});$('#su',md).onchange=e=>{a.sub=e.target.value;a.topics=[];tps()};
      $('#sv',md).onclick=()=>{a.date=$('#dt',md).value||a.date;a.title=$('#ti',md).value.trim().slice(0,60);if(isNew){S.assess.push(a);S.stats.planned=(S.stats.planned||0)+1;gain(5)}else{S.assess=S.assess.map(x=>x.id===a.id?a:x);save()}close();draw()};
      if(!isNew)$('#del',md).onclick=()=>{S.assess=S.assess.filter(x=>x.id!==a.id);save();close();draw()}})}
  draw()};

/* ----- Dum-Dum ----- */
function botFace(c){const tilt=-6+c*14;return `<svg viewBox="0 0 240 220" aria-hidden="true"><defs><linearGradient id="bh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f6"/><stop offset="1" stop-color="#aeb6c4"/></linearGradient></defs>
  <g style="transform-origin:120px 200px;transform:rotate(${tilt}deg);transition:transform .8s var(--spring)"><line x1="120" y1="44" x2="120" y2="18" stroke="#8a94a3" stroke-width="5"/><circle cx="120" cy="14" r="9" fill="${c>.5?'#ff6b6b':'#38d98a'}"/>
  <rect x="40" y="44" width="160" height="126" rx="40" fill="url(#bh)" stroke="#7d8796" stroke-width="3"/><rect x="58" y="64" width="124" height="86" rx="28" fill="#141821"/>
  <g fill="#8ff">${c>.6?`<path d="M94 100m-13 0a13 13 0 1 0 26 0a9 9 0 1 0-18 0a5 5 0 1 0 10 0" fill="none" stroke="#8ff" stroke-width="3"/><circle cx="148" cy="100" r="${6+c*6}"/>`:`<ellipse cx="94" cy="100" rx="10" ry="${12-c*4}"/><ellipse cx="148" cy="100" rx="10" ry="${12-c*4}"/>`}</g>
  <path d="M96 132 q12 ${c>.5?-8:10} 24 0 t24 0" stroke="#8ff" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  ${[...Array(Math.round(c*4))].map((_,i)=>`<text x="${30+i*58}" y="${40+(i%2)*20}" font-family="Archivo" font-weight="800" font-size="${26+i*3}" fill="var(--acc-t)">?</text>`).join('')}</svg>`}
VIEWS.bot=v=>{const B=S.bot;if(!B.sub)B.sub='any';
  v.innerHTML=`<div class="page-h"><div class="sp"><h1>Teach Dum-Dum</h1><p>Dum-Dum has got something wrong. Read what it thinks, then answer the question in your own words. A clear, correct explanation drops its confusion.</p></div></div>
   <div class="filters" id="subs">${[['any','Any subject'],...ASUBS.map(k=>[k,SUB[k].n])].map(([k,n])=>`<button class="chip ${B.sub===k?'on':''}" data-s="${k}" style="--c:${k==='any'?'var(--pri)':cv(k)}">${k==='any'?'':'<span class="dot"></span>'}${n}</button>`).join('')}</div>
   <div class="bot" style="margin-top:18px"><aside class="bot-side"><div class="bot-face" id="face"></div><div class="meter card pad"><div class="row small"><b>Confusion</b><span class="sp"></span><b id="mv"></b></div><div class="bar"><i id="mb"></i></div><p class="small mute" id="mood" style="margin-top:8px"></p></div></aside>
    <div class="col"><div class="bq" id="bq"></div><div class="chat" id="chat" aria-live="polite"></div>
     <div class="compose"><textarea id="tx" placeholder="Explain it simply, as if to a friend. Two or three sentences is plenty." maxlength="800" aria-label="Your explanation"></textarea><button class="btn pri lg" id="send">Explain</button></div>
     <p class="note" id="eng"></p></div></div>`;
  const chat=$('#chat',v);
  const face=()=>{const c=B.conf/100;$('#face',v).innerHTML=botFace(c);$('#mv',v).textContent=B.conf+'%';$('#mb',v).style.width=B.conf+'%';$('#mood',v).textContent=B.conf>75?'Totally lost. Be patient with it.':B.conf>45?'Starting to get it.':B.conf>15?'Nearly there!':'It finally understands.'};
  const msg=(who,txt)=>{const d=document.createElement('div');d.className='msg '+who;d.textContent=txt;chat.appendChild(d);chat.scrollTop=chat.scrollHeight;return d};
  const log=(who,txt)=>{B.log.push([who,txt]);B.log=B.log.slice(-20)};
  const pick=()=>{const pool=SR.TOPICS.filter(t=>SR.BOTQ[t.id]&&(B.sub==='any'||subsOf(B.sub).includes(t.s))&&t.id!==B.cur);
    const w=pool.map(t=>({t,w:1+weak(t.s)/25+Math.random()*2}));w.sort((a,b)=>b.w-a.w);return (w[0]||{}).t};
  const ask=()=>{const t=pick();if(!t)return;B.cur=t.id;B.log=[];B.tries=0;save();render()};
  const card=()=>{const t=SR.T_BY[B.cur];if(!t)return;const Q=SR.BOTQ[t.id];
    $('#bq',v).innerHTML=`<div class="top"><span class="tag" style="--c:${cv(t.s)}">${SUB[t.s].n}</span><span class="tag">${esc(t.t)}</span><span class="sp"></span><a class="btn sm ghost" href="#t-${t.id}">Watch the reel</a><button class="btn sm" id="nq">New question</button></div>
     <div class="thinks"><small>Dum-Dum thinks</small><p></p></div><div class="ask"><small>Your job</small><h2></h2></div>`;
    $('.thinks p',v).textContent='“'+Q.g+'”';$('.ask h2',v).textContent=Q.a;$('#nq',v).onclick=ask};
  const render=()=>{card();chat.innerHTML='';B.log.forEach(([w,t])=>msg(w,t));face()};
  if(!B.cur||!SR.BOTQ[B.cur])ask();else render();
  sampleP.then(s=>{$('#eng',v).textContent=s?'Claude judges your explanation, so use your own words.':'Offline mode: Dum-Dum listens for the key ideas.'});
  $$('#subs .chip',v).forEach(b=>b.onclick=()=>{B.sub=b.dataset.s;$$('#subs .chip',v).forEach(x=>x.classList.toggle('on',x===b));const t=SR.T_BY[B.cur];if(!t||(B.sub!=='any'&&!subsOf(B.sub).includes(t.s)))ask();else save()});
  const send=async()=>{const tx=$('#tx',v),ans=tx.value.trim();if(!ans||v.dataset.busy)return;const t=SR.T_BY[B.cur];if(!t){ask();return}const Q=SR.BOTQ[t.id],N=SR.PREP[t.id];v.dataset.busy=1;tx.value='';log('me',ans);msg('me',ans);
    const ty=H('<div class="msg them typing"><span></span><span></span><span></span></div>');chat.appendChild(ty);chat.scrollTop=chat.scrollHeight;
    let res=null;await Promise.race([sampleP,new Promise(r=>setTimeout(r,1500))]);
    if(SAMPLE){try{const hist=B.log.slice(-6).map(([w,x])=>`${w==='me'?'Student':'Dum-Dum'}: ${x}`).join('\n');
      res=await SAMPLE.json(`You are judging a Grade 9 (MYP 4) student in a revision game. A friendly robot called Dum-Dum holds a WRONG idea and the student must correct it by explaining the right idea.\nSubject: ${SUB[t.s].n}. Topic: ${t.t}.\nDum-Dum's wrong idea: "${Q.g}"\nThe question the student was asked: "${Q.a}"\nWhat a correct answer contains (any wording is fine): ${Q.k.join('; ')}.\n${N?'Syllabus notes for this topic: '+N.k.map(plain).join(' ')+'\n':'Key facts: '+t.beats.map(b=>b[1]).slice(0,2).join(' ')+'\n'}Conversation so far:\n${hist}\n\nJudge ONLY the student's latest message: is it correct and does it actually answer the question at a Grade 9 level? Ignore spelling. Return JSON only: {"verdict":"good"|"partial"|"wrong","reply":"Dum-Dum's reply in plain, simple English: 1–3 short sentences, friendly and a little silly. If good: say it understands now and repeat the correct idea in one simple sentence. If partial: say exactly which piece is still missing, as ONE clear question (e.g. 'But why does potassium lose its electron more easily?'). If wrong: say kindly what is wrong and give a hint. Never ask vague questions."}`,{modelTier:'quick',cache:false})}catch(e){res=null}}
    if(!res||!res.verdict){const a=ans.toLowerCase();const hits=Q.k.filter(k=>a.includes(k.toLowerCase())).length;const verdict=hits>=2&&ans.length>30?'good':hits>=1&&ans.length>15?'partial':'wrong';
      res={verdict,reply:verdict==='good'?'Ohhh, that makes sense now! Thank you.':verdict==='partial'?`You’re on the right track, but I’m still missing a piece. Can you add the reason? Try using words like: ${Q.k.slice(0,2).join(' or ')}.`:'Hmm, I don’t think that answers my question. Read “Your job” again, or watch the reel first.'}}
    ty.remove();const d={good:-30,partial:-10,wrong:10}[res.verdict]||0;B.conf=SR.clamp(B.conf+d,0,100);const rep=String(res.reply||'').slice(0,500);log('them',rep);
    if(res.verdict==='good'){S.stats.botTaught=(S.stats.botTaught||0)+1;record(t.s,true);gain(15)}else if(res.verdict==='wrong')record(t.s,false);
    if(B.conf<=0){S.stats.botWins=(S.stats.botWins||0)+1;log('sys','Dum-Dum is fully un-confused! +40 XP. It forgets everything and starts again.');B.conf=85;gain(40);confetti()}
    delete v.dataset.busy;save();render();
    if(res.verdict==='good'){const nb=H('<div class="row" style="align-self:flex-start"><button class="btn pri sm">Next question</button></div>');chat.appendChild(nb);$('button',nb).onclick=ask;chat.scrollTop=chat.scrollHeight}};
  $('#send',v).onclick=send;$('#tx',v).onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}}};

/* ----- friends ----- */
let profUnsub=null;
function watchProfiles(){if(profUnsub||!St.dbOK)return;try{profUnsub=St.db.collection('profiles').limit(300).onSnapshot(s=>{const o={};s.docs.forEach(d=>{o[d.id]=d.data()});St.profiles=o;
  const mine=S.friends.filter(id=>o[id]&&(o[id].friends||[]).includes(St.uid)).length;if(mine!==(S.stats.friends||0)){S.stats.friends=mine;checkBadges();save()}document.dispatchEvent(new Event('profiles'))},()=>{profUnsub=null})}catch(e){}}
function pname(id){const p=St.profiles[id]||{};return (p.nick||'').trim()||St.names[id]||'Student'}
async function resolveNames(ids){if(!St.user||!St.user.profiles)return;try{const ps=await St.user.profiles(ids);ids.forEach(id=>{if(ps[id]&&ps[id].name)St.names[id]=ps[id].name})}catch(e){}}
function statusOf(p){if(!p||!p.status)return'Not studying yet';const on=Date.now()-p.status.at<15*60e3;return `${on?'Watching':'Last studied'} ${p.status.t}, ${ago(p.status.at)}`}
function friendStrip(box){if(!St.dbOK){box.remove();return}watchProfiles();const draw=()=>{const fr=S.friends.filter(id=>St.profiles[id]&&(St.profiles[id].friends||[]).includes(St.uid));if(!fr.length){box.innerHTML='';return}
  box.innerHTML=`<div class="sec-h"><h2>Friends right now</h2><a href="#friends">All friends</a></div><div class="grid g3">${fr.slice(0,6).map(id=>{const p=St.profiles[id];return `<a class="fr" href="#friends" data-id="${esc(id)}">${ava(pname(id),p.color,40,p.status&&Date.now()-p.status.at<15*60e3)}<div class="sp"><b class="nm"></b><div class="st"></div></div></a>`}).join('')}</div>`;
  $$('.fr',box).forEach(a=>{const id=a.dataset.id;$('.nm',a).textContent=pname(id);$('.st',a).textContent=statusOf(St.profiles[id])})};
  draw();document.addEventListener('profiles',draw);addClean(()=>document.removeEventListener('profiles',draw))}
VIEWS.friends=v=>{if(!St.dbOK){v.innerHTML=`<div class="page-h"><div class="sp"><h1>Friends</h1></div></div><div class="empty">Friends and chat need Studee’s shared database. Open this page while signed in to Claude with at least Contributor access (ask whoever shared it with you). Your own progress is saved on this device in the meantime.</div>`;return}
  watchProfiles();let sel=S._chat||null,un=[];
  v.innerHTML=`<div class="page-h"><div class="sp"><h1>Friends</h1><p>Your friend code is <b style="color:var(--acc-t);font-family:Archivo;letter-spacing:.06em">${esc(S.code)}</b>. Share it with classmates. <button class="btn sm" id="cp">Copy code</button></p></div></div>
   <div class="frl"><div class="col"><div class="card pad col"><label class="f">Add a friend by code<div class="row" style="flex-wrap:nowrap"><input type="text" id="fc" maxlength="6" placeholder="e.g. K3X9QA" style="text-transform:uppercase"><button class="btn pri" id="fa">Add</button></div></label><p class="note" id="fm"></p></div>
    <div id="req"></div><h3>Your friends</h3><div class="col" id="fl"></div><h3>Others on Studee</h3><div class="col" id="ol"></div></div>
    <div class="card pad col" id="cw"><div class="empty">Pick a friend to chat. Their status shows what they’re learning right now.</div></div></div>`;
  $('#cp',v).onclick=async()=>{try{await navigator.clipboard.writeText(S.code);toast('Code copied','Send it to a classmate.')}catch(e){toast('Your code',S.code)}};
  const addF=id=>{if(!S.friends.includes(id)){S.friends.push(id);gain(5);publish()}};
  $('#fa',v).onclick=()=>{const c=$('#fc',v).value.trim().toUpperCase();const id=Object.keys(St.profiles).find(k=>St.profiles[k].code===c&&k!==St.uid);$('#fm',v).textContent=id?`Request sent to ${pname(id)}. You’re friends once they add you back.`:'No student with that code yet.';if(id){addF(id);draw()}};
  const row=(id,btn)=>{const p=St.profiles[id]||{};const el=H(`<div class="fr ${sel===id?'sel':''}">${ava(pname(id),p.color,44,p.status&&Date.now()-p.status.at<15*60e3)}<div class="sp"><b class="nm"></b> <span class="small mute">Level ${+p.lvl||1}</span><div class="st"></div></div>${btn||''}</div>`);$('.nm',el).textContent=pname(id);$('.st',el).textContent=statusOf(p);return el};
  function draw(){const P=St.profiles,me=St.uid,ids=Object.keys(P).filter(k=>k!==me);resolveNames(ids.filter(k=>!(P[k].nick||'').trim()&&!St.names[k]));
    const mutual=S.friends.filter(id=>P[id]&&(P[id].friends||[]).includes(me)),pend=S.friends.filter(id=>!mutual.includes(id)),reqs=ids.filter(id=>(P[id].friends||[]).includes(me)&&!S.friends.includes(id));
    $('#req',v).innerHTML=reqs.length?'<h3>Friend requests</h3>':'';reqs.forEach(id=>{const el=row(id,'<button class="btn sm pri">Accept</button>');$('button',el).onclick=e=>{e.stopPropagation();addF(id);draw()};$('#req',v).appendChild(el)});
    $('#fl',v).innerHTML=mutual.length||pend.length?'':'<div class="empty small">No friends yet. Share your code!</div>';
    mutual.forEach(id=>{const el=row(id);el.onclick=()=>{sel=id;S._chat=id;draw();openChat(id)};$('#fl',v).appendChild(el)});
    pend.forEach(id=>{if(!P[id])return;const el=row(id,'<span class="small mute">pending</span>');$('#fl',v).appendChild(el)});
    const others=ids.filter(id=>!S.friends.includes(id)&&!reqs.includes(id)).slice(0,20);$('#ol',v).innerHTML=others.length?'':'<div class="note">Nobody else here yet.</div>';
    others.forEach(id=>{const el=row(id,'<button class="btn sm">Add</button>');$('button',el).onclick=e=>{e.stopPropagation();addF(id);draw()};$('#ol',v).appendChild(el)})}
  function openChat(id){un.forEach(f=>f());un=[];const cw=$('#cw',v);const p=St.profiles[id]||{};let mine=[],theirs=[];
    cw.innerHTML=`<div class="row">${ava(pname(id),p.color,44)}<div class="sp"><b class="nm"></b><div class="small mute st"></div></div></div><div class="chat" id="ch" style="min-height:300px"></div><div class="compose"><textarea id="mt" maxlength="500" placeholder="Message…" aria-label="Message"></textarea><button class="btn pri" id="ms">Send</button></div><p class="note">Messages are visible to people with access to this Studee page. Be kind.</p>`;
    $('.nm',cw).textContent=pname(id);$('.st',cw).textContent=statusOf(p);
    const ch=$('#ch',cw);const paint=()=>{const all=[...mine.map(m=>({...m,me:1})),...theirs].sort((a,b)=>a.at-b.at);ch.innerHTML='';if(!all.length)ch.innerHTML='<div class="msg sys">Say hi. Ask what they’re revising!</div>';all.forEach(m=>{const d=document.createElement('div');d.className='msg '+(m.me?'me':'them');d.textContent=String(m.t||'');ch.appendChild(d)});ch.scrollTop=ch.scrollHeight};
    const ref=St.db.doc(`outbox/${St.uid}/to/${id}`);
    un.push(ref.onSnapshot(s=>{mine=(s.exists&&s.data().msgs)||[];paint()},()=>{}));un.push(St.db.doc(`outbox/${id}/to/${St.uid}`).onSnapshot(s=>{theirs=(s.exists&&s.data().msgs)||[];paint()},()=>{}));
    let sending=false;const send=async()=>{const t=$('#mt',cw).value.trim();if(!t||sending)return;sending=true;$('#mt',cw).value='';const next=[...mine,{t:t.slice(0,500),at:Date.now()}].slice(-80);mine=next;paint();try{await ref.set({msgs:next})}catch(e){toast('Message not sent','Your access level can’t write to the chat.')}sending=false};
    $('#ms',cw).onclick=send;$('#mt',cw).onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}}}
  draw();if(sel&&St.profiles[sel])openChat(sel);const h=()=>draw();document.addEventListener('profiles',h);addClean(()=>{document.removeEventListener('profiles',h);un.forEach(f=>f())})};

/* ----- me ----- */
const SKINS=[['auto','Auto','Follows your device',['#0a0b0f','#f5f4ef']],['night','Night','Dark and neutral',['#0a0b0f','#16181f']],['ink','Ink','Deep blue dark',['#080d1c','#121a33']],['paper','Paper','Light and calm',['#f5f4ef','#ffffff']]];
const ACC=['','#2fd3c1','#6f8dff','#b58cff','#ff7a9c','#ffb547','#ff6b3d'];
const COLORS=['#2fd3c1','#6f8dff','#b58cff','#ff7a9c','#ffb547','#38d98a','#ff6b3d','#7d8699'];
function skinBtn([k,n,d,c],on){return `<button type="button" class="skin ${on?'on':''}" data-k="${k}"><div class="pv" style="background:${k==='auto'?`linear-gradient(120deg,${c[0]} 50%,${c[1]} 50%)`:c[0]}"><i style="background:${k==='paper'?'#e7e5dd':'#22252e'}"></i><div style="display:grid;gap:6px"><i style="background:#fff;height:16px;width:55%;${k==='paper'?'background:#16171c':''}"></i><i style="background:${k==='paper'?'#e7e5dd':'#22252e'};height:36px"></i></div></div><b>${n}<span class="tiny mute" style="display:block;font-weight:500">${d}</span></b></button>`}
function badgeCard(b){const t=S.tiers[b.id]||0,val=b.m(S),nx=b.t[t];return `<div class="badge rv ${t?'':'locked'}" style="--c:${b.h}">${SR.badgeSVG(b,t)}<h3>${b.n}</h3><p>${b.d}</p><div class="tiers">${[1,2,3].map(i=>`<i class="${t>=i?'on':''}"></i>`).join('')}</div><p class="tiny">${nx!=null?`${Math.min(val,nx)} of ${nx} for tier ${['I','II','III'][t]}`:'Maxed out'}</p></div>`}
VIEWS.me=v=>{const L=SR.levelOf(S.xp);const st=S.stats;
  v.innerHTML=`<div class="me-h">${ava(S.nick,S.color,84)}<div class="sp"><h1 id="nm"></h1><p class="mute">Grade 9, MYP 4. Friend code ${esc(S.code)}.</p></div><div class="lvl"><div class="ring">${ring(L.pct,84)}<div style="position:absolute;inset:0;display:grid;place-items:center;font:800 22px Archivo">${L.lvl}</div></div><div><b>Level ${L.lvl}</b><div class="small mute">${L.into} of ${L.need} XP to the next level</div></div></div></div>
   <div class="grid g4">${[['Reels watched',st.lessons||0],['Papers done',st.papers||0],['Day streak',st.streak||0],['Cards reviewed',st.cards||0]].map(([k,n])=>`<div class="stat rv"><b>${n}</b><span>${k}</span></div>`).join('')}</div>
   <div class="sec grid g2"><div class="card pad col"><h2>Weak and strong subjects</h2><p class="small mute">Worked out from your quiz and paper answers. Disagree? Nudge it.</p><div class="col" id="wk"></div></div>
    <div class="card pad col"><h2>Profile</h2><label class="f">Display name<input type="text" id="nk" maxlength="40"></label><div class="f">Avatar colour<div class="swatches" id="avc"></div></div>
     <div class="f">Interests (used to theme your papers)<div class="row" id="ints" style="gap:8px"></div></div></div></div>
   <div class="sec card pad col" id="look"><h2>Look and feel</h2><div class="f">Theme<div class="skins" id="sk">${SKINS.map(s=>skinBtn(s,S.settings.skin===s[0])).join('')}</div></div>
    <div class="f">Accent colour<div class="swatches" id="ac"></div></div>
    <div class="row" style="gap:24px"><div class="f">Motion<div class="seg" id="mo"><button data-v="full">Full</button><button data-v="low">Reduced</button></div></div><div class="f">Text size<div class="seg" id="sz"><button data-v="md">Normal</button><button data-v="lg">Large</button></div></div></div>
    <div class="row"><span class="note sp">${St.dbOK?'Progress syncs to your Claude account.':'Progress is saved in this browser only.'}</span><button class="btn hold" id="rs" style="color:var(--bad)"><i></i>Hold to reset progress</button></div></div>
   <div class="sec"><div class="sec-h"><h2>Achievements</h2></div><div class="badges">${SR.BADGES.map(badgeCard).join('')}</div></div>`;
  $('#nm',v).textContent=S.nick||'Student';$('#nk',v).value=S.nick;
  let nt;$('#nk',v).oninput=e=>{clearTimeout(nt);nt=setTimeout(()=>{S.nick=e.target.value.trim().slice(0,40);$('#nm',v).textContent=S.nick||'Student';updNav();save()},500)};
  const wk=$('#wk',v);SUBS.forEach(k=>{const el=H(`<div class="col" style="gap:4px"><div class="wk" style="--c:${cv(k)}"><b style="color:${cv(k)}">${SUB[k].n}</b><div class="bar"><i></i></div><b class="small pc" style="text-align:right"></b></div><div class="wk"><span class="tiny mute">Nudge</span><input type="range" min="-30" max="30" step="5" value="${S.adj[k]}" style="--c:${cv(k)}" aria-label="Nudge ${SUB[k].n}"><span class="tiny mute adj"></span></div><div class="tiny mute info"></div></div>`);
    const upd=()=>{const w=weak(k);$('.bar i',el).style.width=w+'%';$('.pc',el).textContent=w+'%';$('.adj',el).textContent=(S.adj[k]>0?'+':'')+S.adj[k];const r=$('input',el);r.style.setProperty('--p',((S.adj[k]+30)/60*100)+'%');$('.info',el).textContent=`Weakness ${w}% from ${S.acc[k][1]} answers. ${w>=55?'Treated as weak, so it comes up more.':w<=30?'Treated as strong.':'Steady.'}`};
    $('input',el).oninput=e=>{S.adj[k]=+e.target.value;upd();save()};upd();wk.appendChild(el)});
  const avc=$('#avc',v);COLORS.forEach(c=>{const b=H(`<button class="sw ${S.color===c?'on':''}" style="background:${c}" aria-label="Colour ${c}"></button>`);b.onclick=()=>{S.color=c;$$('.sw',avc).forEach(x=>x.classList.toggle('on',x===b));updNav();save()};avc.appendChild(b)});
  const ints=$('#ints',v);Object.entries(SR.POP).forEach(([k,p])=>{const b=H(`<button class="chip ${S.interests.includes(k)?'on':''}"><svg viewBox="0 0 50 50" width="22" height="22">${SR.POPART[k]}</svg>${p.n}</button>`);b.onclick=()=>{S.interests=S.interests.includes(k)?S.interests.filter(x=>x!==k):[...S.interests,k];b.classList.toggle('on');save()};ints.appendChild(b)});
  $$('#sk .skin',v).forEach(b=>b.onclick=()=>{S.settings.skin=b.dataset.k;applyLook();$$('#sk .skin',v).forEach(x=>x.classList.toggle('on',x===b));save()});
  const ac=$('#ac',v);ACC.forEach(c=>{const b=H(`<button class="sw ${S.settings.acc===c?'on':''}" style="background:${c||'conic-gradient(#8fe36c 0 50%,#2f9e4f 0)'}" aria-label="${c||'Theme default'}" title="${c||'Theme default'}"></button>`);b.onclick=()=>{S.settings.acc=c;applyLook();$$('.sw',ac).forEach(x=>x.classList.toggle('on',x===b));save()};ac.appendChild(b)});
  [['mo','motion'],['sz','size']].forEach(([id,key])=>{$$(`#${id} button`,v).forEach(b=>{b.classList.toggle('on',S.settings[key]===b.dataset.v);b.onclick=()=>{S.settings[key]=b.dataset.v;applyLook();$$(`#${id} button`,v).forEach(x=>x.classList.toggle('on',x===b));save()}})});
  hold($('#rs',v),1500,()=>{const keep={nick:S.nick,code:S.code,settings:S.settings,friends:S.friends};S=merge({...keep,setup:false});save();boot2()})};

/* ---------------- onboarding ---------------- */
function onboard(){let step=0;const D={nick:S.nick||'',color:S.color,self:{...S.self},interests:S.interests.slice(),assess:[],skin:S.settings.skin||'night'};
  document.body.innerHTML=`<div class="onb"><div class="onb-art" id="oa"><span class="brand">${LOGO(30)}Studee</span></div><div class="onb-main" id="om"></div></div><div class="toasts"></div>`;const box=$('#om');
  const demo=SR.T_BY['c-table']||SR.TOPICS[0];const pv=SR.previewReel($('#oa'),demo,reelOf(demo));$('#oa').style.setProperty('--sc',SUB[demo.s].c);
  const steps=[
   ()=>`<h1>Welcome to Studee</h1><p class="mute" style="margin:14px 0 20px">Every MYP 4 Term 1 topic as a short animated reel that shows the idea while it explains it. Then flashcards, quick checks, ten-minute papers, last-minute science notes and a very confused robot.</p>
     <label class="f">What should we call you?<input type="text" id="n" maxlength="40" placeholder="Your first name"></label>
     <div class="f" style="margin-top:14px">Pick an avatar colour<div class="swatches" id="c"></div></div><p class="note" style="margin-top:16px">You’re signed in with your Claude account, so your progress follows you.</p>`,
   ()=>`<h2>How do you feel about each subject?</h2><p class="mute" style="margin:10px 0 16px">A starting point. Studee adjusts it as you answer questions.</p><div>${SUBS.map(k=>`<div class="s3" style="--c:${cv(k)}"><span class="dot"></span><b>${SUB[k].n}</b><div class="seg" data-k="${k}" style="--c:${cv(k)}">${[['strong','Strong'],['ok','Okay'],['weak','Weak']].map(([v_,n])=>`<button type="button" data-v="${v_}" class="${D.self[k]===v_?'on':''}">${n}</button>`).join('')}</div></div>`).join('')}</div>`,
   ()=>`<h2>What are you into?</h2><p class="mute" style="margin:10px 0 16px">Your ten-minute papers are themed around these.</p><div class="row" id="i" style="gap:8px">${Object.entries(SR.POP).map(([k,p])=>`<button type="button" class="chip ${D.interests.includes(k)?'on':''}" data-k="${k}"><svg viewBox="0 0 50 50" width="22" height="22">${SR.POPART[k]}</svg>${p.n}</button>`).join('')}</div>`,
   ()=>`<h2>Any assessments coming up?</h2><p class="mute" style="margin:10px 0 16px">The next one decides what Studee puts first. Choose Science when chemistry, physics and biology are in one paper.</p>
     <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr))"><label class="f">Type<select id="at"><option>FA</option><option>SA</option><option>TEA</option></select></label><label class="f">Subject<select id="as">${ASUBS.map(k=>`<option value="${k}">${SUB[k].n}</option>`).join('')}</select></label><label class="f">Date<input type="date" id="ad" value="${ymd(new Date(Date.now()+7*864e5))}"></label></div>
     <div class="row" style="margin-top:12px"><button class="btn" id="aa">Add</button></div><div class="col" id="al" style="margin-top:12px"></div>`,
   ()=>`<h2>Choose your look</h2><p class="mute" style="margin:10px 0 16px">Change it any time in your profile.</p><div class="skins" id="sk">${SKINS.map(s=>skinBtn(s,D.skin===s[0])).join('')}</div>`];
  const draw=()=>{box.innerHTML=`<div class="steps">${steps.map((_,i)=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div><div>${steps[step]()}</div><div class="row" style="margin-top:26px">${step?'<button class="btn ghost" id="b">Back</button>':''}<span class="sp"></span><button class="btn pri lg" id="f">${step===steps.length-1?'Start learning':'Continue'}</button></div>`;
    if(step===0){const n=$('#n',box);n.value=D.nick;n.oninput=()=>D.nick=n.value.trim().slice(0,40);COLORS.slice(0,6).forEach(c=>{const b=H(`<button type="button" class="sw ${D.color===c?'on':''}" style="background:${c}" aria-label="Colour ${c}"></button>`);b.onclick=()=>{D.color=c;$$('#c .sw',box).forEach(x=>x.classList.toggle('on',x===b))};$('#c',box).appendChild(b)});n.focus()}
    if(step===1)$$('.seg',box).forEach(g=>$$('button',g).forEach(b=>b.onclick=()=>{D.self[g.dataset.k]=b.dataset.v;$$('button',g).forEach(x=>x.classList.toggle('on',x===b))}));
    if(step===2)$$('#i .chip',box).forEach(b=>b.onclick=()=>{const k=b.dataset.k;D.interests=D.interests.includes(k)?D.interests.filter(x=>x!==k):[...D.interests,k];b.classList.toggle('on')});
    if(step===3){const list=()=>{$('#al',box).innerHTML=D.assess.map((a,i)=>`<div class="as" style="--c:${cv(a.sub)};padding:10px 14px"><span class="typ">${a.type}</span><b class="sp">${SUB[a.sub].n}</b><span class="small mute">${fmtDate(a.date)}</span><button type="button" class="btn sm ghost" data-i="${i}" aria-label="Remove">✕</button></div>`).join('');$$('#al [data-i]',box).forEach(b=>b.onclick=()=>{D.assess.splice(+b.dataset.i,1);list()})};list();
      $('#aa',box).onclick=()=>{D.assess.push({id:Math.random().toString(36).slice(2,9),type:$('#at',box).value,sub:$('#as',box).value,date:$('#ad',box).value||today(),title:'',topics:[]});list()}}
    if(step===4)$$('#sk .skin',box).forEach(b=>b.onclick=()=>{D.skin=b.dataset.k;S.settings.skin=D.skin;applyLook();$$('#sk .skin',box).forEach(x=>x.classList.toggle('on',x===b))});
    if($('#b',box))$('#b',box).onclick=()=>{step--;draw()};
    $('#f',box).onclick=()=>{if(step<steps.length-1){step++;draw();return}
      pv&&pv.destroy();Object.assign(S,{nick:D.nick||'Student',color:D.color,self:D.self,interests:D.interests,setup:true});S.settings.skin=D.skin;S.assess=S.assess.concat(D.assess);S.stats.planned=(S.stats.planned||0)+D.assess.length;
      applyLook();shell();location.hash='home';route();gain(50);confetti();toast('You’re all set','+50 XP for setting up. Your first reel is waiting.')}};
  draw()}

/* ---------------- boot ---------------- */
function boot2(){applyLook();if(!S.setup){onboard();return}shell();route();checkBadges();watchProfiles();publish()}
(async()=>{document.body.innerHTML='<div class="loading"><div class="col" style="align-items:center;gap:14px"><div class="skel" style="width:64px;height:64px;border-radius:20px"></div><div class="skel" style="width:180px;height:14px"></div><p class="small mute">Loading Studee…</p></div></div>';
  await initStore();boot2()})();
}
