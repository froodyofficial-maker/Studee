/* Studee scenes: chemistry */
(function(){
const SR=window.SR,W=SR.W,T=SR.T,A=SR.A,r2=SR.r2;
const SYM='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
const NAME='Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tennessine Oganesson'.split(' ');
SR.SYM=SYM;SR.NAME=NAME;
const NONM=new Set([1,6,7,8,15,16,34]),MLD=new Set([5,14,32,33,51,52]),POST=new Set([13,31,49,50,81,82,83,84,113,114,115,116]);
function pos(z){const L=[2,8,8,18,18,32,32];let p=0,s=0;while(z>s+L[p]){s+=L[p];p++}const i=z-s-1,per=p+1;
  if(per===1)return{per,g:i?18:1,r:0,c:i?17:0};
  if(per<=3)return{per,g:i<2?i+1:i+10,r:p,c:i<2?i:i+10};
  if(per<=5)return{per,g:i+1,r:p,c:i};
  if(i<2)return{per,g:i+1,r:p,c:i};if(i<16)return{per,g:null,f:true,r:per===6?7.4:8.4,c:i+1};return{per,g:i-13,r:p,c:i-14}}
function cat(z){const q=pos(z);if(q.f)return'f-block';if(q.g===18)return'noble gas';if(q.g===17)return'halogen';if(NONM.has(z))return'non-metal';if(MLD.has(z))return'metalloid';if(z===1)return'non-metal';if(q.g===1)return'alkali metal';if(q.g===2)return'alkaline earth metal';if(POST.has(z))return'post-transition metal';return'transition metal'}
SR.elem=z=>({z,sym:SYM[z-1],name:NAME[z-1],...pos(z),cat:cat(z)});
const CATC={'alkali metal':'#FF7A9C','alkaline earth metal':'#FFB23F','transition metal':'#6aa9ff','post-transition metal':'#7dd3c0','metalloid':'#c8b45a','non-metal':'#95FF50','halogen':'#3ee0b5','noble gas':'#B48CFF','f-block':'#8f8fa0'};
const shells=z=>{const s=[];let r=z;[2,8,8,2].forEach(c=>{if(r>0){s.push(Math.min(c,r));r-=c}});return s};
SR.shells=shells;

W.ptable=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H;let sel=o.sel||null;
  const info=c.mini?0:(w>760?0:64),cw=Math.min((w-20)/18,(h-30-info)/9.9),ox=(w-cw*18)/2,oy=12;
  function trendVal(e){if(e.f)return null;const g=e.g,p=e.per;
    if(o.trend==='radius')return(p/7)*.75+(1-(g>12?g-10:g)/8)*.25;
    if(o.trend==='ie')return g===18?1:(1-p/7)*.5+((g>12?g-10:g)/8)*.5;
    if(o.trend==='en')return g===18?null:(1-p/7)*.45+((g>12?g-10:g)/7)*.55;
    if(o.trend==='react'){if(g===1&&e.z>1)return .3+p/7*.7;if(g===2)return .15+p/7*.5;if(g===17)return 1-p/7*.85;return .06}return null}
  function color(e){const m=o.mode;
    if(m==='trend'){const v=trendVal(e);if(v==null)return'rgba(255,255,255,.06)';return `hsl(${200-v*190} 85% ${30+v*30}%)`}
    if(m==='metals'){const k=e.cat;return k==='non-metal'||k==='halogen'||k==='noble gas'?'#95FF50':k==='metalloid'?'#c8b45a':'#6aa9ff'}
    if(m==='groups'){if(e.g===o.g)return c.col;return'rgba(255,255,255,.07)'}
    if(m==='periods'){if(e.per===o.p&&!e.f)return c.col;return'rgba(255,255,255,.07)'}
    if(m==='family'){const f=o.fam;const hit=f==='1'?e.g===1&&e.z>1:f==='2'?e.g===2:f==='tm'?(e.g>=3&&e.g<=12):f==='17'?e.g===17:e.g===18;return hit?CATC[e.cat]:'rgba(255,255,255,.07)'}
    return CATC[e.cat]}
  function render(){let g='';
    for(let z=1;z<=118;z++){const e=SR.elem(z),x=ox+e.c*cw,y=oy+e.r*cw,fill=color(e),on=sel===z,dim=fill.startsWith('rgba');
      g+=`<g class="sr-hit ${A(c,'sr-pop')}" data-z="${z}" style="--dl:${(e.c+e.r)*.025}s"><rect x="${x+1}" y="${y+1}" width="${cw-2}" height="${cw-2}" rx="${cw*.16}" fill="${fill}" fill-opacity="${dim?1:on?1:.82}" stroke="${on?'#fff':'none'}" stroke-width="2"/>`;
      if(cw>17)g+=`<text x="${x+cw/2}" y="${y+cw*.62}" text-anchor="middle" style="font:700 ${cw*.36}px Inter" fill="${dim?'#777':'#08080b'}">${e.sym}</text>`;g+='</g>'}
    if(!c.mini){const nar=w<600,lx=nar?ox+4:ox+cw*2.6,ly=nar?oy+cw*9.95+6:oy+cw*.3;
      if(o.mode==='groups')g+=T(ox+cw*(o.g-1+(o.g>2?0:0))+cw/2,oy+cw*7.25,'↑ group '+o.g,'b',`text-anchor="middle" fill="${c.col}"`);
      if(o.mode==='periods')g+=T(ox-4,oy+cw*(o.p-.4),'period '+o.p+' →','b',`text-anchor="end" fill="${c.col}"`);
      if(o.mode==='trend'){const nm={radius:'atomic radius',ie:'ionisation energy',en:'electronegativity',react:'reactivity'}[o.trend];
        g+=T(lx,ly+10,nm+': brighter/redder = higher','b')+T(lx,ly+30,{radius:'↙ grows down a group, shrinks across a period',ie:'↗ rises across a period, falls down a group',en:'↗ fluorine is the most electronegative',react:'metals ↓ more reactive down; halogens ↑ more reactive up'}[o.trend],'m')}
      if(o.mode==='metals')g+=T(lx,ly+10,'blue = metals   green = non-metals   gold = metalloids','b')+T(lx,ly+30,'the staircase line splits metals (left) from non-metals (right)','m');
      if(o.mode==='family')g+=T(lx,ly+10,{'1':'Group 1: alkali metals, 1 outer electron, react with water','2':'Group 2: alkaline earth metals, 2 outer electrons','tm':'Transition metals: strong, coloured compounds, catalysts','17':'Group 17: halogens, 7 outer electrons, coloured, toxic','18':'Group 18: noble gases, full outer shell, unreactive'}[o.fam],'b');
      if(sel){const e=SR.elem(sel),bx=w>760?ox+cw*2.6:12,by=w>760?oy+cw*1.4:h-info+4,sh=sel<=20?shells(sel).join(', '):'';
        g+=`<g class="sr-fade"><rect x="${bx}" y="${by}" width="${Math.min(w-24,cw*9.2)}" height="${w>760?cw*2.4:58}" rx="12" fill="rgba(5,5,5,.85)" stroke="${CATC[e.cat]}"/>`+T(bx+12,by+22,`${e.name} (${e.sym}), atomic number ${e.z}`,'b',`fill="${CATC[e.cat]}"`)+T(bx+12,by+44,`${e.f?'f-block':'group '+e.g}, period ${e.per}, ${e.cat}${sh?', shells '+sh:''}`,'m')+'</g>'}}
    svg.innerHTML=g}
  c.on(svg,'click',e=>{const t=e.target.closest('[data-z]');if(t){sel=+t.dataset.z;o.sel=sel;render()}});
  if(!c.mini){const m=o.mode;
    if(m==='groups')c.slider('g','group',1,18,1,null,render);if(m==='periods')c.slider('p','period',1,7,1,null,render);
    if(m==='trend')c.seg('trend','trend',[['radius','radius'],['ie','ionisation'],['en','electroneg.'],['react','reactivity']],render);
    if(m==='family')c.seg('fam','family',[['1','Group 1'],['2','Group 2'],['tm','transition'],['17','Group 17'],['18','Group 18']],render);
    c.hint('tap any element')}
  render();
};

/* ===== Bohr atom & isotopes ===== */
W.atom=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;let t=0,lost=0;
  function render(){const p=o.p,n=o.n,e=Math.max(0,p-lost+(o.gain||0)),cx=c.mini?w/2:w*.38,cy=h/2,R=Math.min(h*.44,w*.3),sh=shells(e);let g='';
    sh.forEach((k,i)=>{const r=R*(.38+i*.22);g+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,.18)" stroke-dasharray="${i===sh.length-1?'none':'3 5'}"/>`;
      for(let j=0;j<k;j++){const a=t*(1.2-i*.25)+j/k*Math.PI*2+i;g+=`<circle cx="${cx+Math.cos(a)*r}" cy="${cy+Math.sin(a)*r}" r="6" fill="#6aa9ff" style="filter:drop-shadow(0 0 6px #6aa9ff)"/>`}});
    const tot=p+n,nr=Math.max(10,Math.sqrt(tot)*5.2);
    for(let i=0;i<tot;i++){const a=i*2.39996,rr=Math.sqrt(i/tot)*nr*.9,isP=Math.floor((i+1)*p/tot)>Math.floor(i*p/tot);
      g+=`<circle cx="${cx+Math.cos(a)*rr}" cy="${cy+Math.sin(a)*rr}" r="5.5" fill="${isP?'#ff7a5c':'#9a9aa8'}" stroke="#050505" stroke-width=".8"/>`}
    if(!c.mini){const e0=SR.elem(p),x=w*.7,mass=p+n,ch=p-e;
      g+=`<g class="${A(c,'sr-fade')}"><text x="${x}" y="${cy-40}" style="font:600 18px Inter" fill="#a3a3ad">${mass}</text><text x="${x}" y="${cy+22}" style="font:600 18px Inter" fill="#a3a3ad">${p}</text><text x="${x+26}" y="${cy+14}" style="font:700 64px Montserrat" fill="${col}">${e0.sym}${ch?`<tspan dy="-34" style="font-size:24px">${Math.abs(ch)>1?Math.abs(ch):''}${ch>0?'+':'−'}</tspan>`:''}</text></g>`;
      g+=T(x,cy+60,`${e0.name}-${mass}`,'b')+T(x,cy+84,`${p} protons (red), ${n} neutrons (grey)`,'m')+T(x,cy+104,`${e} electrons: ${sh.join(', ')}`,'m')+T(x,cy-72,'mass number = protons + neutrons','m')}
    svg.innerHTML=g}
  if(!c.mini){c.slider('p','protons',1,20,1,null,()=>{lost=0;o.n=Math.max(o.n,o.p-1);render()});c.slider('n','neutrons',0,24,1,null,render);
    if(o.ion){c.btn('Lose an electron',()=>{lost=Math.min(lost+1,o.p);render()});c.btn('Reset',()=>{lost=0;render()})}}
  render();c.loop(dt=>{t+=dt*(SR.RM?0:1);render()});
};

/* ===== Reactions (particle animation + balancing) ===== */
const EC={H:'#f2f2f2',O:'#ff5a4f',C:'#555a66',N:'#5b8cff',Cl:'#3ee07a',Na:'#b48cff',Mg:'#c9d6c0',Zn:'#8fa3b8',Fe:'#d9803f',Ca:'#e8e2a0',K:'#d38cff',Cu:'#e08a5a',S:'#ffd84f',Li:'#ff9ccf'};
const ER={H:9,O:13,C:14,N:13,Cl:16,Na:17,Mg:16,Zn:16,Fe:16,Ca:17,K:18,Cu:16,S:15,Li:15};
const MOL={O2:[['O',-.55,0],['O',.55,0]],H2:[['H',-.45,0],['H',.45,0]],H2O:[['O',0,0],['H',-.75,.55],['H',.75,.55]],HCl:[['H',-.55,0],['Cl',.45,0]],MgO:[['Mg',-.55,0],['O',.55,0]],
  NaOH:[['Na',-.9,0],['O',.15,0],['H',.85,.35]],ZnCl2:[['Cl',-1.05,0],['Zn',0,0],['Cl',1.05,0]],CO2:[['O',-1,0],['C',0,0],['O',1,0]],CH4:[['C',0,0],['H',-.8,-.6],['H',.8,-.6],['H',-.8,.6],['H',.8,.6]],
  Fe2O3:[['Fe',-.6,-.45],['Fe',.6,-.45],['O',-1.1,.45],['O',0,.55],['O',1.1,.45]],CaOH2:[['O',-1,0],['H',-1.6,.5],['Ca',0,0],['O',1,0],['H',1.6,.5]],Mg:[['Mg',0,0]],Na:[['Na',0,0]],Zn:[['Zn',0,0]],Fe:[['Fe',0,0]],Ca:[['Ca',0,0]],
  Li:[['Li',0,0]],LiOH:[['Li',-.8,0],['O',.15,0],['H',.85,.35]],MgCl2:[['Cl',-1.05,0],['Mg',0,0],['Cl',1.05,0]]};
const FM={H2O:'H₂O',O2:'O₂',H2:'H₂',ZnCl2:'ZnCl₂',CO2:'CO₂',CH4:'CH₄',Fe2O3:'Fe₂O₃',CaOH2:'Ca(OH)₂',MgCl2:'MgCl₂'};
const RX={
  mgo:{r:[[2,'Mg'],[1,'O2']],p:[[2,'MgO']],word:'magnesium + oxygen → magnesium oxide',note:'burns with a dazzling white flame',fx:'#ffffff'},
  naw:{r:[[2,'Na'],[2,'H2O']],p:[[2,'NaOH'],[1,'H2']],word:'sodium + water → sodium hydroxide + hydrogen',note:'fizzes and whizzes around on the surface',fx:'#b48cff'},
  liw:{r:[[2,'Li'],[2,'H2O']],p:[[2,'LiOH'],[1,'H2']],word:'lithium + water → lithium hydroxide + hydrogen',note:'gentle fizzing: less reactive than sodium',fx:'#ff9ccf'},
  znh:{r:[[1,'Zn'],[2,'HCl']],p:[[1,'ZnCl2'],[1,'H2']],word:'zinc + hydrochloric acid → zinc chloride + hydrogen',note:'metal + acid → salt + hydrogen (squeaky pop test)',fx:'#8fa3b8'},
  mgh:{r:[[1,'Mg'],[2,'HCl']],p:[[1,'MgCl2'],[1,'H2']],word:'magnesium + hydrochloric acid → magnesium chloride + hydrogen',note:'vigorous bubbling',fx:'#c9d6c0'},
  ch4:{r:[[1,'CH4'],[2,'O2']],p:[[1,'CO2'],[2,'H2O']],word:'methane + oxygen → carbon dioxide + water',note:'combustion: exothermic, releases CO₂',fx:'#FFB23F'},
  fe:{r:[[4,'Fe'],[3,'O2']],p:[[2,'Fe2O3']],word:'iron + oxygen → iron(III) oxide',note:'rusting is slow oxidation (needs water too)',fx:'#d9803f'},
  caw:{r:[[1,'Ca'],[2,'H2O']],p:[[1,'CaOH2'],[1,'H2']],word:'calcium + water → calcium hydroxide + hydrogen',note:'steady fizzing, solution turns cloudy',fx:'#e8e2a0'}};
SR.RX=RX;
W.react=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;let phase=0,atoms=[],flash=0;
  function layout(side,x0,x1){const list=RX[o.rx][side];const mols=[];list.forEach(([k,f])=>{for(let i=0;i<k;i++)mols.push(f)});
    const n=mols.length,cols=Math.ceil(Math.sqrt(n*1.6)),rows=Math.ceil(n/cols),cw=(x1-x0)/cols,rh=Math.min(110,(h*.55)/rows),out=[];
    mols.forEach((f,i)=>{const mx=x0+cw*(i%cols+.5),my=h*.42+(Math.floor(i/cols)-(rows-1)/2)*rh;MOL[f].forEach(([el,dx,dy])=>out.push({el,x:mx+dx*26,y:my+dy*26,mol:i}))});return out}
  function setup(){const L=layout('r',20,w*.45),R=layout('p',w*.55,w-20);const used=new Set();
    atoms=L.map(a=>{let j=R.findIndex((b,k)=>!used.has(k)&&b.el===a.el);used.add(j);const b=R[j]||a;return{el:a.el,ax:a.x,ay:a.y,bx:b.x,by:b.y,ph:Math.random()*6}})}
  function eq(){const R_=RX[o.rx];const s=side=>R_[side].map(([k,f])=>(k>1?k:'')+(FM[f]||f)).join(' + ');return s('r')+' → '+s('p')}
  function count(side){const m={};RX[o.rx][side].forEach(([k,f])=>MOL[f].forEach(([el])=>m[el]=(m[el]||0)+k));return m}
  function render(now){let g='';const k=SR.ease(SR.clamp(phase,0,1));
    if(flash>0)g+=`<rect width="${w}" height="${h}" fill="${RX[o.rx].fx}" opacity="${flash*.35}"/>`;
    g+=`<line x1="${w/2-26}" x2="${w/2+20}" y1="${h*.42}" y2="${h*.42}" stroke="${col}" stroke-width="3"/><path d="M${w/2+20} ${h*.42-8} l14 8 l-14 8z" fill="${col}"/>`;
    g+=T(w*.22,30,'reactants','m','text-anchor="middle"')+T(w*.78,30,'products','m','text-anchor="middle"');
    atoms.forEach(a=>{const jig=phase>0&&phase<1?Math.sin(now/40+a.ph)*3:0;const x=SR.lerp(a.ax,a.bx,k)+jig,y=SR.lerp(a.ay,a.by,k)+Math.sin(k*Math.PI)*-40+jig;
      g+=`<circle cx="${x}" cy="${y}" r="${ER[a.el]}" fill="${EC[a.el]}" stroke="#050505" stroke-width="1.5"/>`;if(ER[a.el]>12)g+=`<text x="${x}" y="${y+4}" text-anchor="middle" style="font:700 10px Inter" fill="#050505">${a.el}</text>`});
    if(!c.mini){const L=count('r'),R=count('p');g+=T(w/2,h-74,o.sym?eq():RX[o.rx].word,'b',`text-anchor="middle" fill="${col}" style="font-size:${w<520?13:16}px"`);
      g+=T(w/2,h-50,Object.keys(L).map(e=>`${e}: ${L[e]} → ${R[e]||0}`).join('   ')+'   ✓ balanced','m','text-anchor="middle"')+T(w/2,h-28,RX[o.rx].note,'m','text-anchor="middle"')}
    svg.innerHTML=g}
  function go(){phase=0;c.loop((dt,now)=>{phase+=dt*.7;if(phase>=1&&flash===0)flash=1;if(flash>0)flash=Math.max(0,flash-dt*1.5);render(now);return phase<1.8||flash>0})}
  setup();render(0);
  if(!c.mini){c.seg('rx','reaction',(o.list||Object.keys(RX)).map(k=>[k,RX[k].word.split(' → ')[0].replace(' + ','+')]),()=>{setup();phase=0;render(0);go()});
    c.seg('sym','show',[[false,'word equation'],[true,'symbol equation']],()=>render(0));c.btn('▶ React',go,true)}
  c.later(go,c.first?700:200);
};

/* ===== Energy profile: exo vs endo ===== */
W.profile=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;let bt=0;
  function render(){const exo=o.kind==='exo',Ea=o.ea,dH=o.dh,left=c.mini?20:60,right=w-(c.mini?20:170),bot=h-50,top=40,sc=(bot-top)/220;
    const r=bot-90*sc-(exo?0:-0)-(exo?40*sc:0),yR=bot-(exo?100+dH:100)*sc,yP=bot-(exo?100:100+dH)*sc,yT=yR-Ea*sc;
    const x1=left+(right-left)*.2,x2=left+(right-left)*.5,x3=left+(right-left)*.8;
    const d=`M${left} ${yR} L${x1} ${yR} C${x1+60} ${yR} ${x2-60} ${yT} ${x2} ${yT} C${x2+60} ${yT} ${x3-60} ${yP} ${x3} ${yP} L${right} ${yP}`;let g='';
    g+=`<line x1="${left}" x2="${left}" y1="${top-10}" y2="${bot}" stroke="rgba(255,255,255,.4)"/><line x1="${left}" x2="${right}" y1="${bot}" y2="${bot}" stroke="rgba(255,255,255,.4)"/>`;
    g+=`<path id="pp" d="${d}" fill="none" stroke="${col}" stroke-width="4" pathLength="1" class="${A(c,'sr-draw')}" style="filter:drop-shadow(0 0 8px ${col})"/>`;
    if(!c.mini){g+=T(left-10,top-16,'energy','m')+T(right,bot+22,'progress of reaction →','m','text-anchor="end"')+T(left+8,yR-10,'reactants','b')+T(x3,yP-10,'products','b');
      g+=`<path d="M${x2} ${yR} V${yT+4}" stroke="#fff" stroke-dasharray="4 4"/><path d="M${x2-6} ${yT+12} l6 -10 l6 10" fill="#fff"/>`+T(x2+8,(yR+yT)/2,'activation energy','m');
      g+=`<path d="M${right-24} ${yR} V${yP}" stroke="${exo?'#ff6b4a':'#5bb8ff'}" stroke-width="3"/><path d="M${right-30} ${exo?yP-10:yP+10} l6 ${exo?10:-10} l6 ${exo?-10:10}" fill="${exo?'#ff6b4a':'#5bb8ff'}"/><line x1="${left}" x2="${right}" y1="${yR}" y2="${yR}" stroke="rgba(255,255,255,.12)" stroke-dasharray="3 6"/>`;
      g+=T(right-14,(yR+yP)/2,exo?'energy released':'energy taken in','b',`fill="${exo?'#ff6b4a':'#5bb8ff'}" style="font-size:13px"`);
      const tx=w-90,th=h-120,lvl=exo?.5+bt*.4:.5-bt*.35;
      g+=`<rect x="${tx}" y="40" width="22" height="${th}" rx="11" fill="rgba(255,255,255,.08)"/><rect x="${tx+5}" y="${40+th*(1-lvl)}" width="12" height="${th*lvl}" rx="6" fill="${exo?'#ff6b4a':'#5bb8ff'}"/><circle cx="${tx+11}" cy="${48+th}" r="18" fill="${exo?'#ff6b4a':'#5bb8ff'}"/>`;
      g+=T(tx+11,h-14,exo?'gets hot':'gets cold','m','text-anchor="middle"')}
    const pathEl=null;svg.innerHTML=g;
    const p=svg.querySelector('#pp');if(p&&p.getTotalLength){const L=p.getTotalLength(),pt=p.getPointAtLength(L*bt);svg.insertAdjacentHTML('beforeend',`<circle cx="${pt.x}" cy="${pt.y-10}" r="10" fill="#fff" style="filter:drop-shadow(0 0 10px #fff)"/>`)}}
  if(!c.mini){c.seg('kind','type',[['exo','exothermic'],['endo','endothermic']],()=>{bt=0;render()});c.slider('ea','activation energy',20,100,5,null,render);c.slider('dh','energy change',10,80,5,null,render)}
  render();c.loop(dt=>{bt=(bt+dt*.22)%1;render()});
};

/* ===== Reactivity series ladder + displacement ===== */
const SER=[['K','potassium'],['Na','sodium'],['Ca','calcium'],['Mg','magnesium'],['Al','aluminium'],['C','carbon'],['Zn','zinc'],['Fe','iron'],['Sn','tin'],['Pb','lead'],['H','hydrogen'],['Cu','copper'],['Ag','silver'],['Au','gold']];
SR.SER=SER;
W.ladder=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;let k=0;
  function render(){let g='';const lw=Math.min(220,w*.36),rh=(h-30)/SER.length,x=16;
    SER.forEach(([s,n],i)=>{const ref=s==='C'||s==='H',y=12+i*rh,on=s===o.a||s===o.b;const bw=lw*(1-i/SER.length*.75);
      g+=`<g class="${A(c,'sr-up')}" style="--dl:${i*.04}s"><rect x="${x}" y="${y+2}" width="${bw}" height="${rh-4}" rx="${(rh-4)/2}" fill="${ref?'rgba(255,255,255,.12)':on?col:`hsl(${10+i*12} 80% ${58-i*1.5}%)`}" opacity="${on||ref?1:.75}"/>`+T(x+10,y+rh/2+5,`${s}  ${n}`,'',`fill="${ref?'#cfcfd6':'#08080b'}" style="font-size:${Math.min(13,rh*.5)}px;font-weight:700"`)+'</g>'});
    g+=T(x+lw+8,22,'↑ most reactive','m')+T(x+lw+8,h-12,'↓ least reactive','m');
    if(!c.mini){const ia=SER.findIndex(q=>q[0]===o.a),ib=SER.findIndex(q=>q[0]===o.b),yes=ia<ib,cx=x+lw+(w-x-lw)/2,cy=h*.42,bx=Math.min(130,(w-lw)/4);
      g+=`<rect x="${cx-bx}" y="${cy-60}" width="${bx*2}" height="120" rx="16" fill="${yes?SR.lerp(0,1,k)>.5?'#7bd88f':'#4a8cff':'#4a8cff'}" fill-opacity=".35" stroke="rgba(255,255,255,.3)"/>`;
      g+=`<rect x="${cx-12}" y="${cy-90+(yes?k*10:0)}" width="24" height="90" rx="6" fill="#b9c0c9" stroke="#fff" stroke-opacity=".3"/>`;
      if(yes)for(let i=0;i<8;i++){g+=`<circle cx="${cx+(i%2?14:-14)}" cy="${cy-40+i*9}" r="${Math.max(0,4*k)}" fill="#e08a5a"/>`}
      g+=T(cx,cy-104,`${o.a} metal dipped in a ${SER[ib][1]} salt solution`,'b','text-anchor="middle"');
      g+=T(cx,cy+90,yes?`${SER[ia][1]} is MORE reactive → displaces ${SER[ib][1]}`:`${SER[ia][1]} is LESS reactive → no reaction`,'b',`text-anchor="middle" fill="${yes?col:'#ff6b6b'}"`);
      g+=T(cx,cy+114,yes?`${o.a} + ${o.b} salt → ${o.a} salt + ${o.b}`:'the more reactive metal keeps its partner','m','text-anchor="middle"')}
    svg.innerHTML=g}
  const metals=SER.filter(q=>q[0]!=='C'&&q[0]!=='H'&&q[0]!=='K'&&q[0]!=='Na'&&q[0]!=='Ca').map(q=>[q[0],q[0]]);
  if(!c.mini){c.seg('a','metal',metals,()=>{k=0;run()});c.seg('b','in a salt of',metals,()=>{k=0;run()})}
  function run(){k=0;c.loop(dt=>{k=Math.min(1,k+dt*.5);render();return k<1})}
  render();run();
};

/* ===== Flip tiles (uses, e-waste, energy stores, relationships...) ===== */
W.tiles=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;const items=o.items;const open=new Set(o.open||[]);
  function render(){let g='';const n=items.length,cols=Math.min(n,w<520?2:w<800?3:4),rows=Math.ceil(n/cols),pad=12,tw=(w-pad*(cols+1))/cols,th=Math.min(150,(h-pad*(rows+1)-(o.center?0:0))/rows),oy=(h-(th*rows+pad*(rows-1)))/2;
    items.forEach((it,i)=>{const x=pad+(i%cols)*(tw+pad),y=oy+Math.floor(i/cols)*(th+pad),on=open.has(i),cl=it.c||col;
      g+=`<g class="sr-hit ${A(c,'sr-pop')}" data-i="${i}" style="--dl:${i*.07}s"><rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="16" fill="${on?cl:'rgba(255,255,255,.05)'}" fill-opacity="${on?.16:1}" stroke="${cl}" stroke-opacity="${on?.9:.3}"/>`;
      g+=`<text x="${x+16}" y="${y+(on?30:th/2+4)}" style="font:700 ${on?16:Math.min(30,th*.28)}px Montserrat" fill="${cl}">${it.k}</text>`;
      if(!on)g+=T(x+16,y+th/2+26,it.t,'m');
      else{const words=it.d.split(' ');let line='',ly=y+54,lh=17,maxc=Math.floor((tw-28)/7.1);g+=T(x+16,y+48-6,'','');
        g+=`<text x="${x+16}" y="${y+48}" class="lbl m" style="font-size:12px;fill:#cfcfd6">${it.t}</text>`;ly+=8;
        words.forEach(wd=>{if((line+wd).length>maxc){if(ly<y+th-4)g+=`<text x="${x+16}" y="${ly}" class="lbl" style="font-size:13px;font-weight:500">${line}</text>`;ly+=lh;line=''}line+=wd+' '});if(ly<y+th-4)g+=`<text x="${x+16}" y="${ly}" class="lbl" style="font-size:13px;font-weight:500">${line}</text>`}
      g+='</g>'});svg.innerHTML=g}
  c.on(svg,'click',e=>{const t=e.target.closest('[data-i]');if(t){const i=+t.dataset.i;open.has(i)?open.delete(i):open.add(i);render()}});
  if(!c.mini){c.btn('Flip all',()=>{if(open.size===items.length)open.clear();else items.forEach((_,i)=>open.add(i));render()});c.hint('tap a tile to flip')}
  render();
};
})();
