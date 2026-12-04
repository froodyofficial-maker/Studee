/* Studee: achievements + enamel-pin artwork */
(function(){
const SR=window.SR;
const E={
 reel:'<circle cx="50" cy="50" r="20" fill="url(#M)"/><circle cx="50" cy="50" r="5" fill="#0006"/>'+[0,1,2,3,4].map(i=>{const a=i*1.2566-1.57;return `<circle cx="${50+Math.cos(a)*11}" cy="${50+Math.sin(a)*11}" r="4.6" fill="#0007"/>`}).join('')+'<path d="M66 62q10 6 16 2" stroke="url(#M)" stroke-width="4" fill="none" stroke-linecap="round"/>',
 flame:'<path d="M50 26c4 10 15 14 15 28a15 15 0 0 1-30 0c0-8 5-11 6-17 3 4 4 7 4 10 3-6 5-13 5-21z" fill="url(#M)"/><path d="M50 48c3 5 7 7 7 12a7 7 0 0 1-14 0c0-4 4-6 7-12z" fill="#fff8" />',
 sigma:'<path d="M34 30h32v8H47l12 12-12 12h19v8H34v-6l14-14-14-14z" fill="url(#M)"/>',
 flask:'<path d="M44 28h12v14l13 22a5 5 0 0 1-4 7H35a5 5 0 0 1-4-7l13-22z" fill="url(#M)"/><path d="M37 60h26l3 5a2 2 0 0 1-2 3H36a2 2 0 0 1-2-3z" fill="#0005"/><circle cx="46" cy="56" r="2.5" fill="#fff9"/><circle cx="54" cy="50" r="1.8" fill="#fff9"/><rect x="42" y="25" width="16" height="5" rx="2" fill="url(#M)"/>',
 wave:'<path d="M26 50q6-14 12 0t12 0 12 0 12 0" stroke="url(#M)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M26 62q6-8 12 0t12 0 12 0 12 0" stroke="url(#M)" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>',
 dna:'<path d="M40 26c0 12 20 12 20 24s-20 12-20 24M60 26c0 12-20 12-20 24s20 12 20 24" stroke="url(#M)" stroke-width="4.5" fill="none" stroke-linecap="round"/>'+[33,41,59,67].map(y=>`<line x1="${y<50?43:43}" x2="57" y1="${y}" y2="${y}" stroke="url(#M)" stroke-width="2.5" opacity=".8"/>`).join(''),
 watch:'<circle cx="50" cy="53" r="19" fill="url(#M)"/><circle cx="50" cy="53" r="14" fill="#0006"/><rect x="46" y="27" width="8" height="7" rx="2" fill="url(#M)"/><path d="M50 53V43M50 53l7 4" stroke="url(#M)" stroke-width="3" stroke-linecap="round"/>',
 crown:'<path d="M28 64l-2-26 13 11 11-18 11 18 13-11-2 26z" fill="url(#M)"/><rect x="28" y="64" width="44" height="7" rx="2" fill="url(#M)"/><circle cx="50" cy="56" r="3.5" fill="#ff4d6d"/><circle cx="38" cy="58" r="2.5" fill="#5bb8ff"/><circle cx="62" cy="58" r="2.5" fill="#5bb8ff"/>',
 bulb:'<path d="M50 26a16 16 0 0 1 10 28c-2 2-3 4-3 7H43c0-3-1-5-3-7a16 16 0 0 1 10-28z" fill="url(#M)"/><rect x="43" y="63" width="14" height="4" rx="1.5" fill="url(#M)"/><rect x="45" y="69" width="10" height="4" rx="1.5" fill="url(#M)"/><path d="M45 48l5 6 5-6" stroke="#0006" stroke-width="2" fill="none"/>',
 cal:'<rect x="30" y="32" width="40" height="36" rx="6" fill="url(#M)"/><rect x="30" y="32" width="40" height="10" rx="5" fill="#0005"/><rect x="38" y="27" width="4" height="9" rx="2" fill="url(#M)"/><rect x="58" y="27" width="4" height="9" rx="2" fill="url(#M)"/><path d="M41 55l6 6 12-12" stroke="#0007" stroke-width="4" fill="none" stroke-linecap="round"/>',
 orbit:'<circle cx="42" cy="50" r="13" fill="none" stroke="url(#M)" stroke-width="5"/><circle cx="58" cy="50" r="13" fill="none" stroke="url(#M)" stroke-width="5"/><circle cx="42" cy="37" r="3.5" fill="url(#M)"/><circle cx="58" cy="63" r="3.5" fill="url(#M)"/>',
 card:'<rect x="31" y="30" width="28" height="38" rx="5" fill="url(#M)" transform="rotate(-10 45 49)"/><rect x="41" y="32" width="28" height="38" rx="5" fill="url(#M)" transform="rotate(8 55 51)" opacity=".85"/><path d="M56 38l-8 13h7l-4 12 10-15h-7z" fill="#0007"/>',
 moon:'<path d="M58 27a22 22 0 1 0 14 34 18 18 0 1 1-14-34z" fill="url(#M)"/><path d="M66 32l1.6 3.4 3.4 1.6-3.4 1.6L66 42l-1.6-3.4-3.4-1.6 3.4-1.6z" fill="url(#M)"/>',
 compass:'<circle cx="50" cy="50" r="21" fill="none" stroke="url(#M)" stroke-width="3"/><path d="M50 26l5 24-5 24-5-24z" fill="url(#M)"/><path d="M26 50l24-5 24 5-24 5z" fill="url(#M)" opacity=".7"/><circle cx="50" cy="50" r="3" fill="#0007"/>',
 target:'<circle cx="50" cy="50" r="20" fill="none" stroke="url(#M)" stroke-width="5"/><circle cx="50" cy="50" r="11" fill="none" stroke="url(#M)" stroke-width="5"/><circle cx="50" cy="50" r="3.5" fill="url(#M)"/><path d="M50 50l20-20M70 30l-2 8M70 30l-8 2" stroke="url(#M)" stroke-width="3" stroke-linecap="round"/>',
 level:'<path d="M50 24l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="url(#M)"/>'};
SR.BADGES=[
 {id:'reel',n:'Premiere Night',d:'Finish animated lessons',e:'reel',h:'#8b5cf6',sh:'circle',m:s=>s.stats.lessons||0,t:[1,10,25]},
 {id:'streak',n:'Hot Streak',d:'Study on consecutive days',e:'flame',h:'#ff6b2c',sh:'shield',m:s=>s.stats.bestStreak||0,t:[3,7,30]},
 {id:'math',n:'Number Cruncher',d:'Learn Maths topics',e:'sigma',h:'#1f9d55',sh:'hex',m:s=>SR.countLearned(s,'math'),t:[3,8,19]},
 {id:'chem',n:'Alchemist',d:'Learn Chemistry topics',e:'flask',h:'#7c3aed',sh:'hex',m:s=>SR.countLearned(s,'chem'),t:[3,6,10]},
 {id:'phys',n:'Wave Rider',d:'Learn Physics topics',e:'wave',h:'#e07b00',sh:'hex',m:s=>SR.countLearned(s,'phys'),t:[2,5,8]},
 {id:'bio',n:'Cell Whisperer',d:'Learn Biology topics',e:'dna',h:'#e11d74',sh:'hex',m:s=>SR.countLearned(s,'bio'),t:[3,7,13]},
 {id:'papers',n:'Paper Chaser',d:'Complete 10-minute papers',e:'watch',h:'#0ea5e9',sh:'circle',m:s=>s.stats.papers||0,t:[1,5,15]},
 {id:'perfect',n:'Flawless',d:'Score 100% on a paper',e:'crown',h:'#b45309',sh:'star',m:s=>s.stats.perfect||0,t:[1,3,10]},
 {id:'bot',n:'Teacher’s Pet',d:'Fully un-confuse Dum-Dum',e:'bulb',h:'#ca8a04',sh:'shield',m:s=>s.stats.botWins||0,t:[1,5,15]},
 {id:'planner',n:'Mastermind',d:'Add assessments to your calendar',e:'cal',h:'#0d9488',sh:'circle',m:s=>s.stats.planned||0,t:[1,3,8]},
 {id:'social',n:'Study Squad',d:'Make friends',e:'orbit',h:'#db2777',sh:'circle',m:s=>s.stats.friends||0,t:[1,3,8]},
 {id:'flash',n:'Flash Mob',d:'Review flashcards',e:'card',h:'#2563eb',sh:'diamond',m:s=>s.stats.cards||0,t:[20,100,300]},
 {id:'owl',n:'Night Owl',d:'Study after 10 pm',e:'moon',h:'#4338ca',sh:'shield',m:s=>s.stats.night||0,t:[1,5,15]},
 {id:'poly',n:'Polymath',d:'Learn a topic in different subjects',e:'compass',h:'#0f766e',sh:'star',m:s=>['math','chem','phys','bio'].filter(k=>SR.countLearned(s,k)>0).length,t:[2,3,4]},
 {id:'ace',n:'Sharpshooter',d:'Answer quick-check questions correctly',e:'target',h:'#dc2626',sh:'diamond',m:s=>s.stats.correct||0,t:[25,100,300]},
 {id:'lvl',n:'Rising Star',d:'Reach profile levels',e:'level',h:'#9333ea',sh:'star',m:s=>SR.levelOf(s.xp||0).lvl,t:[5,10,20]}];
SR.countLearned=(s,sub)=>SR.TOPICS.filter(t=>t.s===sub&&s.prog[t.id]&&s.prog[t.id].done).length;
SR.tierOf=(b,s)=>{const v=b.m(s);return b.t.filter(x=>v>=x).length};
const MET=[['#5c5c66','#9a9aa6','#3a3a42','#6c6c78'],['#ffd9b0','#d08a4c','#7a4116','#b86f37'],['#ffffff','#c9d1da','#5f6872','#9aa4ae'],['#fff7cc','#f5c443','#8a5a00','#d9a520']];
let uid=0;
SR.badgeSVG=function(b,tier,size){const k=++uid,m=MET[tier],g=`b${k}`;const h=tier?b.h:'#3a3a44';
  const poly=pts=>'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'Z';
  const sh=(R,attr)=>{let d;const P=(a,r)=>[50+Math.cos(a)*r,50+Math.sin(a)*r];
    if(b.sh==='circle')return `<circle cx="50" cy="50" r="${R}" ${attr}/>`;
    if(b.sh==='hex')d=poly([0,1,2,3,4,5].map(i=>P(-Math.PI/2+i*Math.PI/3,R*1.06)));
    if(b.sh==='diamond')d=poly([0,1,2,3].map(i=>P(-Math.PI/2+i*Math.PI/2,R*1.12)));
    if(b.sh==='star')d=poly([...Array(16)].map((_,i)=>P(-Math.PI/2+i*Math.PI/8,i%2?R*.88:R*1.04)));
    if(b.sh==='shield'){const t=50-R*.9,l=50-R*.95,r=50+R*.95;d=`M${l} ${t} Q50 ${t-R*.18} ${r} ${t} L${r} ${50+R*.1} Q${r} ${50+R*.75} 50 ${50+R*1.1} Q${l} ${50+R*.75} ${l} ${50+R*.1}Z`}
    return `<path d="${d}" ${attr}/>`};
  let s=`<svg viewBox="0 0 100 100" width="${size||132}" height="${size||132}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${b.n}"><defs>
  <linearGradient id="M" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".45" stop-color="${m[1]}"/><stop offset=".55" stop-color="${m[3]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient>
  <linearGradient id="F${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".5" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient>
  <radialGradient id="E${g}" cx=".38" cy=".3" r=".9"><stop offset="0" stop-color="${h}" stop-opacity="1"/><stop offset=".6" stop-color="${h}" stop-opacity=".75"/><stop offset="1" stop-color="#0b0b12"/></radialGradient>
  <radialGradient id="G${g}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${tier?h:'#000'}" stop-opacity=".55"/><stop offset="1" stop-color="${h}" stop-opacity="0"/></radialGradient>
  <clipPath id="C${g}">${sh(27,'')}</clipPath></defs>`;
  s=s.replace(/url\(#M\)/g,`url(#F${g})`).replace('id="M"','id="M'+g+'"');
  if(tier>=3){s+=`<g opacity=".9">`;for(let i=0;i<16;i++){const a=i/16*Math.PI*2;s+=`<path d="M50 50 L${50+Math.cos(a-.09)*49} ${50+Math.sin(a-.09)*49} L${50+Math.cos(a+.09)*49} ${50+Math.sin(a+.09)*49}Z" fill="${m[1]}" opacity="${i%2?.25:.45}"/>`}s+='</g>'}
  s+=`<circle cx="50" cy="50" r="46" fill="url(#G${g})"/>`;
  if(tier>=2){for(const sd of[-1,1])for(let i=0;i<6;i++){const a=Math.PI/2+sd*(.5+i*.36),x=50+Math.cos(a)*40,y=50+Math.sin(a)*40;s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="3.2" fill="url(#F${g})" transform="rotate(${(a*180/Math.PI+90*sd).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}}
  s+=sh(36,`fill="url(#F${g})"`)+sh(33,`fill="${m[2]}"`)+sh(31.5,`fill="url(#F${g})"`)+sh(28,`fill="url(#E${g})"`);
  s+=`<g clip-path="url(#C${g})" opacity=".18">`;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;s+=`<path d="M50 50L${50+Math.cos(a)*40} ${50+Math.sin(a)*40}L${50+Math.cos(a+.18)*40} ${50+Math.sin(a+.18)*40}Z" fill="#fff"/>`}s+=`</g>`;
  s+=`<g clip-path="url(#C${g})"><ellipse cx="40" cy="30" rx="26" ry="12" fill="#fff" opacity=".14" transform="rotate(-25 40 30)"/></g>`;
  s+=`<g style="filter:drop-shadow(0 1.5px 1px rgba(0,0,0,.55))">${E[b.e].replace(/url\(#M\)/g,`url(#F${g})`)}</g>`;
  s+=`<path d="M20 78 L28 72 H72 L80 78 L72 84 H28Z" fill="${tier?h:'#2a2a33'}" stroke="url(#F${g})" stroke-width="1.6"/><path d="M14 80l8-4v8z M86 80l-8-4v8z" fill="${m[2]}"/>`;
  s+=`<text x="50" y="81.2" text-anchor="middle" font-family="Montserrat,Inter,sans-serif" font-weight="800" font-size="7" fill="#fff" letter-spacing=".5">${tier?['','I','II','III'][tier]:'LOCKED'}</text>`;
  if(tier>=1)[[18,22,2.2],[83,26,1.6],[80,60,1.3]].forEach(([x,y,r])=>s+=`<path d="M${x} ${y-r*2}L${x+r*.6} ${y-r*.6}L${x+r*2} ${y}L${x+r*.6} ${y+r*.6}L${x} ${y+r*2}L${x-r*.6} ${y+r*.6}L${x-r*2} ${y}L${x-r*.6} ${y-r*.6}Z" fill="#fff" opacity=".9"/>`);
  if(!tier)s+=`<g transform="translate(72 26) scale(.8)"><circle r="11" fill="#18181f" stroke="#777"/><rect x="-6" y="-2" width="12" height="9" rx="2" fill="#9a9aa6"/><path d="M-3.6 -2v-3a3.6 3.6 0 0 1 7.2 0v3" stroke="#9a9aa6" stroke-width="2" fill="none"/></g>`;
  return s+'</svg>'};
SR.levelOf=xp=>{let l=1,need=120,acc=0;while(xp>=acc+need){acc+=need;l++;need=Math.round(120+l*45)}return{lvl:l,into:xp-acc,need,pct:(xp-acc)/need}};
})();
