/* Studee animation engine: core + maths scenes */
(function(){
const SR=window.SR=window.SR||{};
const W=SR.W={};
const NS='http://www.w3.org/2000/svg';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
SR.RM=RM;
const css=`.sr-draw{stroke-dasharray:1;stroke-dashoffset:1;animation:srDraw 1.2s cubic-bezier(.22,1,.36,1) forwards;animation-delay:var(--dl,0s)}
@keyframes srDraw{to{stroke-dashoffset:0}}
.sr-pop{transform-box:fill-box;transform-origin:center;animation:srPop .7s cubic-bezier(.34,1.56,.64,1) both;animation-delay:var(--dl,0s)}
@keyframes srPop{from{transform:scale(0);opacity:0}}
.sr-fade{animation:srFade .9s ease both;animation-delay:var(--dl,0s)}
@keyframes srFade{from{opacity:0}}
.sr-up{animation:srUp .8s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--dl,0s)}
@keyframes srUp{from{opacity:0;transform:translateY(16px)}}
.sr-float{animation:srFloat 5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes srFloat{to{transform:translate(3px,-4px) rotate(3deg)}}
.sr-pulse{animation:srPulse 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes srPulse{50%{transform:scale(1.35);opacity:.5}}
.sr-spin{animation:srSpin 2.4s linear infinite;transform-box:fill-box;transform-origin:center}
@keyframes srSpin{to{transform:rotate(360deg)}}
.sr-flow{stroke-dasharray:5 9;animation:srFlow .9s linear infinite}
@keyframes srFlow{to{stroke-dashoffset:-14}}
.sr-hit{cursor:pointer}.sr-hit:hover{filter:brightness(1.25)}
.sr-drag{cursor:grab}.sr-drag:active{cursor:grabbing}`;
const stl=document.createElement('style');stl.textContent=css;document.head.appendChild(stl);

const r2=v=>Math.round(v*100)/100;
SR.r2=r2;
SR.fmtN=v=>{v=r2(v);return (v<0?'−':'')+Math.abs(v)};
SR.lerp=(a,b,t)=>a+(b-a)*t;
SR.ease=t=>1-Math.pow(1-t,3);
SR.clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
SR.rng=seed=>{let s=seed>>>0||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return ((s>>>0)%1e6)/1e6}};

SR.mount=function(scene,ctrls,sc,col){
  let rafs=[],timers=[],offs=[],lastW=-1,first=true,t0,ctl={},btns={};const lis=[];const fire=()=>lis.forEach(f=>{try{f(st)}catch(e){}});
  const st=Object.assign({},sc);
  if(!ctrls)ctrls=document.createElement('div');
  function stop(){rafs.forEach(cancelAnimationFrame);rafs=[];timers.forEach(clearTimeout);timers=[];offs.forEach(f=>f());offs=[]}
  function build(){
    stop();scene.innerHTML='';ctrls.innerHTML='';ctl={};btns={};
    const w=Math.max(260,scene.clientWidth||600),h=Math.max(180,scene.clientHeight||360);lastW=scene.clientWidth;
    const c={scene,ctrls,col:col||'#95FF50',st,W:w,H:h,get first(){return first},mini:!!st.mini,
      svg(){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.setAttribute('width',w);s.setAttribute('height',h);scene.appendChild(s);return s},
      canvas(){const cv=document.createElement('canvas');const d=Math.min(2,devicePixelRatio||1);cv.width=w*d;cv.height=h*d;scene.appendChild(cv);const x=cv.getContext('2d');x.scale(d,d);cv.ctx=x;return cv},
      loop(fn){let last=performance.now();const tick=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;if(fn(dt,now)!==false){rafs.push(requestAnimationFrame(tick))}};rafs.push(requestAnimationFrame(tick))},
      later(fn,ms){timers.push(setTimeout(fn,ms))},
      on(t,e,f,o){t.addEventListener(e,f,o);offs.push(()=>t.removeEventListener(e,f,o))},
      tween(ms,fn,done){const s=performance.now();const tick=now=>{let k=Math.min(1,(now-s)/(RM?1:ms));fn(SR.ease(k),k);if(k<1)rafs.push(requestAnimationFrame(tick));else done&&done()};rafs.push(requestAnimationFrame(tick))},
      slider(key,label,min,max,step,fmt,cb){
        const d=document.createElement('label');d.className='ctrl';
        const top=document.createElement('span');const b=document.createElement('b');
        const inp=document.createElement('input');inp.type='range';inp.min=min;inp.max=max;inp.step=step;inp.value=st[key];inp.style.setProperty('--c',c.col);
        const upd=()=>{top.textContent=label+' ';b.textContent=fmt?fmt(st[key]):SR.fmtN(st[key]);top.appendChild(b);inp.style.setProperty('--p',((st[key]-min)/(max-min)*100)+'%')};
        inp.oninput=()=>{st[key]=+inp.value;upd();cb&&cb();fire()};upd();ctl[key]=v=>{st[key]=v;inp.value=v;upd();cb&&cb()};d.append(top,inp);ctrls.appendChild(d);return inp},
      seg(key,label,opts,cb){
        const d=document.createElement('div');d.className='ctrl';const t=document.createElement('span');t.textContent=label;
        const g=document.createElement('div');g.className='seg';g.style.setProperty('--c',c.col);g.style.marginLeft='0';g.style.alignSelf='flex-start';g.style.flexWrap='wrap';
        opts.forEach(([v,txt])=>{const bt=document.createElement('button');bt.type='button';bt.textContent=txt;if(st[key]===v)bt.classList.add('on');
          bt.onclick=()=>{st[key]=v;[...g.children].forEach(x=>x.classList.toggle('on',x===bt));cb&&cb();fire()};g.appendChild(bt)});ctl[key]=v=>{const i=opts.findIndex(o=>o[0]===v);if(i>=0)g.children[i].onclick()};
        if(label)d.appendChild(t);d.appendChild(g);ctrls.appendChild(d);return g},
      btn(txt,cb,pri){const bt=document.createElement('button');bt.type='button';bt.className='btn sm'+(pri?' pri':'');bt.textContent=txt;bt.onclick=e=>{cb(e);st._pressed=(st._pressed||0)+1;st._last=txt;fire()};btns[txt]=bt;bt.style.alignSelf='flex-end';ctrls.appendChild(bt);return bt},
      hint(t){if(c.mini)return;const d=document.createElement('div');d.className='hint';d.textContent=t;scene.appendChild(d)},
      rebuild:build
    };
    const fn=W[st.type];
    if(fn){try{fn(c,st)}catch(e){console.error('scene',st.type,e);scene.textContent=''}}
    first=false;
  }
  build();
  const pu=()=>setTimeout(fire,90);scene.addEventListener('pointerup',pu);scene.addEventListener('click',pu);
  const ro=new ResizeObserver(()=>{if(Math.abs(scene.clientWidth-lastW)>4){clearTimeout(t0);t0=setTimeout(build,160)}});ro.observe(scene);
  return{destroy(){stop();ro.disconnect();clearTimeout(t0);scene.removeEventListener('pointerup',pu);scene.removeEventListener('click',pu)},st,ctrls,rebuild:build,
    has:k=>!!ctl[k],
    set(k,v){if(ctl[k])ctl[k](v);else{st[k]=v;build()}},
    setMany(o){let need=false;for(const k in o){if(ctl[k])ctl[k](o[k]);else{st[k]=o[k];need=true}}if(need)build()},
    press(txt){const b=btns[txt]||Object.entries(btns).find(([k])=>k.toLowerCase().includes(String(txt).toLowerCase()))?.[1];if(b)b.click()},
    listen(f){lis.push(f);return()=>{const i=lis.indexOf(f);if(i>=0)lis.splice(i,1)}}};
};

/* tiny svg helpers */
SR.esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const T=(x,y,t,cls,extra)=>`<text x="${x}" y="${y}" class="lbl ${cls||''}" ${extra||''}>${t}</text>`;
SR.T=T;
const A=(c,f)=>c.first&&!c.mini?f:'';
SR.A=A;
function drag(c,svg,getPts,onMove){
  let id=null;
  const pt=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)*c.W/r.width,(e.clientY-r.top)*c.H/r.height]};
  c.on(svg,'pointerdown',e=>{const[px,py]=pt(e);let best=null,bd=30;getPts().forEach(p=>{const d=Math.hypot(p.px-px,p.py-py);if(d<bd){bd=d;best=p.id}});if(best!=null){id=best;svg.setPointerCapture(e.pointerId);e.preventDefault()}});
  c.on(svg,'pointermove',e=>{if(id==null)return;const[px,py]=pt(e);onMove(id,px,py)});
  c.on(svg,'pointerup',()=>id=null);c.on(svg,'pointercancel',()=>id=null);
  svg.style.touchAction='none';
}
SR.drag=drag;

/* ===== Cartesian plane ===== */
function fmtLine(m,k){m=r2(m);k=r2(k);let s='y = ';
  if(m===0)return s+SR.fmtN(k);
  s+=(m===1?'':m===-1?'−':SR.fmtN(m))+'x';
  if(k)s+=(k>0?' + ':' − ')+Math.abs(k);return s}
SR.fmtLine=fmtLine;
W.plane=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,pad=c.mini?6:16;
  let[x0,x1,y0,y1]=o.range||[-6,6,-5,5];
  const s=Math.min((w-2*pad)/(x1-x0),(h-2*pad)/(y1-y0));
  const cx=(x0+x1)/2,cy=(y0+y1)/2,hx=(w-2*pad)/s/2,hy=(h-2*pad)/s/2;
  x0=cx-hx;x1=cx+hx;y0=cy-hy;y1=cy+hy;
  const X=x=>pad+(x-x0)*s,Y=y=>h-pad-(y-y0)*s,IX=p=>(p-pad)/s+x0,IY=p=>(h-pad-p)/s+y0;
  const step=s<14?5:s<26?2:1,col=c.col;
  const snap=v=>Math.round(v/(o.snap||1))*(o.snap||1);
  function grid(){let g='';
    for(let x=Math.ceil(x0);x<=x1;x++){g+=`<line x1="${X(x)}" x2="${X(x)}" y1="0" y2="${h}" stroke="rgba(255,255,255,${x%step?0.03:0.07})"/>`}
    for(let y=Math.ceil(y0);y<=y1;y++){g+=`<line y1="${Y(y)}" y2="${Y(y)}" x1="0" x2="${w}" stroke="rgba(255,255,255,${y%step?0.03:0.07})"/>`}
    const ax=SR.clamp(X(0),2,w-2),ay=SR.clamp(Y(0),2,h-2);
    g+=`<line x1="0" x2="${w}" y1="${ay}" y2="${ay}" stroke="rgba(255,255,255,.4)"/><line y1="0" y2="${h}" x1="${ax}" x2="${ax}" stroke="rgba(255,255,255,.4)"/>`;
    if(!c.mini||s>22){for(let x=Math.ceil(x0/step)*step;x<=x1;x+=step)if(x)g+=T(X(x),SR.clamp(ay+15,12,h-4),SR.fmtN(x),'m','text-anchor="middle" style="font-size:11px"');
    for(let y=Math.ceil(y0/step)*step;y<=y1;y+=step)if(y)g+=T(SR.clamp(ax-6,22,w),Y(y)+4,SR.fmtN(y),'m','text-anchor="end" style="font-size:11px"');}
    g+=T(w-14,ay-8,'x','m')+T(ax+8,14,'y','m');return g}
  const ln=(m,k,cl,extra)=>`<line x1="${X(x0)}" y1="${Y(m*x0+k)}" x2="${X(x1)}" y2="${Y(m*x1+k)}" stroke="${cl}" stroke-width="3" stroke-linecap="round" pathLength="1" ${extra||''}/>`;
  const dot=(x,y,cl,r,cls)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="${r||7}" fill="${cl}" stroke="#050505" stroke-width="2" class="${cls||''}"/>`;
  const tag=(x,y,t,cl,dx,dy)=>{const px=SR.clamp(X(x)+(dx||10),4,w-8*t.length-10),py=SR.clamp(Y(y)+(dy||-12),18,h-8);return `<rect x="${px-6}" y="${py-15}" width="${t.length*7.6+12}" height="22" rx="7" fill="rgba(5,5,5,.78)" stroke="${cl}" stroke-opacity=".5"/>`+T(px,py,t,'','fill="'+cl+'"')};
  const box=(lines,cl)=>{if(c.mini)return'';const wd=Math.max(...lines.map(l=>l.length))*8.2+24;let g=`<g class="${A(c,'sr-fade')}" style="--dl:.4s"><rect x="${w-wd-12}" y="${h-lines.length*24-22}" width="${wd}" height="${lines.length*24+12}" rx="12" fill="rgba(5,5,5,.8)" stroke="rgba(255,255,255,.12)"/>`;lines.forEach((l,i)=>g+=T(w-wd,h-lines.length*24+i*24-2,l,i?'m':'b','fill="'+(i?'#cfcfd6':cl)+'"'));return g+'</g>'};
  const m=o.mode||'line';
  let P=o.pts?o.pts.map(p=>({...p})):[{id:'A',x:-3,y:-2},{id:'B',x:3,y:2}];
  o._P=P;
  function render(){let g=grid();
    if(m==='line'||m==='std'){let M,K,vert=null,lab;
      if(m==='std'){const a=o.a,b=o.b,d=o.d;if(b===0){vert=a?-d/a:0}else{M=-a/b;K=-d/b}
        lab=[`${SR.fmtN(a)}x ${b<0?'−':'+'} ${Math.abs(b)}y ${d<0?'−':'+'} ${Math.abs(d)} = 0`,vert!=null?`x = ${SR.fmtN(vert)} (vertical line)`:`→ ${fmtLine(M,K)}`,vert!=null?'gradient undefined':`gradient ${SR.fmtN(M)}, y-intercept ${SR.fmtN(K)}`]}
      else{M=o.m;K=o.c;lab=[fmtLine(M,K),`gradient m = ${SR.fmtN(M)}`,`y-intercept c = ${SR.fmtN(K)}`]}
      (o.ghost||[]).forEach(gl=>g+=ln(gl[0],gl[1],'rgba(255,255,255,.18)','stroke-dasharray="4 6"'));
      if(vert!=null)g+=`<line x1="${X(vert)}" x2="${X(vert)}" y1="0" y2="${h}" stroke="${col}" stroke-width="3"/>`;
      else{g+=ln(M,K,col,`class="${A(c,'sr-draw')}" style="filter:drop-shadow(0 0 8px ${col}88)"`);
        if(o.tri!==false&&M!==0){const tx=SR.clamp(1,x0+1,x1-2);const y1_=M*tx+K,y2_=M*(tx+1)+K;
          g+=`<path d="M${X(tx)} ${Y(y1_)} H${X(tx+1)} V${Y(y2_)}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 4" class="${A(c,'sr-fade')}" style="--dl:.8s"/>`+T(X(tx+.5),Y(y1_)+(M>0?18:-8),'run 1','m','text-anchor="middle"')+T(X(tx+1)+8,Y((y1_+y2_)/2)+4,'rise '+SR.fmtN(M),'','fill="#fff"')}
        g+=dot(0,K,'#fff',7,A(c,'sr-pop'))+tag(0,K,`(0, ${SR.fmtN(K)})`,'#fff',12,-10)}
      g+=box(lab,col)}
    if(m==='sim'){const{m1,c1,m2,c2}=o;g+=ln(m1,c1,col,`class="${A(c,'sr-draw')}"`)+ln(m2,c2,'#B48CFF',`class="${A(c,'sr-draw')}" style="--dl:.3s"`);
      let lab=[fmtLine(m1,c1),fmtLine(m2,c2)];
      if(m1!==m2){const x=(c2-c1)/(m1-m2),y=m1*x+c1;g+=`<circle cx="${X(x)}" cy="${Y(y)}" r="16" fill="none" stroke="#fff" class="sr-pulse"/>`+dot(x,y,'#fff',8,A(c,'sr-pop'))+tag(x,y,`(${SR.fmtN(x)}, ${SR.fmtN(y)})`,'#fff');lab.push(`meet at x = ${SR.fmtN(x)}, y = ${SR.fmtN(y)}`)}
      else lab.push(c1===c2?'same line: infinite solutions':'parallel: no solution');
      g+=box(lab,col)}
    if(m==='region'){const{m:M,c:K,op}=o;const up=op==='>'||op==='≥';const yl=up?y1+5:y0-5;
      g+=`<path d="M${X(x0)} ${Y(M*x0+K)} L${X(x1)} ${Y(M*x1+K)} L${X(x1)} ${Y(yl)} L${X(x0)} ${Y(yl)}Z" fill="${col}" fill-opacity=".16" class="${A(c,'sr-fade')}"/>`;
      g+=ln(M,K,col,(op==='>'||op==='<')?'stroke-dasharray="10 8"':'');
      const p=P[0],ok=op==='>'?p.y>M*p.x+K:op==='≥'?p.y>=M*p.x+K:op==='<'?p.y<M*p.x+K:p.y<=M*p.x+K;
      g+=dot(p.x,p.y,ok?'#95FF50':'#ff6b6b',9,'sr-drag')+tag(p.x,p.y,`(${p.x}, ${p.y}) ${ok?'✓ works':'✗ fails'}`,ok?'#95FF50':'#ff6b6b');
      g+=box([`y ${op} ${fmtLine(M,K).slice(4)}`,(op==='>'||op==='<')?'dashed: line not included':'solid: line included','drag the dot to test points'],col)}
    if(m==='pts'||m==='pp'||m==='short'){const[a,b]=P;
      if(m==='pts'){const sh=o.show||'dist';
        if(sh==='plot'){const p=a;const q=p.x>0&&p.y>0?'Quadrant I':p.x<0&&p.y>0?'Quadrant II':p.x<0&&p.y<0?'Quadrant III':p.x>0&&p.y<0?'Quadrant IV':'on an axis';
          g+=`<path d="M${X(0)} ${Y(0)} H${X(p.x)} V${Y(p.y)}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="5 5"/>`+T(X(p.x/2),Y(0)+(p.y>=0?18:-8),`${SR.fmtN(p.x)} across`,'','text-anchor="middle" fill="'+col+'"')+T(X(p.x)+8,Y(p.y/2),`${SR.fmtN(p.y)} up`,'','fill="'+col+'"');
          g+=dot(p.x,p.y,col,10,'sr-drag')+tag(p.x,p.y,`(${p.x}, ${p.y})`,col);g+=box([`(${p.x}, ${p.y})`,'x first (across), y second (up)',q],col)}
        else{const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
          g+=`<line x1="${X(a.x)}" y1="${Y(a.y)}" x2="${X(b.x)}" y2="${Y(b.y)}" stroke="${col}" stroke-width="3" pathLength="1" class="${A(c,'sr-draw')}"/>`;
          if(sh==='dist'){g+=`<path d="M${X(a.x)} ${Y(a.y)} H${X(b.x)} V${Y(b.y)}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-dasharray="5 5"/>`+T(X((a.x+b.x)/2),Y(a.y)+(dy>=0?18:-8),'Δx = '+SR.fmtN(dx),'m','text-anchor="middle"')+T(X(b.x)+8,Y((a.y+b.y)/2),'Δy = '+SR.fmtN(dy),'m');
            g+=box([`d = √(${SR.fmtN(dx)}² + ${SR.fmtN(dy)}²)`,`d = √${r2(dx*dx+dy*dy)} = ${r2(d)}`,'Pythagoras on the grid'],col)}
          if(sh==='mid'){const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;g+=dot(mx,my,'#fff',8,'sr-pulse')+tag(mx,my,`M(${SR.fmtN(mx)}, ${SR.fmtN(my)})`,'#fff',12,18);g+=box([`M = ((${a.x} + ${b.x})/2, (${a.y} + ${b.y})/2)`,`M = (${SR.fmtN(mx)}, ${SR.fmtN(my)})`,'average the x’s, average the y’s'],col)}
          if(sh==='grad'){g+=`<path d="M${X(a.x)} ${Y(a.y)} H${X(b.x)} V${Y(b.y)}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-dasharray="5 5"/>`;g+=box([dx?`m = ${SR.fmtN(dy)} / ${SR.fmtN(dx)} = ${SR.fmtN(dy/dx)}`:'m undefined (vertical)','gradient = rise ÷ run',dy/dx>0?'uphill ↗ positive':dy/dx<0?'downhill ↘ negative':dx?'flat: zero':''],col)}
          g+=dot(a.x,a.y,col,9,'sr-drag')+tag(a.x,a.y,`A(${a.x}, ${a.y})`,col)+dot(b.x,b.y,'#B48CFF',9,'sr-drag')+tag(b.x,b.y,`B(${b.x}, ${b.y})`,'#B48CFF')}}
      if(m==='pp'){const C=P[2];const dx=b.x-a.x,dy=b.y-a.y;
        if(dx===0){g+=`<line x1="${X(a.x)}" x2="${X(a.x)}" y1="0" y2="${h}" stroke="${col}" stroke-width="3"/>`;g+=box(['make A→B not vertical'],col)}else{
        const m1=dy/dx,m2=o.rel==='par'?m1:(m1===0?null:-1/m1);g+=ln(m1,a.y-m1*a.x,col);
        if(m2===null)g+=`<line x1="${X(C.x)}" x2="${X(C.x)}" y1="0" y2="${h}" stroke="#B48CFF" stroke-width="3"/>`;else g+=ln(m2,C.y-m2*C.x,'#B48CFF');
        g+=dot(a.x,a.y,col,8,'sr-drag')+dot(b.x,b.y,col,8,'sr-drag')+dot(C.x,C.y,'#B48CFF',9,'sr-drag')+tag(C.x,C.y,'C','#B48CFF');
        g+=box(o.rel==='par'?[`m₁ = ${SR.fmtN(m1)}, m₂ = ${SR.fmtN(m1)}`,'parallel: same gradient','they never meet']:[`m₁ = ${SR.fmtN(m1)}, m₂ = ${m2===null?'undefined':SR.fmtN(m2)}`,m2===null?'flat ⟂ vertical':`m₁ × m₂ = ${SR.fmtN(m1*m2)}`,'perpendicular: negative reciprocal'],col)}}
      if(m==='short'){const M=o.m,K=o.c,p=a;const fx=(p.x+M*(p.y-K))/(1+M*M),fy=M*fx+K,d=Math.abs(M*p.x-p.y+K)/Math.sqrt(M*M+1);
        g+=ln(M,K,col);[-3,3,5].forEach(off=>{const qx=fx+off,qy=M*qx+K;g+=`<line x1="${X(p.x)}" y1="${Y(p.y)}" x2="${X(qx)}" y2="${Y(qy)}" stroke="rgba(255,255,255,.25)" stroke-dasharray="4 5"/>`+T(X(qx)+6,Y(qy)-6,r2(Math.hypot(p.x-qx,p.y-qy))+'','m')});
        g+=`<line x1="${X(p.x)}" y1="${Y(p.y)}" x2="${X(fx)}" y2="${Y(fy)}" stroke="#fff" stroke-width="3"/>`;
        const ang=Math.atan(M),u=10/s;g+=`<path d="M${X(fx+Math.cos(ang)*u)} ${Y(fy+Math.sin(ang)*u)} l${(-Math.sin(ang)*10)} ${(-Math.cos(ang)*10)} l${-Math.cos(ang)*10} ${Math.sin(ang)*10}" fill="none" stroke="#fff" stroke-width="1.5"/>`;
        g+=dot(fx,fy,'#fff',6)+dot(p.x,p.y,'#B48CFF',10,'sr-drag')+tag(p.x,p.y,`P(${p.x}, ${p.y})`,'#B48CFF');
        g+=box([`shortest = ${r2(d)} (the ⟂ one)`,`|m·x − y + c| ÷ √(m² + 1)`,'grey lines are all longer'],col)}}
    svg.innerHTML=g}
  if(['region','pts','pp','short'].includes(m))drag(c,svg,()=>P.map((p,i)=>({id:i,px:X(p.x),py:Y(p.y)})),(i,px,py)=>{const nx=snap(SR.clamp(IX(px),Math.ceil(x0),Math.floor(x1))),ny=snap(SR.clamp(IY(py),Math.ceil(y0),Math.floor(y1)));if(nx!==P[i].x||ny!==P[i].y){P[i].x=nx;P[i].y=ny;o.pts=P;render()}});
  if(!c.mini){
    if(m==='line'&&o.ctl!==false){c.slider('m','gradient m',-4,4,.5,null,render);c.slider('c','intercept c',-5,5,1,null,render)}
    if(m==='std'){c.slider('a','a',-5,5,1,null,render);c.slider('b','b',-5,5,1,null,render);c.slider('d','d',-8,8,1,null,render)}
    if(m==='sim'){c.slider('m1','line 1 gradient',-3,3,.5,null,render);c.slider('c1','line 1 intercept',-5,5,1,null,render);c.slider('m2','line 2 gradient',-3,3,.5,null,render);c.slider('c2','line 2 intercept',-5,5,1,null,render)}
    if(m==='region'){c.seg('op','sign',[['>','>'],['≥','≥'],['<','<'],['≤','≤']],render);c.slider('m','gradient',-3,3,.5,null,render);c.slider('c','intercept',-4,4,1,null,render)}
    if(m==='pp')c.seg('rel','show',[['par','parallel'],['perp','perpendicular']],render);
    if(m==='short'){c.slider('m','line gradient',-3,3,.5,null,render);c.slider('c','line intercept',-4,4,1,null,render)}
    if(['region','pts','pp','short'].includes(m))c.hint('drag the dots');
  }
  render();
};

/* ===== Number line (inequalities) ===== */
W.numline=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;const lo=-10,hi=10,pad=30,X=v=>pad+(v-lo)/(hi-lo)*(w-2*pad),y=h*.52;let ball=lo;
  function sat(v){const{a,b,ia,ib,mode}=o;const ga=ia?v>=a:v>a,lb=ib?v<=b:v<b;if(mode==='gt')return ga;if(mode==='lt')return lb;if(mode==='and')return ga&&lb;return (ib?v<=a:v<a)||(ia?v>=b:v>b)}
  function words(){const{a,b,ia,ib,mode}=o;const A_=SR.fmtN(a),B_=SR.fmtN(b);
    if(mode==='gt')return[`x ${ia?'≥':'>'} ${A_}`,`[${A_}, ∞)`.replace('[',ia?'[':'(')];
    if(mode==='lt')return[`x ${ib?'≤':'<'} ${B_}`,`(−∞, ${B_}${ib?']':')'}`];
    if(mode==='and')return[`${A_} ${ia?'≤':'<'} x ${ib?'≤':'<'} ${B_}`,`${ia?'[':'('}${A_}, ${B_}${ib?']':')'}`];
    return[`x ${ib?'≤':'<'} ${A_}  or  x ${ia?'≥':'>'} ${B_}`,`(−∞, ${A_}${ib?']':')'} ∪ ${ia?'[':'('}${B_}, ∞)`]}
  function render(){const{a,b,ia,ib,mode}=o;let g='';
    g+=`<line x1="${pad-14}" x2="${w-pad+14}" y1="${y}" y2="${y}" stroke="rgba(255,255,255,.5)" stroke-width="2"/><path d="M${w-pad+14} ${y-6} l10 6 l-10 6" fill="rgba(255,255,255,.5)"/><path d="M${pad-14} ${y-6} l-10 6 l10 6" fill="rgba(255,255,255,.5)"/>`;
    const st_=w<520?5:2;for(let v=lo;v<=hi;v++){g+=`<line x1="${X(v)}" x2="${X(v)}" y1="${y-(v%st_?4:8)}" y2="${y+(v%st_?4:8)}" stroke="rgba(255,255,255,.4)"/>`;if(v%st_===0)g+=T(X(v),y+28,SR.fmtN(v),'m','text-anchor="middle"')}
    const seg=(f,t)=>`<line x1="${X(f)}" x2="${X(t)}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="8" stroke-linecap="round" pathLength="1" class="${A(c,'sr-draw')}" style="filter:drop-shadow(0 0 8px ${col})"/>`;
    const end=(v,closed)=>`<circle cx="${X(v)}" cy="${y}" r="9" fill="${closed?col:'#08080b'}" stroke="${col}" stroke-width="3" class="${A(c,'sr-pop')}"/>`;
    if(mode==='gt')g+=seg(a,hi+.6)+end(a,ia);if(mode==='lt')g+=seg(lo-.6,b)+end(b,ib);
    if(mode==='and')g+=seg(a,b)+end(a,ia)+end(b,ib);if(mode==='or')g+=seg(lo-.6,a)+seg(b,hi+.6)+end(a,ib)+end(b,ia);
    const ok=sat(ball);g+=`<g transform="translate(${X(ball)},${y-46})"><circle r="13" fill="${ok?col:'#ff6b6b'}" opacity=".9"/><text class="lbl" text-anchor="middle" y="5" fill="#050505" style="font-size:12px">${Math.round(ball)}</text><path d="M-5 14 L0 22 L5 14Z" fill="${ok?col:'#ff6b6b'}"/></g>`;
    const [ineq,iv]=words();g+=T(w/2,y-86,ineq,'big','text-anchor="middle" fill="'+col+'"')+T(w/2,y+66,'interval notation: '+iv,'b','text-anchor="middle"')+T(w/2,y+90,'● filled = included   ○ open = not included','m','text-anchor="middle"');
    svg.innerHTML=g}
  if(!c.mini){c.seg('mode','type',[['gt','x > a'],['lt','x < b'],['and','double'],['or','compound “or”']],render);c.slider('a','a',-9,9,1,null,()=>{if(o.mode!=='gt'&&o.mode!=='lt'&&o.a>=o.b)o.b=o.a+1;render()});c.slider('b','b',-9,9,1,null,()=>{if(o.mode!=='gt'&&o.mode!=='lt'&&o.b<=o.a)o.a=o.b-1;render()});
    c.seg('ia','a end',[[true,'● incl.'],[false,'○ excl.']],render);c.seg('ib','b end',[[true,'● incl.'],[false,'○ excl.']],render)}
  let dir=1;render();if(!RM)c.loop(dt=>{ball+=dir*dt*3;if(ball>hi){ball=hi;dir=-1}if(ball<lo){ball=lo;dir=1}render()});
};

/* ===== Sequences & series ===== */
W.seq=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;
  function terms(){const n=c.mini?5:Math.max(4,Math.min(7,Math.floor((w-40)/86)));const t=[];
    for(let i=1;i<=n;i++){if(o.mode==='geo')t.push(o.a*Math.pow(o.r,i-1));else if(o.mode==='quad')t.push(o.qa*i*i+o.qb*i+o.qc);else t.push(o.a+(i-1)*o.d)}return t}
  function render(){const t=terms(),n=t.length,gap=(w-40)/n,tw=Math.min(74,gap-12),y=c.mini?h*.3:h*.26;let g='';
    t.forEach((v,i)=>{const x=20+gap*i+gap/2;g+=`<g class="${A(c,'sr-pop')}" style="--dl:${i*.12}s"><rect x="${x-tw/2}" y="${y-28}" width="${tw}" height="56" rx="14" fill="${i?'#15151c':col}" stroke="${col}" stroke-opacity=".6"/>`+T(x,y+7,SR.fmtN(v),'big',`text-anchor="middle" fill="${i?'#fff':'#050505'}" style="font-size:${String(r2(v)).length>4?15:20}px"`)+T(x,y-36,'T'+(i+1),'m','text-anchor="middle"')+'</g>'});
    const diffRow=(arr,yy,lbl,cl,dl)=>{arr.forEach((d,i)=>{const x=20+gap*(i+1)+(lbl?gap*(lbl-1)/2:0);g+=`<g class="${A(c,'sr-up')}" style="--dl:${dl+i*.1}s"><path d="M${x-gap/2+10} ${yy-24} Q${x} ${yy-2} ${x+gap/2-10} ${yy-24}" fill="none" stroke="${cl}" stroke-width="2"/>`+T(x,yy+16,d,'b',`text-anchor="middle" fill="${cl}"`)+'</g>'})};
    if(o.mode==='arith'||o.mode==='series'){diffRow(t.slice(1).map((v,i)=>(o.d>=0?'+':'−')+Math.abs(r2(v-t[i]))),y+60,0,col,.6)}
    if(o.mode==='geo'){diffRow(t.slice(1).map(()=>'×'+SR.fmtN(o.r)),y+60,0,col,.6)}
    if(o.mode==='quad'){const d1=t.slice(1).map((v,i)=>v-t[i]);diffRow(d1.map(v=>(v>=0?'+':'−')+Math.abs(r2(v))),y+60,0,'#cfcfd6',.6);const d2=d1.slice(1).map((v,i)=>v-d1[i]);
      d2.forEach((v,i)=>{const x=20+gap*(i+1)+gap;g+=`<g class="${A(c,'sr-up')}" style="--dl:${1.2+i*.1}s"><path d="M${x-gap/2+10} ${y+92} Q${x} ${y+112} ${x+gap/2-10} ${y+92}" fill="none" stroke="${col}" stroke-width="2"/>`+T(x,y+132,(v>=0?'+':'−')+Math.abs(r2(v)),'b',`text-anchor="middle" fill="${col}"`)+'</g>'})}
    if(!c.mini){let f;const a=o.a,d=o.d;
      if(o.mode==='arith')f=[`nth term = a + (n − 1)d = ${SR.fmtN(a)} + (n − 1)×${SR.fmtN(d)}`,`= ${SR.fmtN(d)}n ${a-d<0?'−':'+'} ${Math.abs(r2(a-d))}`,`T₂₀ = ${SR.fmtN(a+19*d)}`];
      if(o.mode==='geo')f=[`nth term = a × r^(n−1) = ${SR.fmtN(a)} × ${SR.fmtN(o.r)}^(n−1)`,o.r>1?'grows faster and faster':o.r>0?'shrinks towards 0':'flips sign each step',`T₁₀ = ${SR.fmtN(a*Math.pow(o.r,9))}`];
      if(o.mode==='quad')f=[`2nd difference = ${SR.fmtN(2*o.qa)} → n² coefficient = ${SR.fmtN(o.qa)}`,`nth term = ${SR.fmtN(o.qa)}n² ${o.qb<0?'−':'+'} ${Math.abs(o.qb)}n ${o.qc<0?'−':'+'} ${Math.abs(o.qc)}`,'constant 2nd difference = quadratic'];
      if(o.mode==='series'){const N=t.length,S=N/2*(2*a+(N-1)*d);f=[`Sₙ = n/2 × (2a + (n − 1)d)`,`S${N} = ${N}/2 × (${SR.fmtN(2*a)} + ${SR.fmtN((N-1)*d)}) = ${SR.fmtN(S)}`,'pair first + last, second + second-last…'];
        const by=h-70,maxv=Math.max(...t.map(Math.abs),1),bh=v=>Math.max(4,Math.abs(v)/maxv*(h*.24));
        t.forEach((v,i)=>{const x=20+gap*i+gap/2;g+=`<rect x="${x-tw/2}" y="${by-bh(v)}" width="${tw}" height="${bh(v)}" rx="6" fill="${col}" opacity=".85" class="${A(c,'sr-up')}" style="--dl:${.9+i*.08}s"/>`;
          const rv=t[t.length-1-i];g+=`<rect x="${x-tw/2}" y="${by-bh(v)-bh(rv)}" width="${tw}" height="${bh(rv)}" rx="6" fill="#B48CFF" opacity=".75" class="${A(c,'sr-up')}" style="--dl:${1.6+i*.08}s"/>`});
        g+=T(20,by+20,'lime = the series, violet = the same series reversed: every column has the same height, so the total is n × (first + last) ÷ 2','m','style="font-size:12px"')}
      f.forEach((l,i)=>g+=T(20,(o.mode==='series'?y+108:h-78)+i*24,l,i?'m':'b',i?'':`fill="${col}"`))}
    svg.innerHTML=g}
  if(!c.mini){if(o.mode==='geo'){c.slider('a','first term a',1,10,1,null,render);c.slider('r','ratio r',-3,3,.5,null,render)}
    else if(o.mode==='quad'){c.slider('qa','n² part',1,3,1,null,render);c.slider('qb','n part',-5,5,1,null,render);c.slider('qc','constant',-5,5,1,null,render)}
    else{c.slider('a','first term a',-10,20,1,null,render);c.slider('d','difference d',-5,8,1,null,render)}}
  render();
};

/* ===== Compound interest / growth ===== */
W.growth=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;
  function render(){const{P,r,n}=o,dep=o.dep;const k=dep?1-r/100:1+r/100;let g='';
    const vals=[...Array(n+1)].map((_,i)=>P*Math.pow(k,i)),simp=[...Array(n+1)].map((_,i)=>P*(1+(dep?-1:1)*r/100*i));
    const mx=Math.max(...vals,...simp)*1.1,left=54,bot=h-(c.mini?24:64),top=c.mini?10:24,bw=(w-left-20)/(n+1);
    for(let i=0;i<=4;i++){const v=mx*i/4,yy=bot-(bot-top)*i/4;g+=`<line x1="${left}" x2="${w-10}" y1="${yy}" y2="${yy}" stroke="rgba(255,255,255,.06)"/>`+T(left-8,yy+4,Math.round(v),'m','text-anchor="end" style="font-size:11px"')}
    vals.forEach((v,i)=>{const x=left+i*bw+bw*.15,hh=(bot-top)*v/mx;g+=`<rect x="${x}" y="${bot-hh}" width="${bw*.7}" height="${hh}" rx="${Math.min(6,bw*.2)}" fill="${col}" opacity="${.45+.55*i/n}" class="${A(c,'sr-up')}" style="--dl:${i*.05}s"/>`;if(bw>26&&(i%Math.ceil(n/10)===0))g+=T(x+bw*.35,bot+16,i,'m','text-anchor="middle" style="font-size:11px"')});
    g+=`<polyline points="${simp.map((v,i)=>`${left+i*bw+bw/2},${bot-(bot-top)*v/mx}`).join(' ')}" fill="none" stroke="#B48CFF" stroke-width="2.5" stroke-dasharray="6 5"/>`;
    if(!c.mini){const A_=vals[n];g+=T(left,top+4,`A = P(1 ${dep?'−':'+'} r/100)ⁿ = ${P}×${r2(k)}^${n} = ${A_.toFixed(2)}`,'b',`fill="${col}"`)+T(left,top+26,`simple interest (violet dashed) would give ${simp[n].toFixed(2)}`,'m')+T(left,bot+40,'years →','m')}
    svg.innerHTML=g}
  if(!c.mini){c.slider('P','starting amount P',100,5000,100,null,render);c.slider('r','rate r %',1,25,1,v=>v+'%',render);c.slider('n','years n',1,30,1,null,render);c.seg('dep','',[[false,'growth'],[true,'depreciation']],render)}
  render();
};

/* ===== Powers / index laws ===== */
W.powers=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;
  function render(){let g='';
    if(o.mode==='ladder'){const ex=[4,3,2,1,0,-1,-2,-3],bw=(w-40)/ex.length,bot=h-80,mxh=h-150;
      ex.forEach((e,i)=>{const v=Math.pow(2,e),hh=Math.max(3,v/16*mxh),x=20+i*bw,on=e===o.e;
        g+=`<rect x="${x+bw*.15}" y="${bot-hh}" width="${bw*.7}" height="${hh}" rx="6" fill="${on?col:'rgba(255,255,255,.18)'}" class="${A(c,'sr-up')}" style="--dl:${i*.08}s"/>`+T(x+bw/2,bot+22,'2'+sup(e),'b',`text-anchor="middle" fill="${on?col:'#fff'}"`)+T(x+bw/2,bot+44,e<0?'1/'+Math.pow(2,-e):v,'m','text-anchor="middle"');
        if(i<ex.length-1&&bw>60)g+=T(x+bw,bot-mxh*.1-10,'÷2','m','text-anchor="middle"')});
      g+=T(20,34,o.e===0?'2⁰ = 1   (anything⁰ = 1)':o.e<0?`2${sup(o.e)} = 1/2${sup(-o.e)} = 1/${Math.pow(2,-o.e)}`:`2${sup(o.e)} = ${Math.pow(2,o.e)}`,'big',`fill="${col}"`)+T(20,58,'each step right divides by 2: that’s why zero and negative powers work','m')}
    else{const{m,n,op}=o,a='a';const bs=Math.min(40,(w-60)/Math.max(m+n,m*n>12?12:m*n,6)),y1=70,y2=140;
      const row=(k,y,cl,start,dl,fade)=>{let s='';for(let i=0;i<k;i++)s+=`<g class="${A(c,'sr-pop')}" style="--dl:${dl+i*.06}s" opacity="${fade&&i<fade?.18:1}"><rect x="${start+i*(bs+6)}" y="${y}" width="${bs}" height="${bs}" rx="9" fill="${cl}"/>${T(start+i*(bs+6)+bs/2,y+bs/2+6,a,'b','text-anchor="middle" fill="#050505"')}</g>`;return s};
      if(op==='mul'){g+=T(20,y1-14,`a${sup(m)}`,'b')+row(m,y1,col,20,0)+T(20,y2-14,`a${sup(n)}`,'b')+row(n,y2,'#B48CFF',20,.3);g+=T(20,h-80,`a${sup(m)} × a${sup(n)} = a${sup(m+n)}`,'big',`fill="${col}"`)+T(20,h-54,`${m} + ${n} = ${m+n} a’s multiplied together: ADD the powers`,'m')}
      if(op==='div'){const k=Math.min(m,n);g+=T(20,y1-14,`a${sup(m)} (top)`,'b')+row(m,y1,col,20,0,k)+T(20,y2-14,`a${sup(n)} (bottom)`,'b')+row(n,y2,'#B48CFF',20,.3,k);g+=T(20,h-80,`a${sup(m)} ÷ a${sup(n)} = a${sup(m-n)}`,'big',`fill="${col}"`)+T(20,h-54,`${k} pairs cancel (faded): SUBTRACT the powers${m-n<0?' → negative power = 1 over':m===n?' → a⁰ = 1':''}`,'m')}
      if(op==='pow'){let s='';for(let j=0;j<n;j++){s+=`<rect x="${14+j*(m*(bs*.6+4)+18)}" y="${y1-8}" width="${m*(bs*.6+4)+6}" height="${bs*.6+16}" rx="12" fill="none" stroke="rgba(255,255,255,.25)" class="${A(c,'sr-fade')}"/>`;for(let i=0;i<m;i++)s+=`<rect x="${20+j*(m*(bs*.6+4)+18)+i*(bs*.6+4)}" y="${y1}" width="${bs*.6}" height="${bs*.6}" rx="6" fill="${j%2?'#B48CFF':col}" class="${A(c,'sr-pop')}" style="--dl:${(j*m+i)*.05}s"/>`}
        g+=s+T(20,y1-18,`(a${sup(m)})${sup(n)}: ${n} groups of ${m}`,'b')+T(20,h-80,`(a${sup(m)})${sup(n)} = a${sup(m*n)}`,'big',`fill="${col}"`)+T(20,h-54,'power of a power: MULTIPLY the powers','m')}}
    svg.innerHTML=g}
  function sup(e){const m={'-':'⁻',0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹'};return String(e).split('').map(ch=>m[ch]||ch).join('')}
  SR.sup=sup;
  if(!c.mini){if(o.mode==='ladder')c.slider('e','power of 2',-3,4,1,null,render);else{c.seg('op','law',[['mul','×'],['div','÷'],['pow','( )ⁿ']],render);c.slider('m','first power',1,6,1,null,render);c.slider('n','second power',1,5,1,null,render)}}
  render();
};

/* ===== Proportion ===== */
W.prop=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col,inv=o.mode==='inverse';
  function render(){const{k,x}=o;let g='';const gw=c.mini?w:w*.55,gx=c.mini?0:w*.45,left=gx+40,bot=h-40,top=24,xr=10,yr=inv?k:k*10;
    const X=v=>left+(gw-60)*v/xr,Y=v=>bot-(bot-top)*Math.min(v,yr)/yr;
    g+=`<line x1="${left}" x2="${left+gw-50}" y1="${bot}" y2="${bot}" stroke="rgba(255,255,255,.4)"/><line x1="${left}" x2="${left}" y1="${top}" y2="${bot}" stroke="rgba(255,255,255,.4)"/>`;
    let pts=[];for(let v=inv?.4:0;v<=xr;v+=.1)pts.push(`${X(v)},${Y(inv?k/v:k*v)}`);
    g+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="3" pathLength="1" class="${A(c,'sr-draw')}"/>`;
    const yv=inv?k/x:k*x;g+=`<path d="M${X(x)} ${bot} V${Y(yv)} H${left}" stroke="#fff" stroke-dasharray="4 4" fill="none" opacity=".6"/><circle cx="${X(x)}" cy="${Y(yv)}" r="8" fill="#fff"/>`;
    g+=T(left+6,top+4,inv?`y = ${k}/x`:`y = ${k}x`,'b',`fill="${col}"`)+T(left+gw-60,bot+22,'x','m');
    if(!c.mini){const L=20,R=w*.42;
      if(inv){g+=T(L,34,`${k} hours of work ÷ ${x} workers`,'b')+T(L,56,`= ${r2(k/x)} hours each`,'big',`fill="${col}"`);const bw=(R-L)/x;for(let i=0;i<x;i++)g+=`<rect x="${L+i*bw+2}" y="80" width="${bw-4}" height="${h-170}" rx="8" fill="${i%2?'#B48CFF':col}" opacity=".85"/>`;g+=T(L,h-62,'double the workers → half the time','m')+T(L,h-40,'x × y stays the same (= k)','m')}
      else{g+=T(L,34,`${x} tickets × $${k}`,'b')+T(L,56,`= $${k*x}`,'big',`fill="${col}"`);const cols=5,s=Math.min(30,(R-L)/cols-6);for(let i=0;i<x;i++)g+=`<rect x="${L+(i%cols)*(s+6)}" y="${80+Math.floor(i/cols)*(s+6)}" width="${s}" height="${s}" rx="7" fill="${col}" class="sr-pop" style="--dl:${i*.03}s"/>`;g+=T(L,h-62,'double the tickets → double the cost','m')+T(L,h-40,'y ÷ x stays the same (= k), line goes through 0','m')}}
    svg.innerHTML=g}
  if(!c.mini){c.slider('k','constant k',2,12,1,null,render);c.slider('x','x',1,10,1,null,render)}
  render();
};

/* ===== Scatter plots ===== */
W.scatter=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;const left=c.mini?14:50,bot=h-(c.mini?14:46),top=c.mini?10:20,right=w-16;
  const X=v=>left+(right-left)*v/10,Y=v=>bot-(bot-top)*v/10,IX=p=>(p-left)/(right-left)*10;let base=null;
  function gen(){const R=SR.rng(o.seed||7);const pts=[];const s=o.s;for(let i=0;i<(c.mini?18:28);i++){const x=.6+R()*8.8;const noise=(R()+R()+R()-1.5)*(1-Math.abs(s))*6;let y=5+s*(x-5)*.9+noise;pts.push([x,SR.clamp(y,.3,9.7)])}return pts}
  function fit(p){const n=p.length,mx=p.reduce((a,q)=>a+q[0],0)/n,my=p.reduce((a,q)=>a+q[1],0)/n;let sxy=0,sxx=0,syy=0;p.forEach(([x,y])=>{sxy+=(x-mx)*(y-my);sxx+=(x-mx)**2;syy+=(y-my)**2});const m=sxy/sxx;return{m,b:my-m*mx,r:sxy/Math.sqrt(sxx*syy||1)}}
  function label(r){const a=Math.abs(r);if(a<.25)return'no correlation';return(a>.75?'strong ':a>.45?'moderate ':'weak ')+(r>0?'positive':'negative')}
  function render(){const p=o.data||gen();const f=fit(p);let g='';
    for(let i=0;i<=10;i+=2)g+=`<line x1="${left}" x2="${right}" y1="${Y(i)}" y2="${Y(i)}" stroke="rgba(255,255,255,.05)"/>`;
    g+=`<line x1="${left}" x2="${right}" y1="${bot}" y2="${bot}" stroke="rgba(255,255,255,.4)"/><line x1="${left}" x2="${left}" y1="${top}" y2="${bot}" stroke="rgba(255,255,255,.4)"/>`;
    if(!c.mini&&o.xl)g+=T(right,bot+30,o.xl+' →','m','text-anchor="end"')+T(left+6,top+12,'↑ '+o.yl,'m');
    p.forEach(([x,y],i)=>g+=`<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${col}" fill-opacity=".85" stroke="#050505" class="${A(c,'sr-pop')}" style="--dl:${i*.03}s"/>`);
    if(o.fit!==false&&Math.abs(f.r)>.15){const y0=f.b,y10=f.m*10+f.b;g+=`<line x1="${X(0)}" y1="${Y(y0)}" x2="${X(10)}" y2="${Y(y10)}" stroke="#fff" stroke-width="2.5" pathLength="1" class="${A(c,'sr-draw')}" style="--dl:1s"/>`;
      if(o.px!=null&&!c.mini){const py=f.m*o.px+f.b,ext=o.px<Math.min(...p.map(q=>q[0]))||o.px>Math.max(...p.map(q=>q[0]));g+=`<path d="M${X(o.px)} ${bot} V${Y(py)} H${left}" stroke="${ext?'#ff6b6b':'#B48CFF'}" stroke-dasharray="5 4" fill="none" stroke-width="2"/><circle cx="${X(o.px)}" cy="${Y(py)}" r="8" fill="${ext?'#ff6b6b':'#B48CFF'}" class="sr-drag"/>`+T(X(o.px)+10,Y(py)-10,`predict ≈ ${r2(py)} ${ext?'(extrapolation: risky!)':'(interpolation: reliable)'}`,'',`fill="${ext?'#ff6b6b':'#B48CFF'}"`)}}
    if(!c.mini)g+=T(left+10,top+34,label(f.r)+`  (r ≈ ${r2(f.r)})`,'b',`fill="${col}"`);
    svg.innerHTML=g}
  if(!c.mini){if(!o.data)c.slider('s','correlation',-1,1,.1,v=>label(v*.95),render);
    if(o.px!=null){drag(c,svg,()=>[{id:0,px:X(o.px),py:bot-40}],(i,px)=>{o.px=r2(SR.clamp(IX(px),0,10));render()});c.hint('drag along the bottom to predict');
      c.on(svg,'pointerdown',e=>{const r=svg.getBoundingClientRect();o.px=r2(SR.clamp(IX((e.clientX-r.left)*w/r.width),0,10));render()})}}
  render();
};

/* Title / idea card: one huge idea at a time. o.k big glyph, o.t line, o.sub small, o.chips [..] */
W.big=function(c,o){const svg=c.svg(),w=c.W,h=c.H,col=c.col,R=SR.rng(7);let g='';
  g+=`<defs><radialGradient id="bgl" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="${col}" stop-opacity=".22"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#bgl)"/>`;
  for(let i=0;i<26;i++){const x=R()*w,y=R()*h,r=R()*2.4+.6;g+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${.15+R()*.35}" class="sr-float" style="animation-delay:${-R()*5}s;animation-duration:${4+R()*5}s"/>`}
  const k=String(o.k||''),fs=Math.min(h*.36,w*.8/Math.max(1.6,k.length*.62));const ty=o.t?h*.47:h*.56;
  if(k)g+=`<text x="${w/2}" y="${ty}" text-anchor="middle" class="sr-pop" style="font:900 ${fs}px Montserrat,Inter,sans-serif;letter-spacing:-.03em" fill="${col}" filter="drop-shadow(0 0 24px ${col}55)">${SR.esc(k)}</text>`;
  if(o.t){const lines=SR.wrap(o.t,Math.max(18,Math.floor(w/17)));lines.forEach((ln,i)=>{g+=`<text x="${w/2}" y="${ty+fs*.32+34+i*32}" text-anchor="middle" class="sr-up" style="--dl:${.25+i*.12}s;font:700 ${Math.min(28,w/22)}px Montserrat,Inter,sans-serif" fill="#f2f2f2">${SR.esc(ln)}</text>`})}
  if(o.chips){const n=o.chips.length,cw=Math.min(150,(w-40)/n-12),y0=h-(o.sub?96:64);o.chips.forEach((t,i)=>{const x=w/2+(i-(n-1)/2)*(cw+12);g+=`<g class="sr-pop" style="--dl:${.4+i*.12}s"><rect x="${x-cw/2}" y="${y0-20}" width="${cw}" height="40" rx="20" fill="${col}" fill-opacity=".14" stroke="${col}" stroke-opacity=".5"/><text x="${x}" y="${y0+6}" text-anchor="middle" style="font:600 ${Math.min(15,cw/9)}px Inter" fill="#f2f2f2">${SR.esc(t)}</text></g>`})}
  if(o.sub)g+=`<text x="${w/2}" y="${h-34}" text-anchor="middle" class="sr-fade" style="--dl:.6s;font:500 15px Inter" fill="#a3a3ad">${SR.esc(o.sub)}</text>`;
  svg.innerHTML=g};
SR.wrap=(t,n)=>{const out=[];let cur='';String(t).split(/\s+/).forEach(wd=>{if((cur+' '+wd).trim().length>n&&cur){out.push(cur);cur=wd}else cur=(cur+' '+wd).trim()});if(cur)out.push(cur);return out};
})();
