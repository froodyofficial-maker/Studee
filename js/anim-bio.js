/* Studee scenes: biology */
(function(){
const SR=window.SR,W=SR.W,T=SR.T,A=SR.A,r2=SR.r2;

/* ===== Cells ===== */
const ORG={nucleus:'Nucleus: holds DNA and controls the cell',membrane:'Cell membrane: controls what enters and leaves',cyto:'Cytoplasm: jelly where most reactions happen',mito:'Mitochondria: aerobic respiration releases energy',ribo:'Ribosomes: make proteins',wall:'Cell wall: rigid support (cellulose in plants)',chloro:'Chloroplasts: photosynthesis (contain chlorophyll)',vac:'Permanent vacuole: cell sap keeps the cell firm',dna:'Loop of DNA: free in the cytoplasm, no nucleus',plasmid:'Plasmids: small extra DNA rings (used in GM!)',flag:'Flagellum: whip-like tail for swimming',capsule:'Slime capsule: protects the bacterium'};
W.cell=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;let sel=o.sel||null;
  function render(){const k=o.kind,cx=c.mini?w/2:w*.4,cy=h*.5,R=Math.min(h*.4,w*.3);let g='';const hit=(id,s)=>`<g class="sr-hit ${A(c,'sr-pop')}" data-o="${id}" style="--dl:${'nucleus membrane cyto mito ribo wall chloro vac dna plasmid flag capsule'.split(' ').indexOf(id)*.1}s" opacity="${sel&&sel!==id?.45:1}">${s}</g>`;
    if(k==='bact'){const rx=R*1.15,ry=R*.55;
      g+=hit('flag',`<path d="M${cx+rx} ${cy} q30 -26 60 0 t60 0 t50 -10" fill="none" stroke="#c9b37a" stroke-width="4" class="sr-float"/>`);
      g+=hit('capsule',`<rect x="${cx-rx-12}" y="${cy-ry-12}" width="${2*rx+24}" height="${2*ry+24}" rx="${ry+12}" fill="none" stroke="#c9b37a" stroke-opacity=".5" stroke-width="10"/>`);
      g+=hit('wall',`<rect x="${cx-rx}" y="${cy-ry}" width="${2*rx}" height="${2*ry}" rx="${ry}" fill="#2b2433" stroke="#7bd88f" stroke-width="6"/>`);
      g+=hit('membrane',`<rect x="${cx-rx+7}" y="${cy-ry+7}" width="${2*rx-14}" height="${2*ry-14}" rx="${ry-7}" fill="#3a2f45" stroke="#ff9ccf" stroke-width="2.5"/>`);
      g+=hit('dna',`<path d="M${cx-60} ${cy} c20 -40 60 -40 70 -10 s40 40 60 0 s-20 -40 -50 -10 s-50 40 -80 20" fill="none" stroke="#5bb8ff" stroke-width="3"/>`);
      g+=hit('plasmid',`<circle cx="${cx+rx*.55}" cy="${cy-ry*.35}" r="10" fill="none" stroke="#ffd84f" stroke-width="3"/><circle cx="${cx-rx*.6}" cy="${cy+ry*.35}" r="8" fill="none" stroke="#ffd84f" stroke-width="3"/>`);
      let rb='';for(let i=0;i<22;i++){const a=i*2.4,rr=(i%5)/5;rb+=`<circle cx="${cx+Math.cos(a)*rx*.75*rr+((i*37)%40-20)}" cy="${cy+Math.sin(a)*ry*.6*rr}" r="2.6" fill="#e9e9ee"/>`}g+=hit('ribo',rb)}
    else{const plant=k==='plant';
      if(plant){g+=hit('wall',`<rect x="${cx-R*1.05}" y="${cy-R*.85}" width="${R*2.1}" height="${R*1.7}" rx="16" fill="#1f3326" stroke="#7bd88f" stroke-width="8"/>`);
        g+=hit('membrane',`<rect x="${cx-R*1.05+9}" y="${cy-R*.85+9}" width="${R*2.1-18}" height="${R*1.7-18}" rx="10" fill="#26382c" stroke="#ff9ccf" stroke-width="2.5"/>`);
        g+=hit('vac',`<rect x="${cx-R*.55}" y="${cy-R*.5}" width="${R*1.1}" height="${R*.95}" rx="40" fill="#2f5e7a" fill-opacity=".7" stroke="#5bb8ff" stroke-width="2"/>`);
        let ch='';[[-.85,-.6],[.8,-.62],[-.85,.55],[.78,.58],[0,-.7],[.2,.7]].forEach(([a,b])=>ch+=`<ellipse cx="${cx+a*R}" cy="${cy+b*R}" rx="18" ry="10" fill="#3fbf5f" stroke="#95FF50" class="sr-float"/>`);g+=hit('chloro',ch)}
      else{let d='';for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,rr=R*(1+.06*Math.sin(a*5)+.04*Math.cos(a*3));d+=(i?'L':'M')+(cx+Math.cos(a)*rr*1.15)+' '+(cy+Math.sin(a)*rr*.82)}
        g+=hit('membrane',`<path d="${d}Z" fill="#33262f" stroke="#ff9ccf" stroke-width="3"/>`)}
      g+=hit('cyto',`<circle cx="${cx-R*.7}" cy="${cy+R*.1}" r="5" fill="#ff9ccf" opacity=".5"/><circle cx="${cx+R*.6}" cy="${cy+R*.2}" r="4" fill="#ff9ccf" opacity=".5"/>`);
      const nx=plant?cx+R*.68:cx,ny=plant?cy+R*.05:cy;g+=hit('nucleus',`<circle cx="${nx}" cy="${ny}" r="${R*(plant?.2:.3)}" fill="#5a3f7a" stroke="#B48CFF" stroke-width="3"/><circle cx="${nx}" cy="${ny}" r="${R*(plant?.07:.1)}" fill="#B48CFF"/>`);
      let mi='';[[-.6,-.4,.5],[.55,-.4,-.4],[-.5,.45,.2],[.5,.45,1]].forEach(([a,b,r])=>{if(plant&&a>0&&b>0)return;mi+=`<g transform="translate(${cx+a*R} ${cy+b*R}) rotate(${r*60})"><ellipse rx="20" ry="10" fill="#d9803f"/><path d="M-14 0 q4 -7 7 0 t7 0 t7 0" fill="none" stroke="#ffd84f" stroke-width="1.6"/></g>`});g+=hit('mito',mi);
      let rb='';for(let i=0;i<26;i++){const a=i*2.4,rr=.45+(i%4)*.12;rb+=`<circle cx="${cx+Math.cos(a)*R*rr*1.05}" cy="${cy+Math.sin(a)*R*rr*.75}" r="2.6" fill="#e9e9ee"/>`}g+=hit('ribo',rb)}
    if(!c.mini){const tx=w>700?w*.74:16,ty=w>700?h*.3:h-40;g+=T(tx,ty,{animal:'Animal cell (eukaryotic)',plant:'Plant cell (eukaryotic)',bact:'Bacterium (prokaryotic)'}[k],'b',`fill="${col}"`);
      if(sel){const [a,b]=ORG[sel].split(': ');g+=T(tx,ty+26,a,'b')+T(tx,ty+46,b,'m')}else g+=T(tx,ty+26,k==='bact'?'no nucleus, much smaller (~1–5 µm)':'has a nucleus (~10–100 µm)','m')}
    svg.innerHTML=g}
  c.on(svg,'click',e=>{const t=e.target.closest('[data-o]');sel=t?t.dataset.o:null;if(sel)o.tap=sel;render()});
  if(!c.mini){c.seg('kind','cell',[['animal','animal'],['plant','plant'],['bact','bacterium']],()=>{sel=null;render()});c.hint('tap a part')}
  render();
};

/* ===== Microscope ===== */
W.scope=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;
  function render(){const mag=o.mag,cx=c.mini?w/2:w*.33,cy=h/2,R=Math.min(h*.44,w*.3);const z=mag/40;let g=`<defs><clipPath id="fov"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><filter id="bl"><feGaussianBlur stdDeviation="${Math.abs(o.focus-50)/12}"/></filter></defs>`;
    g+=`<circle cx="${cx}" cy="${cy}" r="${R+10}" fill="#000"/><g clip-path="url(#fov)"><rect x="${cx-R}" y="${cy-R}" width="${2*R}" height="${2*R}" fill="#f3ead8"/><g filter="url(#bl)">`;
    const cw=22*z,ch=10*z;for(let j=-12;j<12;j++)for(let i=-8;i<8;i++){const x=cx+i*cw+(j%2?cw/2:0),y=cy+j*ch;if(Math.abs(x-cx)>R+cw||Math.abs(y-cy)>R+ch)continue;g+=`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#f6d9c6" stroke="#b46a8a" stroke-width="${Math.max(.6,z*.4)}"/>`;if(z>1.5)g+=`<ellipse cx="${x+cw*.35}" cy="${y+ch/2}" rx="${ch*.18}" ry="${ch*.14}" fill="#8a3a6a"/>`}
    if(mag>=1000)for(let i=0;i<14;i++){const x=cx-R+((i*97)%(2*R)),y=cy-R+((i*53)%(2*R));g+=`<rect x="${x}" y="${y}" width="${z*1.6}" height="${z*.6}" rx="${z*.3}" fill="#4a2a8a" transform="rotate(${i*25} ${x} ${y})"/>`}
    g+='</g></g>';const bar=50*z;g+=`<line x1="${cx-bar/2}" x2="${cx+bar/2}" y1="${cy+R-22}" y2="${cy+R-22}" stroke="#08080b" stroke-width="4"/>`+T(cx,cy+R-30,'50 µm','','text-anchor="middle" fill="#08080b"');
    if(!c.mini){const tx=w*.62;const act=50,img=act*mag/1000;g+=T(tx,h*.24,`× ${mag}`,'big',`fill="${col}"`)+T(tx,h*.24+26,'eyepiece ×10 × objective ×'+mag/10,'m')+T(tx,h*.24+64,'magnification = image size ÷ actual size','b')+T(tx,h*.24+88,`a ${act} µm cell looks ${r2(img)} mm wide`,'m')+T(tx,h*.24+108,`(${r2(img)} mm ÷ ${act/1000} mm = ×${mag})`,'m')+T(tx,h*.24+140,mag>=1000?'now you can see tiny bacteria (purple rods)':'onion cells with nuclei: zoom further for bacteria','m')}
    svg.innerHTML=g}
  if(!c.mini){c.seg('mag','objective',[[40,'×40'],[100,'×100'],[400,'×400'],[1000,'×1000']],render);c.slider('focus','fine focus',0,100,1,v=>Math.abs(v-50)<4?'sharp':'blurry',render)}
  render();
};

/* ===== DNA helix + transcription ===== */
W.dna=function(c,o){
  const cv=c.canvas(),x=cv.ctx,w=c.W,h=c.H,col=c.col;let t=0,unz=0,go=!!o.go;const seq='ATGCCGTAGCTTAGGCAT';const pair={A:'T',T:'A',C:'G',G:'C'},rna={A:'U',T:'A',C:'G',G:'C'},bc={A:'#ff6b6b',T:'#ffd84f',C:'#5bb8ff',G:'#95FF50',U:'#ff9ccf'};
  function draw(){x.clearRect(0,0,w,h);const n=seq.length,dx=(w-60)/n,cy=h*.42,amp=Math.min(70,h*.2);
    for(let i=0;i<n;i++){const X=30+i*dx+dx/2,ph=i*.55+t,s1=Math.sin(ph),y1=cy-s1*amp,y2=cy+s1*amp,open=go&&i<unz*n;const front=Math.cos(ph)>0;
      const b1=seq[i],b2=pair[b1];x.globalAlpha=front?1:.45;
      if(!open){x.strokeStyle=bc[b1];x.lineWidth=5;x.beginPath();x.moveTo(X,y1);x.lineTo(X,cy);x.stroke();x.strokeStyle=bc[b2];x.beginPath();x.moveTo(X,cy);x.lineTo(X,y2);x.stroke()}
      else{const Y1=cy-amp-20,Y2=cy+amp+20;x.strokeStyle=bc[b1];x.lineWidth=5;x.beginPath();x.moveTo(X,Y1);x.lineTo(X,Y1+18);x.stroke();x.strokeStyle=bc[b2];x.beginPath();x.moveTo(X,Y2);x.lineTo(X,Y2-18);x.stroke();
        x.globalAlpha=1;x.fillStyle=bc[rna[b2]];x.fillRect(X-6,Y2-60,12,16);x.fillStyle='#08080b';x.font='700 10px Inter';x.fillText(rna[b2],X-3.5,Y2-48)}
      x.globalAlpha=1;x.fillStyle='#e9e9ee';x.beginPath();x.arc(X,open?cy-amp-20:y1,5,0,7);x.fill();x.fillStyle='#cfcfd6';x.beginPath();x.arc(X,open?cy+amp+20:y2,5,0,7);x.fill();
      if(dx>22&&front&&!open){x.fillStyle='#fff';x.font='700 11px Inter';x.fillText(b1,X+6,(y1+cy)/2)}}
    if(!c.mini){x.fillStyle=col;x.font='700 18px Montserrat';x.fillText(go?'Transcription: DNA → mRNA':'DNA double helix',20,h-62);x.fillStyle='#a3a3ad';x.font='500 13px Inter';
      x.fillText(go?'the strand unzips; RNA copies it, using U (uracil) instead of T. mRNA is single-stranded.':'A pairs with T, C pairs with G. Two strands, sugar-phosphate backbone, bases inside.',20,h-38);
      x.fillText('DNA: double strand, deoxyribose, T · RNA: single strand, ribose, U',20,h-16)}}
  if(!c.mini){c.btn('Unzip & transcribe',()=>{go=true;unz=0},true);c.btn('Zip back up',()=>{go=false;unz=0})}
  c.loop(dt=>{t+=dt*(SR.RM?0:.8);if(go)unz=Math.min(1,unz+dt*.25);draw()});
};

/* ===== Genetic modification ===== */
W.gm=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;let k=0;
  function render(){let g='';const y1=h*.22,y2=h*.62,L=Math.min(w*.4,340),x0=20;const step=k;
    g+=T(x0,y1-24,'1. Donor DNA (e.g. a bacterium with a pest-resistance gene)','b');
    g+=`<rect x="${x0}" y="${y1}" width="${L}" height="16" rx="8" fill="#5bb8ff" opacity=".6"/>`;
    const gx=x0+L*.4,gw=L*.25,mv=SR.clamp(step-1,0,1),tx=SR.lerp(gx,w*.62+20,SR.ease(mv)),ty=SR.lerp(y1,y2,SR.ease(mv));
    if(step>.3){const s=SR.clamp((step-.3)/.5,0,1);g+=`<g opacity="${1-SR.clamp(step-1,0,1)}"><path d="M${gx-6} ${y1-22+s*10} l6 14 l6 -14" stroke="#fff" fill="none" stroke-width="2"/><path d="M${gx+gw-6} ${y1-22+s*10} l6 14 l6 -14" stroke="#fff" fill="none" stroke-width="2"/></g>`;if(step<1.2)g+=T(gx+gw+16,y1+12,'✂ enzymes cut it out','m')}
    g+=`<rect x="${tx}" y="${ty}" width="${gw}" height="16" rx="4" fill="${col}" style="filter:drop-shadow(0 0 8px ${col})"/>`+T(tx,ty-6,'useful gene','',`fill="${col}" style="font-size:12px"`);
    const px=w*.62+20+gw/2,py=y2+8,pr=Math.min(70,h*.18);g+=`<circle cx="${px}" cy="${py}" r="${pr}" fill="none" stroke="#ffd84f" stroke-width="10" stroke-dasharray="${step>1.9?'none':(2*Math.PI*pr-gw)+' '+gw}" transform="rotate(-90 ${px} ${py})" opacity=".75"/>`+T(px,py+pr+26,'2. vector: plasmid or virus','m','text-anchor="middle"');
    if(step>2){const s=SR.clamp(step-2,0,1);g+=`<g opacity="${s}"><rect x="${x0}" y="${y2-40}" width="${L*.9}" height="${pr*2}" rx="20" fill="#1f3326" stroke="#7bd88f" stroke-width="4"/>`;for(let i=0;i<5;i++)g+=`<path d="M${x0+30+i*L*.16} ${y2+pr*1.4} q-10 -40 0 -${60+i*6} q10 20 0 ${60+i*6}" fill="#3fbf5f"/>`;g+=T(x0+16,y2-12,'3. crop cells take up the gene → GM crop','b')+T(x0+16,y2+10,'pest-resistant, higher yield, less spraying','m')+'</g>'}
    if(!c.mini)g+=T(20,h-18,'GMO: an organism whose DNA was changed by adding a gene from another organism','m');svg.innerHTML=g}
  function play(){k=0;c.loop(dt=>{k+=dt*.55;render();return k<3.2})}
  if(!c.mini)c.btn('▶ Replay',play,true);render();c.later(play,500);
};

/* ===== Punnett square ===== */
W.punnett=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;let k=0;
  function render(){const a=o.p1.split(''),b=o.p2.split(''),S=Math.min(h*.26,w*.15),ox=c.mini?w/2-S:w*.3-S,oy=h*.5-S+10;let g='';const dom=x=>x.includes('P');
    a.forEach((al,i)=>g+=T(ox+S*i+S/2,oy-16,al,'big',`text-anchor="middle" fill="${col}"`));b.forEach((al,j)=>g+=T(ox-22,oy+S*j+S/2+8,al,'big',`text-anchor="middle" fill="#B48CFF"`));
    if(!c.mini)g+=T(ox,oy-52,'parent 1: '+o.p1,'b',`fill="${col}"`)+T(ox-60,oy+2*S+34,'parent 2: '+o.p2,'b','fill="#B48CFF"');
    let cnt={d:0,r:0},gen={};for(let j=0;j<2;j++)for(let i=0;i<2;i++){const gt=[a[i],b[j]].sort((x,y)=>x>y?1:-1).join(''),on=k>(j*2+i)*.25,D=dom(gt);gen[gt]=(gen[gt]||0)+1;D?cnt.d++:cnt.r++;
      g+=`<rect x="${ox+S*i+3}" y="${oy+S*j+3}" width="${S-6}" height="${S-6}" rx="14" fill="${on?(D?'#8b5cf6':'#f2f2f2'):'rgba(255,255,255,.05)'}" fill-opacity="${on?.85:1}" stroke="rgba(255,255,255,.2)"/>`;if(on)g+=T(ox+S*i+S/2,oy+S*j+S/2+8,gt,'big',`text-anchor="middle" fill="${D?'#fff':'#08080b'}"`)}
    if(!c.mini&&k>1){const tx=w*.58;g+=T(tx,h*.3,'Offspring','b')+T(tx,h*.3+28,`${cnt.d*25}% purple · ${cnt.r*25}% white`,'big',`fill="${col}"`)+T(tx,h*.3+54,'phenotype ratio '+cnt.d+' : '+cnt.r,'m')+T(tx,h*.3+76,'genotypes: '+Object.entries(gen).map(([g_,n])=>g_+' '+n*25+'%').join(', '),'m');
      g+=T(tx,h*.3+112,'P = purple (dominant), p = white (recessive)','m')+T(tx,h*.3+132,'pp is the only way to show white','m')}
    svg.innerHTML=g}
  function play(){k=0;c.loop(dt=>{k+=dt*1.1;render();return k<1.4})}
  if(!c.mini){c.seg('p1','parent 1',[['PP','PP'],['Pp','Pp'],['pp','pp']],play);c.seg('p2','parent 2',[['PP','PP'],['Pp','Pp'],['pp','pp']],play)}
  render();c.later(play,300);
};

/* ===== Mitosis ===== */
const STG=['Interphase: cell grows, DNA copies itself','Prophase: chromosomes coil up and become visible','Metaphase: chromosomes line up in the middle','Anaphase: spindle fibres pull the copies apart','Telophase: two new nuclei form','Cytokinesis: cytoplasm splits: two identical cells'];
W.mitosis=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;let s=o.s||0,auto=o.auto!==false;
  function render(){const cx=c.mini?w/2:w*.4,cy=h*.47,R=Math.min(h*.36,w*.26),st=Math.floor(s),f=SR.ease(s-st);let g='';
    const pinch=st>=5?f:0,sep=st>=3?(st===3?f:1):0;const cw=R*(1+sep*.35),ch=R*.8*(1-pinch*.0);
    if(pinch>0){g+=`<ellipse cx="${cx-cw*.52}" cy="${cy}" rx="${cw*.55}" ry="${ch}" fill="#33262f" stroke="#ff9ccf" stroke-width="3"/><ellipse cx="${cx+cw*.52}" cy="${cy}" rx="${cw*.55}" ry="${ch}" fill="#33262f" stroke="#ff9ccf" stroke-width="3"/>`;
      g+=`<ellipse cx="${cx}" cy="${cy}" rx="${cw*.2*(1-pinch)}" ry="${ch*(1-pinch)}" fill="#33262f"/>`}
    else g+=`<ellipse cx="${cx}" cy="${cy}" rx="${cw}" ry="${ch}" fill="#33262f" stroke="#ff9ccf" stroke-width="3"/>`;
    const chrom=[['#ff6b6b',-.35],['#5bb8ff',-.12],['#ff6b6b',.12],['#5bb8ff',.35]];
    if(st===0){g+=`<circle cx="${cx}" cy="${cy}" r="${R*.38}" fill="#5a3f7a" stroke="#B48CFF" stroke-width="2"/>`;chrom.forEach(([cl,o_],i)=>g+=`<path d="M${cx-20+i*10} ${cy-20} q${10+f*10} 15 0 ${20} t0 ${18}" stroke="${cl}" stroke-width="2.5" fill="none" opacity=".7"/>`)}
    else{if(st===1)g+=`<circle cx="${cx}" cy="${cy}" r="${R*.38}" fill="none" stroke="#B48CFF" stroke-dasharray="6 6" opacity="${1-f}"/>`;
      if(st>=2&&st<5){const L=cw*(st===2?.9*f+.1:.9);g+=`<g opacity=".5">`;chrom.forEach(([,o_])=>{g+=`<line x1="${cx-L}" y1="${cy}" x2="${cx}" y2="${cy+o_*R*1.4}" stroke="#e9e9ee" stroke-width="1"/><line x1="${cx+L}" y1="${cy}" x2="${cx}" y2="${cy+o_*R*1.4}" stroke="#e9e9ee" stroke-width="1"/>`});g+='</g>'}
      chrom.forEach(([cl,o_],i)=>{let x=cx+(i-1.5)*R*.3,y=cy+(i%2?-1:1)*R*.25;if(st===1){x=SR.lerp(x,x,f)}if(st>=2){const k=st===2?f:1;x=SR.lerp(cx+(i-1.5)*R*.3,cx,k);y=SR.lerp(cy+(i%2?-1:1)*R*.25,cy+o_*R*1.4,k)}
        const d=sep*cw*.62;const arm=(X,Y,dir)=>`<path d="M${X-dir*6} ${Y-12} L${X} ${Y} L${X-dir*6} ${Y+12}" stroke="${cl}" stroke-width="6" stroke-linecap="round" fill="none"/>`;
        if(sep===0)g+=`<path d="M${x-8} ${y-12} L${x+8} ${y+12} M${x+8} ${y-12} L${x-8} ${y+12}" stroke="${cl}" stroke-width="6" stroke-linecap="round" opacity="${st===1?f:1}"/>`;
        else g+=arm(x-d,y,-1)+arm(x+d,y,1)});
      if(st>=4){const op=st===4?f:1;[-1,1].forEach(sd=>g+=`<circle cx="${cx+sd*cw*.62}" cy="${cy}" r="${R*.3}" fill="none" stroke="#B48CFF" stroke-width="2" opacity="${op}"/>`)}}
    if(!c.mini){const[a,b]=STG[st].split(': ');g+=T(20,h-46,a,'big',`fill="${col}"`)+T(20,h-20,b,'m');
      const rx=w-110,ry=90,rr=58;['G1','S','G2','M'].forEach((p,i)=>{const a0=-Math.PI/2+i*Math.PI/2,a1=a0+Math.PI/2-.08,on=(st===0&&i<3&&Math.floor(f*3)===i)||(st>0&&i===3);g+=`<path d="M${rx+Math.cos(a0)*rr} ${ry+Math.sin(a0)*rr} A${rr} ${rr} 0 0 1 ${rx+Math.cos(a1)*rr} ${ry+Math.sin(a1)*rr}" stroke="${on?col:'rgba(255,255,255,.15)'}" stroke-width="12" fill="none"/>`+T(rx+Math.cos(a0+.75)*(rr+24)-8,ry+Math.sin(a0+.75)*(rr+24)+4,p,'m')});g+=T(rx,ry+5,'cell cycle','m','text-anchor="middle" style="font-size:11px"')}
    svg.innerHTML=g}
  if(!c.mini){c.btn('◀',()=>{auto=false;s=Math.max(0,Math.floor(s)-1);render()});c.btn('▶',()=>{auto=false;s=Math.min(5.99,Math.floor(s)+1);render()});c.btn('Auto play',()=>{auto=true})}
  c.loop(dt=>{if(auto&&!SR.RM){s+=dt*.32;if(s>=6)s=0}else if(o.to!=null&&s<o.to){s=Math.min(o.to,s+dt*.7)}o.s=s;render()});
};

/* ===== Cancer: controlled vs uncontrolled division ===== */
W.tumour=function(c,o){
  const cv=c.canvas(),x=cv.ctx,w=c.W,h=c.H,col=c.col;const S=c.mini?14:18,cols=Math.floor(w/S),rows=Math.floor((h-(c.mini?0:60))/S);let grid,acc=0;
  function reset(){grid=new Array(cols*rows).fill(0);const m=Math.floor(rows/2)*cols+Math.floor(cols/2);grid[m]=1;grid[m+3]=1;grid[m-cols*2-4]=1;grid[m+cols*3+6]=1}
  reset();
  function step(){const n=grid.slice();for(let i=0;i<grid.length;i++){if(!grid[i])continue;const cx=i%cols,cy=Math.floor(i/cols);const nb=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].map(([dx,dy])=>[cx+dx,cy+dy]).filter(([a,b])=>a>=0&&b>=0&&a<cols&&b<rows);
      const free=nb.filter(([a,b])=>!grid[b*cols+a]);const mut=grid[i]===2;
      if(free.length&&Math.random()<(mut?.5:.18)&&(mut||free.length>2)){const[a,b]=free[Math.floor(Math.random()*free.length)];n[b*cols+a]=grid[i]}
      if(mut&&!free.length&&Math.random()<.08){n[i]=2}}grid=n}
  function draw(){x.clearRect(0,0,w,h);for(let i=0;i<grid.length;i++){if(!grid[i])continue;const X=(i%cols)*S,Y=Math.floor(i/cols)*S;x.fillStyle=grid[i]===2?'#ff4d6d':'#7bd88f';x.globalAlpha=grid[i]===2?.95:.65;x.beginPath();x.arc(X+S/2,Y+S/2,S/2-1.5,0,7);x.fill()}x.globalAlpha=1;
    if(!c.mini){const m=grid.filter(v=>v===2).length;x.fillStyle='#e9e9ee';x.font='700 16px Montserrat';x.fillText(m?`${m} mutated cells: ignoring the “stop” signals → tumour`:'normal cells stop dividing when crowded (contact inhibition)',16,h-36);x.fillStyle='#a3a3ad';x.font='500 13px Inter';x.fillText('tap a cell to mutate it (e.g. damage from UV, smoking or pollutants)',16,h-14)}}
  c.on(cv,'click',e=>{const r=cv.getBoundingClientRect(),i=Math.floor((e.clientY-r.top)*h/r.height/S)*cols+Math.floor((e.clientX-r.left)*w/r.width/S);if(grid[i])grid[i]=2;else{let best=-1,bd=1e9;grid.forEach((v,j)=>{if(v){const d=Math.abs(j%cols-i%cols)+Math.abs(Math.floor(j/cols)-Math.floor(i/cols));if(d<bd){bd=d;best=j}}});if(best>=0)grid[best]=2}});
  if(!c.mini){c.btn('Reset',reset);c.btn('Mutate a cell',()=>{const live=grid.map((v,i)=>v===1?i:-1).filter(i=>i>=0);if(live.length)grid[live[Math.floor(Math.random()*live.length)]]=2},true)}
  if(o.auto)c.later(()=>{const m=Math.floor(rows/2)*cols+Math.floor(cols/2);grid[m]=2},4000);
  c.loop(dt=>{acc+=dt;if(acc>.12){acc=0;step()}draw()});
};

/* ===== Disease spread (SIR) ===== */
W.spread=function(c,o){
  const cv=c.canvas(),x=cv.ctx,w=c.W,h=c.H,col=c.col;const ph=c.mini?0:70,H=h-ph;let P=[],hist=[],tt=0;
  const cities=[[w*.2,H*.5],[w*.5,H*.3],[w*.8,H*.6]];
  function reset(){P=[];hist=[];tt=0;const n=c.mini?90:160;for(let i=0;i<n;i++){const ci=i%3,[cx,cy]=cities[ci];P.push({x:cx+(Math.random()-.5)*w*.22,y:cy+(Math.random()-.5)*H*.5,vx:(Math.random()-.5)*40,vy:(Math.random()-.5)*40,s:Math.random()*100<o.vax?'R':'S',ci,t:0,home:ci})}const z=P.find(p=>p.s==='S');if(z){z.s='I'}}
  reset();
  c.loop(dt=>{if(SR.RM)dt*=.3;tt+=dt;const cr=o.hyg/100;
    P.forEach(p=>{const[cx,cy]=cities[p.ci];p.vx+=(cx-p.x)*dt*.8+(Math.random()-.5)*60*dt;p.vy+=(cy-p.y)*dt*.8+(Math.random()-.5)*60*dt;p.vx*=.98;p.vy*=.98;p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(o.travel&&Math.random()<.004)p.ci=Math.floor(Math.random()*3);if(p.s==='I'){p.t+=dt;if(p.t>6)p.s='R'}});
    for(const a of P)if(a.s==='I')for(const b of P)if(b.s==='S'&&Math.abs(a.x-b.x)<10&&Math.abs(a.y-b.y)<10&&Math.random()<(1-cr)*.2)b.s='I';
    if(Math.floor(tt*4)>hist.length)hist.push(P.filter(p=>p.s==='I').length);
    x.clearRect(0,0,w,h);cities.forEach(([cx,cy],i)=>{x.fillStyle='rgba(255,255,255,.04)';x.beginPath();x.ellipse(cx,cy,w*.14,H*.32,0,0,7);x.fill()});
    if(o.travel){x.strokeStyle='rgba(255,255,255,.12)';x.setLineDash([4,6]);x.beginPath();x.moveTo(...cities[0]);x.lineTo(...cities[1]);x.lineTo(...cities[2]);x.stroke();x.setLineDash([])}
    P.forEach(p=>{x.fillStyle=p.s==='I'?'#ff4d6d':p.s==='R'?'#5bb8ff':'#e9e9ee';x.beginPath();x.arc(p.x,p.y,p.s==='I'?4.2:3,0,7);x.fill()});
    if(!c.mini){const by=h-ph+8,bh=ph-22,mx=P.length;x.fillStyle='rgba(255,255,255,.05)';x.fillRect(16,by,w-32,bh);x.strokeStyle='#ff4d6d';x.lineWidth=2;x.beginPath();hist.slice(-200).forEach((v,i,ar)=>{const X=16+i/(Math.max(ar.length,200))*(w-32),Y=by+bh-v/mx*bh;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke();
      const I=P.filter(p=>p.s==='I').length,R=P.filter(p=>p.s==='R').length;x.fillStyle='#e9e9ee';x.font='600 13px Inter';x.fillText(`infected ${I} · recovered/immune ${R} · peak ${Math.max(0,...hist)}`,22,by+16)}
    if(tt>40&&!P.some(p=>p.s==='I'))reset()});
  if(!c.mini){c.slider('vax','vaccinated',0,90,10,v=>v+'%',reset);c.slider('hyg','hygiene (hand-washing, masks)',0,90,10,v=>v+'%',()=>{});c.seg('travel','travel between cities',[[true,'global travel'],[false,'borders closed']],()=>{});c.btn('Restart',reset,true)}
};

/* ===== Food chains, pyramids, biomagnification ===== */
const LV=[['Sun / producers','grass, algae','#95FF50'],['Primary consumer','grasshopper, zooplankton','#ffd84f'],['Secondary consumer','frog, small fish','#FFB23F'],['Tertiary consumer','snake, big fish','#ff7a5c'],['Apex predator','hawk, osprey','#ff4d6d']];
W.food=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;let t=0;
  function render(){let g='';const m=o.mode,n=LV.length,top=20,lh=(h-(c.mini?30:80))/n;
    if(m==='chain'){const eff=o.eff/100;let e=10000;LV.forEach((L,i)=>{const y=h-(c.mini?20:70)-(i+1)*lh+8,bw=Math.max(8,(w*.5)*Math.pow(eff,i)/1)*1;
        g+=`<rect x="${20}" y="${y}" width="${Math.max(6,(w-260)*Math.log10(e+1)/4.2)}" height="${lh-14}" rx="10" fill="${L[2]}" opacity=".85" class="${A(c,'sr-up')}" style="--dl:${i*.15}s"/>`+T(30,y+lh/2-2,`${L[0]}`,'',`fill="#08080b" style="font-weight:700;font-size:13px"`);
        g+=T(w-220,y+lh/2-4,`${e>=1?Math.round(e).toLocaleString():r2(e)} kJ`,'b')+T(w-220,y+lh/2+14,L[1],'m','style="font-size:12px"');if(i<n-1)for(let k=0;k<3;k++){const p=((t*.4+k/3)%1);g+=`<circle cx="${60+k*40}" cy="${y-p*14}" r="3" fill="#fff" opacity="${1-p}"/>`}e*=eff});
      if(!c.mini)g+=T(20,h-40,`only ~${o.eff}% passes up each level: the rest is lost as heat, movement, waste`,'b',`fill="${col}"`)+T(20,h-18,'that’s why food chains rarely have more than 4–5 levels','m')}
    if(m==='pyr'){const kind=o.kind;const vals=kind==='num'?[3,1,50,2]:kind==='bio'?[100,15,3,.6]:[100,10,1,.1];const names=[['Oak tree','producer'],['Caterpillars','primary'],['Blue tits','secondary'],['Sparrowhawk','tertiary']];
      if(kind==='num'){vals[0]=1;vals[1]=400;vals[2]=40;vals[3]=2}
      const mx=Math.max(...vals);names.forEach((nm,i)=>{const bw=Math.max(14,(w-60)*(kind==='num'?Math.sqrt(vals[i]/mx):vals[i]/mx)),y=h-(c.mini?24:70)-(i+1)*lh*.95;
        g+=`<rect x="${w/2-bw/2}" y="${y}" width="${bw}" height="${lh*.8}" rx="8" fill="${LV[i][2]}" class="${A(c,'sr-up')}" style="--dl:${i*.15}s"/>`+T(bw>110?w/2:w/2+bw/2+10,y+lh*.48,nm[0]+(c.mini?'':' ('+nm[1]+')'),'',`text-anchor="${bw>110?'middle':'start'}" fill="${bw>110?'#08080b':'#e9e9ee'}" style="font-weight:700;font-size:13px"`)});
      if(!c.mini)g+=T(20,h-40,{num:'Pyramid of numbers: can be ANY shape (one tree feeds hundreds)',bio:'Pyramid of biomass: (almost) always a pyramid',en:'Pyramid of energy: ALWAYS a pyramid: ~10% passes up'}[kind],'b',`fill="${col}"`)+T(20,h-18,'overconsumption at the top + habitat loss at the bottom makes it collapse','m')}
    if(m==='mag'){const lv=[['Water',1],['Plankton',10],['Small fish',100],['Big fish',1000],['Osprey',10000]];const p=o.pol;
      lv.forEach(([nm,f],i)=>{const x=20+i*(w-40)/5,bw=(w-40)/5-12,y=40;g+=`<rect x="${x}" y="${y}" width="${bw}" height="${h-(c.mini?60:140)}" rx="14" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.1)"/>`+T(x+bw/2,y-12,nm,'b','text-anchor="middle" style="font-size:13px"');
        const dots=Math.min(120,Math.round(f*p/40));const R=SR.rng(i+3);for(let k=0;k<dots;k++)g+=`<circle cx="${x+8+R()*(bw-16)}" cy="${y+10+R()*(h-(c.mini?80:160))}" r="2.6" fill="#ff4d6d" opacity=".85"/>`;
        if(!c.mini)g+=T(x+bw/2,h-84,`× ${f.toLocaleString()}`,'b',`text-anchor="middle" fill="${i>2?'#ff4d6d':col}"`)});
      if(!c.mini)g+=T(20,h-44,'Bioaccumulation: a toxin (DDT, mercury) builds up in ONE organism over its life','m')+T(20,h-22,'Biomagnification: concentration multiplies at each step up the food chain','b',`fill="${col}"`)}
    svg.innerHTML=g}
  if(!c.mini){if(o.mode==='chain')c.slider('eff','energy passed on',5,20,1,v=>v+'%',render);if(o.mode==='pyr')c.seg('kind','pyramid of',[['num','numbers'],['bio','biomass'],['en','energy']],render);if(o.mode==='mag')c.slider('pol','pollution in water',1,10,1,null,render)}
  render();if(o.mode==='chain')c.loop(dt=>{t+=dt;render()});
};

/* ===== Carbon & nitrogen cycles ===== */
const CYC={carbon:{nodes:[['atm','CO₂ in air',.5,.12,'#cfe8ff'],['plant','Plants',.18,.5,'#3fbf5f'],['animal','Animals',.45,.62,'#FFB23F'],['dec','Decomposers',.32,.86,'#c9b37a'],['fossil','Fossil fuels',.72,.86,'#6b6b78'],['ocean','Oceans',.86,.48,'#5b8cff']],
  edges:[['atm','plant','photosynthesis'],['plant','atm','respiration'],['plant','animal','feeding'],['animal','atm','respiration'],['plant','dec','death'],['animal','dec','death & waste'],['dec','atm','decay'],['dec','fossil','millions of years'],['fossil','atm','COMBUSTION (humans)'],['atm','ocean','dissolving'],['ocean','atm','release']]},
 nitrogen:{nodes:[['atm','N₂ in air (78%)',.5,.12,'#cfe8ff'],['soil','Nitrates in soil',.5,.62,'#c9b37a'],['plant','Plants (proteins)',.15,.45,'#3fbf5f'],['animal','Animals',.2,.86,'#FFB23F'],['amm','Ammonia (decay)',.62,.88,'#b48cff'],['lake','Lake / runoff',.88,.6,'#5b8cff']],
  edges:[['atm','soil','fixing bacteria & lightning'],['soil','plant','roots absorb'],['plant','animal','feeding'],['animal','amm','decomposers'],['plant','amm','death'],['amm','soil','nitrifying bacteria'],['soil','atm','denitrifying bacteria'],['soil','lake','FERTILISER RUNOFF (humans)']]}};
W.cyc=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;let t=0,sel=null;const D=CYC[o.kind];
  function P(id){const n=D.nodes.find(q=>q[0]===id);return[n[2]*w,n[3]*(h-(c.mini?0:60))+(c.mini?0:10)]}
  function render(){let g='';const hum=o.hum/10;
    if(o.kind==='carbon'){g+=`<rect width="${w}" height="${h*.3}" fill="#ff6b4a" opacity="${hum*.18}"/>`}else{const[lx,ly]=P('lake');g+=`<ellipse cx="${lx}" cy="${ly+30}" rx="${w*.1}" ry="26" fill="${hum>.4?'#3fbf5f':'#2f5e7a'}" opacity=".5"/>`}
    D.edges.forEach(([a,b,lab],i)=>{const[x1,y1]=P(a),[x2,y2]=P(b);const mx=(x1+x2)/2+(y2-y1)*.18,my=(y1+y2)/2-(x2-x1)*.18,hu=/humans/.test(lab),wd=hu?1.5+hum*5:1.8;
      g+=`<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="${hu?'#ff6b4a':'rgba(255,255,255,.28)'}" stroke-width="${wd}" class="${A(c,'sr-draw')}" pathLength="1" style="--dl:${i*.08}s"/>`;
      const np=hu?Math.round(1+hum*5):2;for(let k=0;k<np;k++){const u=((t*(hu?.35+hum*.2:.25)+k/np+i*.13)%1),qx=(1-u)*(1-u)*x1+2*u*(1-u)*mx+u*u*x2,qy=(1-u)*(1-u)*y1+2*u*(1-u)*my+u*u*y2;g+=`<circle cx="${qx}" cy="${qy}" r="${hu?4:3}" fill="${hu?'#ff6b4a':col}"/>`}
      if(!c.mini&&(sel===null||sel===i)&&w>620){const lx=.25*x1+.5*mx+.25*x2,ly=.25*y1+.5*my+.25*y2;g+=`<g class="sr-hit" data-e="${i}">`+T(lx,ly-6,lab,'m',`text-anchor="middle" style="font-size:11px;${hu?'fill:#ff9a7a;font-weight:700':''}"`)+'</g>'}});
    D.nodes.forEach(([id,nm,,,cl],i)=>{const[x,y]=P(id);const big=o.kind==='carbon'&&id==='atm'?1+hum*.5:1;g+=`<g class="${A(c,'sr-pop')}" style="--dl:${i*.1}s"><circle cx="${x}" cy="${y}" r="${26*big}" fill="${cl}" fill-opacity=".22" stroke="${cl}" stroke-width="2"/>`+T(x,y+4,nm,'b',`text-anchor="middle" style="font-size:12.5px"`)+'</g>'});
    if(!c.mini)g+=T(16,h-34,o.kind==='carbon'?`human CO₂ release ${o.hum}/10 → ${hum>.5?'atmosphere overloaded: global warming, ocean acidification':'cycle roughly balanced'}`:`fertiliser use ${o.hum}/10 → ${hum>.4?'runoff → algae bloom (eutrophication), soil imbalance':'plants use most nitrates'}`,'b',`fill="${hum>.5?'#ff6b4a':col}"`)+T(16,h-12,'red arrows are human-driven; drag the slider to see the imbalance','m');
    svg.innerHTML=g}
  if(!c.mini){c.slider('hum',o.kind==='carbon'?'burning fossil fuels':'fertiliser use',0,10,1,null,()=>{});c.seg('kind','cycle',[['carbon','carbon'],['nitrogen','nitrogen']],()=>c.rebuild())}
  c.loop(dt=>{t+=dt*(SR.RM?0:1);render()});
};

/* ===== Populations: predator–prey and artificial selection ===== */
W.eco=function(c,o){
  const svg=c.svg(),w=c.W,h=c.H,col=c.col;
  if(o.mode==='select'){let gen=0,pop=[];const R=SR.rng(5);const reset=()=>{gen=0;pop=[...Array(60)].map(()=>40+(R()+R()+R()-1.5)*30)};reset();
    function render(){let g='';const bins=12,mn=0,mx=200,bw=(w-60)/bins,hist=new Array(bins).fill(0);pop.forEach(v=>hist[SR.clamp(Math.floor((v-mn)/(mx-mn)*bins),0,bins-1)]++);const hm=Math.max(...hist);const bot=h-(c.mini?20:80);
      hist.forEach((n,i)=>g+=`<rect x="${30+i*bw+2}" y="${bot-(n/hm)*(bot-40)}" width="${bw-4}" height="${(n/hm)*(bot-40)}" rx="6" fill="${col}" opacity="${.35+.65*i/bins}"/>`);
      const mean=pop.reduce((a,b)=>a+b,0)/pop.length;g+=`<line x1="${30+(mean-mn)/(mx-mn)*(w-60)}" x2="${30+(mean-mn)/(mx-mn)*(w-60)}" y1="30" y2="${bot}" stroke="#fff" stroke-dasharray="5 5"/>`;
      if(!c.mini)g+=T(30,24,`generation ${gen} · average ear of corn ${Math.round(mean)} g`,'b',`fill="${col}"`)+T(30,bot+22,'small ears → big ears','m')+T(30,h-30,'breeders keep only the biggest and breed them: the whole population shifts','m');svg.innerHTML=g}
    function breed(){gen++;pop.sort((a,b)=>b-a);const par=pop.slice(0,12);pop=[...Array(60)].map(()=>par[Math.floor(R()*par.length)]+(R()-.5)*18);render()}
    if(!c.mini){c.btn('Breed the biggest →',breed,true);c.btn('Reset',()=>{reset();render()})}render();return}
  let pr=40,pd=9,hist=[];
  function render(){let g='';const bot=h-(c.mini?16:70),mx=120;g+=`<line x1="20" x2="${w-20}" y1="${bot}" y2="${bot}" stroke="rgba(255,255,255,.3)"/>`;
    const L=hist.slice(-Math.floor(w-40));const pl=k=>L.map((q,i)=>`${20+i},${bot-Math.min(q[k],mx)/mx*(bot-30)}`).join(' ');g+=`<polyline points="${pl(0)}" fill="none" stroke="${col}" stroke-width="3"/><polyline points="${pl(1)}" fill="none" stroke="#ff6b6b" stroke-width="3"/>`;
    if(!c.mini)g+=T(24,24,`hares (prey) ${Math.round(pr)}`,'b',`fill="${col}"`)+T(220,24,`lynx (predators) ${Math.round(pd)}`,'b','fill="#ff6b6b"')+T(24,h-40,'more prey → predators thrive → prey crash → predators starve → prey recover…','m')+T(24,h-18,'human interference (hunting, habitat loss) breaks this balance','m');svg.innerHTML=g}
  if(!c.mini){c.slider('hunt','human hunting of lynx',0,5,1,v=>v?v+'/5':'none',()=>{});c.btn('Reset',()=>{pr=40;pd=9;hist=[]})}
  c.loop(dt=>{for(let k=0;k<3;k++){const a=.6,b=.025,cc=.5+(o.hunt||0)*.12,d=.01;const dpr=(a*pr-b*pr*pd)*dt,dpd=(d*pr*pd-cc*pd)*dt;pr=Math.max(.5,pr+dpr);pd=Math.max(.3,pd+dpd)}hist.push([pr,pd]);if(hist.length>2000)hist.shift();render()});
};
})();
