/* Studee scenes: physics */
(function(){
const SR=window.SR,W=SR.W,T=SR.T,A=SR.A,r2=SR.r2;
const DEV={bulb:['Filament bulb',10,'light','heat'],led:['LED bulb',40,'light','heat'],kettle:['Electric kettle',90,'thermal (water)','heat to air, sound'],car:['Petrol car',25,'kinetic','heat, sound'],station:['Coal power station',35,'electrical','heat to air & cooling water'],motor:['Electric motor',80,'kinetic','heat, sound']};
SR.DEV=DEV;
W.energy=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;
  if(o.mode==='coaster')return coaster(c,o,svg);
  function render(){const d=DEV[o.dev],eff=o.eff??d[1];let g='';const x0=c.mini?10:30,x1=w*.42,x2=w-(c.mini?10:150),cy=h*.42,tot=Math.min(h*.5,180),uw=tot*eff/100,ww=tot-uw;
    const band=(y1a,y1b,y2a,y2b,cl,dl)=>`<path d="M${x0} ${y1a} H${x1} C${x1+90} ${y1a} ${x2-120} ${y2a} ${x2} ${y2a} V${y2b} C${x2-120} ${y2b} ${x1+90} ${y1b} ${x1} ${y1b} H${x0}Z" fill="${cl}" fill-opacity=".8" class="${A(c,'sr-fade')}" style="--dl:${dl}s"/>`;
    const top=cy-tot/2;g+=band(top,top+uw,top-40,top-40+uw,col,0)+band(top+uw,top+tot,top+uw+60,top+uw+60+ww,'#ff6b4a',.2);
    for(let i=0;i<6;i++){g+=`<path d="M${x0} ${top+uw/2} H${x1} C${x1+90} ${top+uw/2} ${x2-120} ${top-40+uw/2} ${x2} ${top-40+uw/2}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.5" class="sr-flow"/>`;break}
    g+=`<path d="M${x0} ${top+uw+ww/2} H${x1} C${x1+90} ${top+uw+ww/2} ${x2-120} ${top+uw+60+ww/2} ${x2} ${top+uw+60+ww/2}" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.5" class="sr-flow"/>`;
    if(!c.mini){g+=T(x0,top-14,`${d[0]}: 100 J in`,'b')+T(x2+10,top-40+uw/2+5,`${eff} J useful`,'b',`fill="${col}"`)+T(x2+10,top-40+uw/2+24,d[2],'m');
      g+=T(x2+10,top+uw+60+ww/2+5,`${100-eff} J wasted`,'b','fill="#ff6b4a"')+T(x2+10,top+uw+60+ww/2+24,d[3],'m');
      g+=T(x0,h-50,`efficiency = useful ÷ total × 100 = ${eff}%`,'b',`fill="${col}"`)+T(x0,h-26,`energy is conserved: ${eff} + ${100-eff} = 100 J (none is destroyed, it spreads out)`,'m')}
    svg.innerHTML=g}
  if(!c.mini){c.seg('dev','device',Object.keys(DEV).map(k=>[k,DEV[k][0]]),()=>{o.eff=DEV[o.dev][1];c.rebuild()});c.slider('eff','efficiency',5,95,5,v=>v+'%',render)}
  if(o.eff==null)o.eff=DEV[o.dev][1];render();
};
function coaster(c,o,svg){const w=c.W,h=c.H,col=c.col;
  const tr=x=>{const u=x/w;return h*.16+(h*.56)*(.5-.5*Math.cos(u*Math.PI*2.2))*(1-u*.3)};
  const H0=h*.95,hg=x=>(H0-tr(x))/h,xs=w*.04;let x=xs,dir=1,heat=0,wait=0;const E0=hg(xs)+.002;
  function render(){let g='';let d=`M0 ${tr(0)}`;for(let i=0;i<=w;i+=6)d+=` L${i} ${tr(i)}`;
    g+=`<path d="${d} L${w} ${h} L0 ${h}Z" fill="rgba(255,255,255,.04)"/><path d="${d}" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="3"/>`;
    g+=`<circle cx="${x}" cy="${tr(x)-12}" r="12" fill="${col}" style="filter:drop-shadow(0 0 10px ${col})"/>`;
    const gpe=hg(x),ke=Math.max(0,E0-heat-gpe);
    if(!c.mini){const bx=w-200,bw=26;[['GPE',gpe,'#5bb8ff'],['KE',ke,col],['thermal',heat,'#ff6b4a']].forEach(([n,val,cl],i)=>{const hh=val/E0*(h*.36);g+=`<rect x="${bx+i*60}" y="${h*.06}" width="${bw}" height="${h*.36}" rx="8" fill="rgba(255,255,255,.07)"/><rect x="${bx+i*60}" y="${h*.06+h*.36-hh}" width="${bw}" height="${hh}" rx="8" fill="${cl}"/>`+T(bx+i*60+bw/2,h*.06+h*.36+18,n,'m','text-anchor="middle"')});
      g+=T(bx-14,h*.06+h*.36+40,'GPE + KE + thermal = constant','m')}
    svg.innerHTML=g}
  c.loop(dt=>{if(SR.RM){render();return false}if(wait>0){wait-=dt;if(wait<=0){x=xs;dir=1;heat=0}render();return}
    let ke=E0-heat-hg(x);if(ke<=0.0005){dir=-dir;ke=0.0005}const sp=Math.sqrt(ke)*w*.55,sl=(tr(x+1)-tr(x-1))/2;x+=dir*sp*dt*Math.cos(Math.atan(sl));
    heat+=(o.fric/100)*sp*dt/w*.5;x=SR.clamp(x,xs,w*.97);if(x>=w*.97)dir=-1;if(heat>E0*.96)wait=1.5;render()});
  if(!c.mini){c.slider('fric','friction',0,30,1,v=>v?v+'%':'none',()=>{});c.btn('Restart',()=>{x=xs;dir=1;heat=0;wait=0})}
}

/* ===== Power station chain ===== */
const SRC={coal:{n:'Coal',chain:['chemical (coal)','thermal (boiler)','kinetic (steam turbine)','electrical (generator)'],co2:820,re:false},gas:{n:'Gas',chain:['chemical (gas)','thermal (boiler)','kinetic (turbine)','electrical'],co2:490,re:false},
  nuclear:{n:'Nuclear',chain:['nuclear (uranium)','thermal (reactor)','kinetic (steam turbine)','electrical'],co2:12,re:false},wind:{n:'Wind',chain:['kinetic (moving air)','kinetic (blades)','electrical (generator)'],co2:11,re:true},
  hydro:{n:'Hydro',chain:['gravitational (dam water)','kinetic (falling water)','kinetic (turbine)','electrical'],co2:24,re:true},solar:{n:'Solar',chain:['light (sunlight)','electrical (solar cell)'],co2:45,re:true}};
SR.SRC=SRC;
W.power=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;let t=0;
  function render(){const s=SRC[o.src],n=s.chain.length,bw=Math.min(150,(w-40)/n-24),y=h*.36;let g='';
    s.chain.forEach((st,i)=>{const x=20+i*((w-40)/n)+((w-40)/n-bw)/2,cx=x+bw/2;const[kind,dev]=st.split(' (');
      g+=`<g class="${A(c,'sr-pop')}" style="--dl:${i*.25}s"><rect x="${x}" y="${y-48}" width="${bw}" height="96" rx="18" fill="rgba(255,255,255,.05)" stroke="${col}" stroke-opacity=".4"/>`;
      if(/turbine|blades/.test(st)){for(let k=0;k<3;k++){const a=t*6+k*2.094;g+=`<line x1="${cx}" y1="${y-6}" x2="${cx+Math.cos(a)*26}" y2="${y-6+Math.sin(a)*26}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`}g+=`<circle cx="${cx}" cy="${y-6}" r="5" fill="${col}"/>`}
      else if(/generator|electrical/.test(st)){g+=`<path d="M${cx-6} ${y-30} l12 0 l-10 18 l10 0 l-16 26 l4 -18 l-8 0z" fill="#ffd84f" opacity="${.6+.4*Math.sin(t*12)}"/>`}
      else if(/thermal|reactor/.test(st)){for(let k=0;k<3;k++)g+=`<path d="M${cx-14+k*14} ${y+8} q-6 -12 0 -22 q6 -10 0 -18" fill="none" stroke="#ff6b4a" stroke-width="3" opacity="${.5+.5*Math.sin(t*5+k)}"/>`}
      else if(/light/.test(st)){g+=`<circle cx="${cx}" cy="${y-8}" r="14" fill="#ffd84f"/>`;for(let k=0;k<8;k++){const a=k*.785+t;g+=`<line x1="${cx+Math.cos(a)*20}" y1="${y-8+Math.sin(a)*20}" x2="${cx+Math.cos(a)*28}" y2="${y-8+Math.sin(a)*28}" stroke="#ffd84f" stroke-width="3"/>`}}
      else if(/gravitational|falling/.test(st)){g+=`<rect x="${cx-22}" y="${y-30}" width="44" height="32" rx="6" fill="#5bb8ff" opacity=".7"/>`;for(let k=0;k<4;k++)g+=`<circle cx="${cx-12+k*8}" cy="${y-2+((t*60+k*9)%26)}" r="3" fill="#5bb8ff"/>`}
      else if(/moving air/.test(st)){for(let k=0;k<3;k++)g+=`<path d="M${cx-30+((t*50+k*20)%20)} ${y-24+k*14} q15 -8 30 0 t30 0" fill="none" stroke="#cfe8ff" stroke-width="2.5"/>`}
      else g+=`<rect x="${cx-18}" y="${y-26}" width="36" height="30" rx="6" fill="#555a66"/><circle cx="${cx}" cy="${y-11}" r="6" fill="${col}" opacity="${.5+.5*Math.sin(t*4)}"/>`;
      g+=T(cx,y+30,dev?dev.replace(')',''):'','m','text-anchor="middle" style="font-size:11.5px"')+T(cx,y+70,kind,'b','text-anchor="middle" style="font-size:13px"')+'</g>';
      if(i<n-1){const ax=x+bw+4,bx=x+(w-40)/n-4;g+=`<line x1="${ax}" x2="${bx-6}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="2.5" class="sr-flow"/><path d="M${bx-8} ${y-6} l8 6 l-8 6z" fill="${col}"/>`}});
    if(!c.mini){const m=Math.min(1,s.co2/820);g+=T(20,h-74,`${s.n}: ${s.re?'renewable (won’t run out)':'non-renewable (finite fuel)'}`,'b',`fill="${s.re?col:'#ff6b4a'}"`);
      g+=`<rect x="20" y="${h-56}" width="${w-40}" height="12" rx="6" fill="rgba(255,255,255,.08)"/><rect x="20" y="${h-56}" width="${Math.max(6,(w-40)*m)}" height="12" rx="6" fill="${m>.4?'#ff6b4a':col}"/>`;
      g+=T(20,h-20,`about ${s.co2} g CO₂ per kWh over its lifetime (IPCC median)`,'m')}
    svg.innerHTML=g}
  if(!c.mini)c.seg('src','source',Object.keys(SRC).map(k=>[k,SRC[k].n]),render);
  c.loop(dt=>{t+=dt*(SR.RM?0:1);render()});
};

/* ===== Energy mix builder ===== */
W.mix=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;const keys=['coal','gas','nuclear','wind','hydro','solar'],cl={coal:'#6b6b78',gas:'#ff8a4a',nuclear:'#B48CFF',wind:'#9fe0ff',hydro:'#5b8cff',solar:'#ffd84f'};
  function render(){const tot=keys.reduce((a,k)=>a+o[k],0)||1,sh=k=>o[k]/tot;let g='';const co2=keys.reduce((a,k)=>a+sh(k)*SRC[k].co2,0),ren=(sh('wind')+sh('hydro')+sh('solar'))*100,steady=(sh('coal')+sh('gas')+sh('nuclear')+sh('hydro'))*100;
    const haze=Math.min(1,co2/700);g+=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${210-haze*180} ${60-haze*30}% ${45-haze*15}%)"/><stop offset="1" stop-color="hsl(${200-haze*170} ${50-haze*20}% ${20}%)"/></linearGradient></defs><rect width="${w}" height="${h*.62}" fill="url(#sky)"/>`;
    for(let i=0;i<14;i++){const bw=w/14,bh=h*(.12+((i*37)%9)/30);g+=`<rect x="${i*bw}" y="${h*.62-bh}" width="${bw-3}" height="${bh}" fill="#0c0c12"/>`;for(let j=0;j<4;j++)g+=`<rect x="${i*bw+6+j%2*10}" y="${h*.62-bh+8+Math.floor(j/2)*14}" width="5" height="6" fill="#ffd84f" opacity="${.3+.5*((i+j)%3===0)}"/>`}
    g+=`<rect y="0" width="${w}" height="${h*.62}" fill="#8a7a5a" opacity="${haze*.35}"/>`;
    let x=20;const bw=w-40;keys.forEach(k=>{const ww=bw*sh(k);if(ww>0){g+=`<rect x="${x}" y="${h*.68}" width="${ww}" height="26" fill="${cl[k]}"/>`;if(ww>44)g+=T(x+6,h*.68+18,k,'','fill="#08080b" style="font-size:12px;font-weight:700"')}x+=ww});
    g+=T(20,h*.68+56,`${Math.round(co2)} g CO₂/kWh`,'big',`fill="${co2>400?'#ff6b6b':co2>150?'#ffd84f':col}"`)+T(20,h*.68+80,`${Math.round(ren)}% renewable · ${Math.round(steady)}% available on demand (not weather-dependent)`,'m');
    svg.innerHTML=g}
  if(!c.mini)keys.forEach(k=>c.slider(k,k,0,10,1,v=>v,render));render();
};

/* ===== Waves ===== */
W.wave=function(c,o){
  const cv=c.canvas(),x=cv.ctx,w=c.W,h=c.H,col=c.col;let t=0;
  function draw(){x.clearRect(0,0,w,h);const A_=o.A*(h*.08),lam=o.lam*(w/10),f=o.f,mid=h*.45,k=2*Math.PI/lam,om=2*Math.PI*f*.5;
    x.strokeStyle='rgba(255,255,255,.15)';x.setLineDash([4,6]);x.beginPath();x.moveTo(0,mid);x.lineTo(w,mid);x.stroke();x.setLineDash([]);
    if(o.lon){for(let i=0;i<w/9;i++)for(let j=0;j<7;j++){const x0=i*9,dx=Math.sin(k*x0-om*t)*A_*.35;x.fillStyle=i===Math.floor(w/18)?col:'rgba(255,255,255,.75)';x.beginPath();x.arc(x0+dx,mid-48+j*16,2.6,0,7);x.fill()}
      if(!c.mini){x.fillStyle='#a3a3ad';x.font='600 13px Inter';x.fillText('compressions (bunched) and rarefactions (spread): particles vibrate ALONG the direction of travel',16,h-22)}return}
    x.lineWidth=4;x.strokeStyle=col;x.shadowColor=col;x.shadowBlur=14;x.beginPath();for(let i=0;i<=w;i+=3){const y=mid-Math.sin(k*i-om*t)*A_;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke();x.shadowBlur=0;
    const px=w*.5,py=mid-Math.sin(k*px-om*t)*A_;x.fillStyle='#fff';x.beginPath();x.arc(px,py,8,0,7);x.fill();
    if(!c.mini){x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.5;x.setLineDash([3,4]);x.beginPath();x.moveTo(px,mid-A_-14);x.lineTo(px,mid+A_+14);x.stroke();x.setLineDash([]);
      const c0=((om*t+Math.PI/2)/k)%lam;let cr=c0;while(cr<40)cr+=lam;x.fillStyle='#fff';x.font='600 13px Inter';x.fillText('crest',cr-16,mid-A_-12);x.fillText('trough',cr+lam/2-20,mid+A_+22);
      if(cr+lam<w-20){x.strokeStyle='#B48CFF';x.lineWidth=2;x.beginPath();x.moveTo(cr,mid-A_-30);x.lineTo(cr+lam,mid-A_-30);x.stroke();x.fillStyle='#B48CFF';x.fillText(`wavelength λ = ${o.lam} m`,cr+lam/2-54,mid-A_-38)}
            x.fillStyle=col;x.font='700 20px Montserrat';x.fillText(`v = f × λ = ${o.f} Hz × ${o.lam} m = ${r2(o.f*o.lam)} m/s`,16,h-46);
      x.fillStyle='#a3a3ad';x.font='500 13px Inter';x.fillText(`amplitude ${o.A} m · the white dot only moves up and down: the wave carries energy, not matter`,16,h-20)}}
  if(!c.mini){c.seg('lon','type',[[false,'transverse'],[true,'longitudinal']],draw);c.slider('A','amplitude',.5,3,.5,v=>v+' m',draw);c.slider('lam','wavelength',1,6,.5,v=>v+' m',draw);c.slider('f','frequency',.5,4,.5,v=>v+' Hz',draw)}
  c.loop(dt=>{t+=dt*(SR.RM?0:1);draw()});
};

/* ===== Reflection, refraction, diffraction, interference ===== */
W.phen=function(c,o){
  const cv=c.canvas(),x=cv.ctx,w=c.W,h=c.H,col=c.col;let t=0;let img=null;
  function ray(pts,cl,dash){x.strokeStyle=cl;x.lineWidth=3;x.shadowColor=cl;x.shadowBlur=10;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();x.shadowBlur=0}
  function photons(a,b,sp,cl){const d=Math.hypot(b[0]-a[0],b[1]-a[1]);x.fillStyle=cl;for(let s=(t*sp)%28;s<d;s+=28){const u=s/d;x.beginPath();x.arc(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,3.2,0,7);x.fill()}}
  function txt(s,X,Y,cl,f){x.fillStyle=cl||'#e9e9ee';x.font=f||'600 14px Inter';x.fillText(s,X,Y)}
  function draw(){x.clearRect(0,0,w,h);const m=o.mode,cx=w/2,cy=h*.5;
    if(m==='reflect'){const ang=o.ang*Math.PI/180,L=Math.min(w,h)*.42;x.fillStyle='rgba(180,200,255,.25)';x.fillRect(cx-L,cy,2*L,10);x.strokeStyle='rgba(255,255,255,.35)';x.setLineDash([5,5]);x.beginPath();x.moveTo(cx,cy-L);x.lineTo(cx,cy);x.stroke();x.setLineDash([]);
      const a=[cx-Math.sin(ang)*L,cy-Math.cos(ang)*L],b=[cx+Math.sin(ang)*L,cy-Math.cos(ang)*L];ray([a,[cx,cy],b],col);photons(a,[cx,cy],60,'#fff');photons([cx,cy],b,60,'#fff');
      txt(`i = ${o.ang}°`,cx-70,cy-40,col);txt(`r = ${o.ang}°`,cx+24,cy-40,col);txt('normal',cx+6,cy-L+14,'#a3a3ad','500 12px Inter');if(!c.mini)txt('angle of incidence = angle of reflection (measured from the normal)',16,h-20,'#a3a3ad','500 13px Inter')}
    if(m==='refract'){const ang=o.ang*Math.PI/180,n=o.n,L=Math.min(w,h)*.45;x.fillStyle=`rgba(91,184,255,${.08+n*.06})`;x.fillRect(0,cy,w,h-cy);txt('air',16,cy-12,'#a3a3ad');txt(`${o.n===1.33?'water':o.n===2.42?'diamond':o.n===1.5?'glass':'medium'} (n = ${n})`,16,cy+24,'#a3a3ad');
      x.strokeStyle='rgba(255,255,255,.35)';x.setLineDash([5,5]);x.beginPath();x.moveTo(cx,cy-L);x.lineTo(cx,cy+L);x.stroke();x.setLineDash([]);
      const r=Math.asin(Math.sin(ang)/n);const a=[cx-Math.sin(ang)*L,cy-Math.cos(ang)*L],b=[cx+Math.sin(r)*L,cy+Math.cos(r)*L];ray([a,[cx,cy],b],col);photons(a,[cx,cy],70,'#fff');
      const d2=Math.hypot(b[0]-cx,b[1]-cy);x.fillStyle='#fff';for(let s=(t*70/n)%(28/n);s<d2;s+=28/n){const u=s/d2;x.beginPath();x.arc(cx+(b[0]-cx)*u,cy+(b[1]-cy)*u,3.2,0,7);x.fill()}
      txt(`${o.ang}°`,cx-50,cy-30,col);txt(`${Math.round(r*180/Math.PI)}°`,cx+14,cy+44,col);if(!c.mini)txt('light slows down in denser material and bends TOWARDS the normal (dots bunch up)',16,h-20,'#a3a3ad','500 13px Inter')}
    if(m==='diffract'){const lam=o.lam*6,gap=o.gap*8,bx=w*.38;x.fillStyle='#2a2a33';x.fillRect(bx-4,0,8,cy-gap/2);x.fillRect(bx-4,cy+gap/2,8,h-cy-gap/2);
      const off=(t*40)%lam;x.lineWidth=2.5;for(let X=off;X<bx;X+=lam){x.strokeStyle=`rgba(149,255,80,${.3+.5*X/bx})`;x.beginPath();x.moveTo(X,20);x.lineTo(X,h-20);x.stroke()}
      const spread=Math.min(Math.PI/2,Math.asin(Math.min(1,lam/gap))+.12);for(let R=off;R<w;R+=lam){x.strokeStyle=`rgba(149,255,80,${Math.max(0,.8-R/w)})`;x.beginPath();x.arc(bx,cy,R,-spread,spread);x.stroke();if(gap>lam*1.3){x.beginPath();x.moveTo(bx+R,cy-gap/2);x.lineTo(bx+R,cy+gap/2);x.stroke()}}
      if(!c.mini)txt(gap<=lam*1.5?'gap ≈ wavelength → waves spread out a LOT':'gap much bigger than wavelength → only a little spreading',16,h-20,'#a3a3ad','500 13px Inter')}
    if(m==='interfere'){const s=o.sep*10,lam=o.lam*6,k=2*Math.PI/lam,S1=[w*.2,cy-s/2],S2=[w*.2,cy+s/2],st=5;const iw=Math.ceil(w/st),ih=Math.ceil(h/st);
      if(!img||img.width!==iw)img=x.createImageData(iw,ih);const dat=img.data;
      for(let j=0;j<ih;j++)for(let i=0;i<iw;i++){const px=i*st,py=j*st;const d1=Math.hypot(px-S1[0],py-S1[1]),d2=Math.hypot(px-S2[0],py-S2[1]);const v=(Math.sin(k*d1-t*4)+Math.sin(k*d2-t*4))/2;const q=(j*iw+i)*4,b=Math.max(0,v);
        dat[q]=40+b*109;dat[q+1]=40+b*215;dat[q+2]=50+b*30+(v<0?-v*60:0);dat[q+3]=px<S1[0]?60:255}
      const tmp=c._tmp||(c._tmp=document.createElement('canvas'));tmp.width=iw;tmp.height=ih;tmp.getContext('2d').putImageData(img,0,0);x.imageSmoothingEnabled=true;x.drawImage(tmp,0,0,iw*st,ih*st);
      x.fillStyle='#fff';[S1,S2].forEach(p=>{x.beginPath();x.arc(p[0],p[1],6,0,7);x.fill()});if(!c.mini){x.fillStyle='rgba(0,0,0,.6)';x.fillRect(10,h-38,w-20,28);txt('bright = crests meet crests (constructive) · dark bands = crest meets trough (destructive)',18,h-19,'#e9e9ee','500 13px Inter')}}}
  if(!c.mini){const m=o.mode;if(m==='reflect')c.slider('ang','angle of incidence',5,80,5,v=>v+'°',draw);
    if(m==='refract'){c.slider('ang','angle of incidence',5,80,5,v=>v+'°',draw);c.seg('n','material',[[1.33,'water'],[1.5,'glass'],[2.42,'diamond']],draw)}
    if(m==='diffract'){c.slider('gap','gap width',1,12,1,null,draw);c.slider('lam','wavelength',2,8,1,null,draw)}
    if(m==='interfere'){c.slider('sep','source spacing',2,14,1,null,draw);c.slider('lam','wavelength',2,8,1,null,draw)}}
  c.loop(dt=>{t+=dt*(SR.RM?0:1);draw()});
};

/* ===== Electromagnetic spectrum ===== */
const EM=[['Radio',1e3,1e-1,'#ff6b6b','TV, radio, Wi-Fi-style broadcast','very low risk'],['Microwave',1e-1,1e-3,'#ff9a4a','cooking, satellites, phone signals','internal heating of tissue'],['Infrared',1e-3,7e-7,'#ffd84f','remote controls, thermal cameras, toasters','skin burns'],['Visible',7e-7,4e-7,'rainbow','seeing, photography, fibre optics','bright light can damage eyes'],['Ultraviolet',4e-7,1e-8,'#B48CFF','sun tanning, security marks, sterilising','sunburn, skin cancer, eye damage'],['X-ray',1e-8,1e-11,'#7aa7ff','imaging bones, airport scanners','ionising: can damage DNA'],['Gamma',1e-11,1e-14,'#95FF50','killing cancer cells, sterilising food','ionising: most dangerous']];
SR.EM=EM;
W.spectrum=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;
  function render(){const lg=o.lg,lam=Math.pow(10,lg),f=3e8/lam;const reg=EM.find(r=>lam<=r[1]&&lam>r[2])||EM[lg>0?0:6];let g='';const bx=20,bw=w-40,by=h*.5;
    g+=`<defs><linearGradient id="rb"><stop offset="0" stop-color="#ff3b3b"/><stop offset=".2" stop-color="#ff9a2e"/><stop offset=".4" stop-color="#ffe14d"/><stop offset=".6" stop-color="#4dff7a"/><stop offset=".8" stop-color="#4d8bff"/><stop offset="1" stop-color="#a04dff"/></linearGradient></defs>`;
    const X=l=>bx+bw*(3-Math.log10(l))/17;EM.forEach((r,i)=>{const x1=X(r[1]),x2=X(r[2]);g+=`<rect x="${x1}" y="${by}" width="${Math.max(4,x2-x1)}" height="34" fill="${r[3]==='rainbow'?'url(#rb)':r[3]}" opacity="${r===reg?1:.4}" class="${A(c,'sr-up')}" style="--dl:${i*.07}s"/>`;if(x2-x1>50)g+=T((x1+x2)/2,by+54,r[0],'m','text-anchor="middle" style="font-size:12px"')});
    const mx=X(lam);g+=`<path d="M${mx} ${by-8} l-8 -12 h16z" fill="#fff"/><line x1="${mx}" x2="${mx}" y1="${by}" y2="${by+34}" stroke="#fff" stroke-width="2"/>`;
    const per=Math.max(6,SR.lerp(260,6,(3-lg)/17));let d='';for(let i=0;i<=bw;i+=2)d+=(i?'L':'M')+(bx+i)+' '+(h*.22-Math.sin(i/per*Math.PI*2)*28);
    g+=`<path d="${d}" fill="none" stroke="${reg[3]==='rainbow'?'url(#rb)':reg[3]}" stroke-width="3"/>`;
    g+=T(bx,h*.22-48,'← longer wavelength, lower frequency, lower energy','m','style="font-size:12px"')+T(w-20,h*.22-48,'higher energy →','m','text-anchor="end" style="font-size:12px"');
    if(!c.mini){g+=T(bx,by+88,reg[0],'big',`fill="${reg[3]==='rainbow'?'#ffe14d':reg[3]}"`)+T(bx,by+112,`λ ≈ ${lam.toExponential(0)} m   f ≈ ${f.toExponential(0)} Hz   speed = 3 × 10⁸ m/s for all`,'m')+T(bx,by+134,'uses: '+reg[4],'b','style="font-size:13px"')+T(bx,by+154,'dangers: '+reg[5],'m')}
    svg.innerHTML=g}
  if(!c.mini)c.slider('lg','wavelength (log scale)',-14,3,.1,v=>'10^'+v+' m',render);render();
};
})();
