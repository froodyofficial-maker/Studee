/* Studee visual library: line icons + motion scenes used by reels and posters.
   Every scene is a pure function (params, X) -> SVG markup, redrawn each frame.
   X = {W,H,t (seconds since reel start), e (seconds since this scene appeared), h (seconds since params changed), col} */
{
const SR=window.SR;const esc=SR.esc;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ez=t=>1-Math.pow(1-cl(t,0,1),3);
const eb=t=>{t=cl(t,0,1);const c1=1.6,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
const ap=(e,i,gap,dur,del)=>cl((e-(del||0)-i*(gap==null?.14:gap))/(dur||.55),0,1);
const f2=n=>Math.round(n*100)/100;
const SUBN='₀₁₂₃₄₅₆₇₈₉';const fm=f=>String(f).replace(/([A-Za-z)])(\d+)/g,(m,a,d)=>a+[...d].map(x=>SUBN[x]).join(''));
const DISP='Archivo, Inter, system-ui, sans-serif';

/* ---------- icons: 24px grid, stroked ---------- */
const IC={
phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
battery:'<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',
plug:'<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
magnet:'<path d="M6 3h4v8a2 2 0 0 0 4 0V3h4v8a6 6 0 0 1-12 0z"/><path d="M6 7h4M14 7h4"/>',
speaker:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
gold:'<path d="M3 19l3-8h12l3 8z"/><path d="M8 11l1.5-4h5L16 11M9 15h6"/>',
pick:'<path d="M3 9c5-5 13-5 18 0"/><path d="M12 6.5L7 21"/>',
factory:'<path d="M2 21V10l6 4V10l6 4V6h4l2 15z"/><path d="M6 17h2M11 17h2M16 17h2"/>',
drop:'<path d="M12 2.5S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.5-7-12.5z"/>',
recycle:'<path d="M20 12a8 8 0 0 1-14 5.3M4 12A8 8 0 0 1 18 6.7"/><path d="M18 2v5h-5M6 22v-5h5"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
skull:'<path d="M12 3a8 8 0 0 0-5 14.2V21h10v-3.8A8 8 0 0 0 12 3z"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><path d="M10 21v-3M14 21v-3"/>',
leaf:'<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z"/><path d="M5 19l8-8"/>',
tree:'<path d="M12 22v-6"/><path d="M12 2l6 8h-3l4 6H5l4-6H6z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
wind:'<path d="M12 12v10M9.5 22h5"/><path d="M12 12V3.5M12 12l7.4 4.2M12 12l-7.4 4.2"/><circle cx="12" cy="12" r="1.3"/>',
dam:'<path d="M3 3h5l2 18H3z"/><path d="M10 13c2 0 2 2 4 2s2-2 4-2 2 2 4 2M11 18c2 0 2 2 4 2s2-2 4-2 2 2 3 2"/>',
water:'<path d="M2 9c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3 2.5 3 5 3M2 15c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3 2.5 3 5 3M2 21c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3 2.5 3 5 3"/>',
coal:'<path d="M4 16l3-7 5-2 6 3 2 6-5 4H8z"/><path d="M9 11l3 3 4-3"/>',
oil:'<ellipse cx="12" cy="5" rx="6" ry="2"/><path d="M6 5v14c0 1.1 2.7 2 6 2s6-.9 6-2V5M6 10c0 1.1 2.7 2 6 2s6-.9 6-2M6 15c0 1.1 2.7 2 6 2s6-.9 6-2"/>',
flame:'<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-2 4-2 6-1-1-2-2-2-4-3 3-6 5-6 8a7 7 0 0 0 7 7z"/>',
atom:'<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
volcano:'<path d="M2 21l6-11h8l6 11z"/><path d="M10 10l1-3M14 10l-1-3M12 6V3"/>',
solar:'<path d="M4 4h16l-2 10H2z"/><path d="M3 9h16M8.5 4L7 14M14.5 4L13 14M10 14v6M6 20h8"/>',
house:'<path d="M3 11l9-7 9 7v10H3z"/><path d="M9 21v-6h6v6"/>',
bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
kettle:'<path d="M6 9h11l-1 11H7z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5h-2M8 9l1-4h5l1 4M6 13L3 9"/>',
car:'<path d="M3 16v-4l2-5h14l2 5v4z"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/><path d="M3 12h18"/>',
tv:'<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 22h8M12 18v4"/>',
tower:'<path d="M12 9v13M8 22l4-13 4 13"/><circle cx="12" cy="7" r="1.5"/><path d="M7.5 3.5a6 6 0 0 0 0 7M16.5 3.5a6 6 0 0 1 0 7"/>',
microwave:'<rect x="2" y="5" width="20" height="14" rx="2"/><rect x="5" y="8" width="10" height="8" rx="1"/><path d="M18 9v1M18 13v1"/>',
remote:'<rect x="8" y="2" width="8" height="20" rx="2"/><circle cx="12" cy="7" r="1.5"/><path d="M10.5 12h3M10.5 15h3M10.5 18h3"/>',
bone:'<path d="M7 4.5a2.5 2.5 0 1 0-2.5 3.9L15.6 19.5a2.5 2.5 0 1 0 3.9-2.5 2.5 2.5 0 1 0-2.5-3.9L5.9 2.6A2.5 2.5 0 0 0 7 4.5z"/>',
thermo:'<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/><path d="M12 9v8"/>',
ice:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 9l2 2M14 8.5h1"/>',
beaker:'<path d="M8 3h8M9 3v6L4 19a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 19L15 9V3"/><path d="M6 15h12"/>',
tube:'<path d="M9 2h6M10 2v16a2 2 0 0 0 4 0V2M10 11h4"/>',
balloon:'<path d="M12 16c3.5 0 6-3.5 6-7.5A6 6 0 0 0 6 8.5C6 12.5 8.5 16 12 16zM12 16l-1 2h2zM12 18c0 2-2 2-2 4"/>',
sign:'<rect x="2" y="6" width="20" height="12" rx="3"/><path d="M6 14v-4l4 4v-4M14 10v4h3"/>',
pool:'<path d="M2 18c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><circle cx="16" cy="6" r="2"/><path d="M5 13l5-5 3 3 3-2"/>',
tooth:'<path d="M7 3c-2.5 0-4 2-4 5 0 3 2 4 2.5 7S7 21 8.5 21s1.5-5 3.5-5 2 5 3.5 5 2.5-3 3-6 2.5-4 2.5-7c0-3-1.5-5-4-5-2 0-3 1-5 1S9 3 7 3z"/>',
coin:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5"/>',
bank:'<path d="M3 10h18L12 4zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
person:'<circle cx="12" cy="7" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
people:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14.5c2.4 0 4.1 1.6 4.6 4"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
ruler:'<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
scope:'<path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14"/><path d="M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2zM11 6V2H9v4"/>',
bacteria:'<rect x="4" y="8" width="16" height="8" rx="4"/><path d="M8.5 12h.01M12 11h.01M15.5 13h.01M20 12c1 0 1.5-1 2-2M4 12c-1 0-1.5 1-2 2"/>',
virus:'<circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/><circle cx="12" cy="12" r="1"/>',
fungus:'<path d="M3 11a9 7 0 0 1 18 0z"/><path d="M9 11v7a3 3 0 0 0 6 0v-7M8 7h.01M13 6h.01M16 8h.01"/>',
amoeba:'<path d="M6 8c2-4 8-5 11-2s4 6 1 9-6 5-9 3-6-2-6-5 1-3 3-5z"/><circle cx="11" cy="11" r="2"/>',
mosquito:'<path d="M12 8v9"/><circle cx="12" cy="6" r="2"/><path d="M12 4l-2-2M12 10L5 6M12 10l7-4M12 13l-6 5M12 13l6 5M12 17v4"/>',
syringe:'<path d="M18 2l4 4M17 3l4 4M19 5l-3 3M16 8L7 17l-3 0 0-3 9-9zM10 8l2 2M7 11l2 2M4 20l3-3"/>',
pill:'<rect x="2" y="8" width="20" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M8.5 8.5l7 7"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
dna:'<path d="M7 2c0 6 10 7 10 10s-10 4-10 10M17 2c0 6-10 7-10 10s10 4 10 10"/><path d="M8.5 6h7M10 9h4M10 15h4M8.5 18h7"/>',
cell:'<ellipse cx="12" cy="12" rx="10" ry="8"/><circle cx="13" cy="11" r="3"/><path d="M6 14h.01M8 8h.01M17 16h.01"/>',
corn:'<path d="M12 3c3 0 4 4 4 9s-2 9-4 9-4-4-4-9 1-9 4-9z"/><path d="M8.5 9h7M8 13h8M12 3v18"/><path d="M8 18c-3-1-5-4-5-7 3 0 5 2 6 4M16 18c3-1 5-4 5-7-3 0-5 2-6 4"/>',
plant:'<path d="M12 22V11"/><path d="M12 11C12 6 8 4 4 4c0 4 3 7 8 7zM12 14c0-4 3-6 8-6 0 4-3 6-8 6z"/>',
tomato:'<circle cx="12" cy="14" r="7.5"/><path d="M9 6l3 2 3-2M12 8V4"/>',
cow:'<path d="M5 9c-2 0-3-2-3-3 2 0 3 1 3 1M19 9c2 0 3-2 3-3-2 0-3 1-3 1M5 7h14v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><circle cx="9" cy="11" r=".8"/><circle cx="15" cy="11" r=".8"/><path d="M10 15.5h4"/>',
rabbit:'<path d="M9 9c-1-3-1-7 0-7s2 4 2 7M15 9c1-3 1-7 0-7s-2 4-2 7"/><path d="M6 15a6 6 0 0 1 12 0c0 3-3 6-6 6s-6-3-6-6z"/><circle cx="10" cy="14" r=".8"/><circle cx="14" cy="14" r=".8"/>',
fox:'<path d="M3 4c2 0 4 1 5 3h8c1-2 3-3 5-3l-1 8-8 9-8-9z"/><circle cx="9.5" cy="12" r=".8"/><circle cx="14.5" cy="12" r=".8"/><path d="M11 15h2"/>',
grass:'<path d="M2 21h20M5 21c0-5-1-8-3-10M9 21c0-6 1-10 3-13M14 21c0-5 2-8 5-10M18 21c0-3 1-5 3-6"/>',
bird:'<path d="M2 12c4-2 7-2 10 1 3-3 6-3 10-1-3 0-6 2-7 5l-3 4-3-4c-1-3-4-5-7-5z"/>',
fish:'<path d="M2 12c3-5 9-7 14-3l5-4v14l-5-4c-5 4-11 2-14-3z"/><circle cx="7" cy="11" r=".8"/>',
shark:'<path d="M2 14c4-4 10-5 15-2l5-4v10l-5-3c-5 3-11 2-15-1z"/><path d="M9 11l2-5 3 5"/>',
bee:'<ellipse cx="12" cy="14" rx="5" ry="6"/><path d="M7.5 12h9M7.5 16h9M12 8V5M9 9C6 6 3 7 4 9s4 1 5 0M15 9c3-3 6-2 5 0s-4 1-5 0"/>',
flower:'<circle cx="12" cy="8" r="2.2"/><path d="M12 5.8c0-2.4 3-2.4 3 0M14.2 8c2.4 0 2.4 3 0 3M12 10.2c0 2.4-3 2.4-3 0M9.8 8c-2.4 0-2.4-3 0-3"/><path d="M12 11v11M12 18c-2-2-4-2-5-1M12 16c2-2 4-2 5-1"/>',
tick:'<ellipse cx="12" cy="13" rx="5" ry="6"/><circle cx="12" cy="6" r="2"/><path d="M7 10L3 8M7 13H2M7 16l-4 2M17 10l4-2M17 13h5M17 16l4 2"/>',
dog:'<path d="M5 8l-2 5 3 1M19 8l2 5-3 1M6 7h12v7a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><circle cx="10" cy="11" r=".8"/><circle cx="14" cy="11" r=".8"/><path d="M11 15h2l-1 1z"/>',
worm:'<path d="M3 15c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/>',
whale:'<path d="M3 13c0-4 4-6 9-6 4 0 7 2 8 5 1-2 2-3 3-3-1 3-1 5 0 7-1 0-2-1-3-2-2 3-6 4-9 4-5 0-8-2-8-5z"/><circle cx="8" cy="12" r=".8"/>',
ball:'<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17"/>',
spring:'<path d="M4 3h16M4 21h16M6 5l12 2-12 2 12 2-12 2 12 2-12 2 12 2"/>',
stopwatch:'<circle cx="12" cy="14" r="8"/><path d="M12 10v4l2 2M10 2h4M12 2v4"/>',
gauge:'<path d="M3 16a9 9 0 0 1 18 0"/><path d="M12 16l4-5"/><circle cx="12" cy="16" r="1.4"/>',
mirror:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M9 7l3-3M9 11l6-6"/>',
lens:'<ellipse cx="12" cy="12" rx="4" ry="10"/>',
prism:'<path d="M12 3l9 17H3z"/>',
rainbow:'<path d="M2 18a10 10 0 0 1 20 0M5.5 18a6.5 6.5 0 0 1 13 0M9 18a3 3 0 0 1 6 0"/>',
ear:'<path d="M6 9a6 6 0 0 1 12 0c0 3-2 4-3 6s-1 5-4 5a3 3 0 0 1-3-3"/><path d="M9 9a3 3 0 0 1 6 0c0 1.5-1.5 2-2 3"/>',
dish:'<path d="M4 10a8 8 0 0 0 10 10z"/><path d="M9 15l5-5M16 4a6 6 0 0 1 4 4M15 1.5a9 9 0 0 1 7.5 7.5"/>',
signal:'<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 20V4"/>',
star:'<path d="M12 2l3 7 7 .6-5.3 4.7L18.5 22 12 18l-6.5 4 1.8-7.7L2 9.6 9 9z"/>',
heart:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/>',
warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
check:'<path d="M4 12l5 5L20 6"/>',
cross:'<path d="M6 6l12 12M18 6L6 18"/>',
arrow:'<path d="M4 12h16M14 6l6 6-6 6"/>',
up:'<path d="M12 20V4M6 10l6-6 6 6"/>',
down:'<path d="M12 4v16M6 14l6 6 6-6"/>',
scale:'<path d="M12 3v18M7 21h10M4 7h16M4 7l-3 7a3 3 0 0 0 6 0zM20 7l-3 7a3 3 0 0 0 6 0z"/>',
apple:'<path d="M12 7c-2-2-7-1.5-7 4 0 5 3.5 10 7 9 3.5 1 7-4 7-9 0-5.5-5-6-7-4z"/><path d="M12 7c0-2 1-4 3-4"/>',
pencil:'<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',
book:'<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
plane:'<path d="M2 13l20-8-6 16-4-7z"/><path d="M12 14l4-4"/>',
cloud:'<path d="M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5A3.8 3.8 0 0 1 17.5 18z"/>',
rain:'<path d="M7 14a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5A3.8 3.8 0 0 1 17.5 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
co2:'<circle cx="12" cy="12" r="3"/><circle cx="4.5" cy="12" r="2.5"/><circle cx="19.5" cy="12" r="2.5"/><path d="M7 12h2M15 12h2"/>',
bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
coil:'<path d="M2 12h3c0-4 3-4 3 0s3 4 3 0 3-4 3 0 3 4 3 0 0-4 3 0h2"/>',
turbine:'<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 2-7 5-7-1 3-3 5-5 7zM14 12c4 0 7 2 7 5-3-1-5-3-7-5zM12 14c0 4-2 7-5 7 1-3 3-5 5-7zM10 12c-4 0-7-2-7-5 3 1 5 3 7 5z"/>',
steam:'<path d="M8 21c-2-2 2-4 0-6s2-4 0-6M12 21c-2-2 2-4 0-6s2-4 0-6M16 21c-2-2 2-4 0-6s2-4 0-6"/>',
pylon:'<path d="M12 2L7 22M12 2l5 20M8 8h8M6 14h12M7 20l10-6M17 20L7 14"/>',
scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1L20 20M8.1 15.9L20 4"/>',
salt:'<path d="M8 8h8l1 13H7zM8 8a4 4 0 0 1 8 0M10.5 5h3"/>',
flask:'<path d="M9 3h6M10 3v6L4 20a1.5 1.5 0 0 0 1.3 2h13.4A1.5 1.5 0 0 0 20 20L14 9V3M7 15h10"/>',
chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
laptop:'<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
mountain:'<path d="M2 20l7-12 4 6 3-4 6 10z"/>',
hand:'<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V3.5a1.5 1.5 0 0 1 3 0V10M13 10V5a1.5 1.5 0 0 1 3 0v6M16 11V8a1.5 1.5 0 0 1 3 0v6a8 8 0 0 1-8 8c-3 0-5-2-7-5l-2-3a1.5 1.5 0 0 1 2.5-1.5L7 15"/>',
lung:'<path d="M12 3v8M12 9c-1 1-3 1-4 0M12 9c1 1 3 1 4 0"/><path d="M8 9C5 9 3 13 3 18c0 2 2 3 4 2l2-1V10M16 9c3 0 5 4 5 9 0 2-2 3-4 2l-2-1V10"/>',
sunscreen:'<path d="M9 2h6v4H9zM8 6h8l1 16H7z"/><circle cx="12" cy="14" r="2.5"/>',
smoke:'<path d="M2 17h14v3H2zM18 17h1v3h-1zM21 17h1v3h-1z"/><path d="M18 14c0-2 3-2 3-4s-2-3-2-5"/>',
farm:'<path d="M3 21V11l5-4 5 4v10M3 21h18M13 21v-6h8v6M15 15V9l2-2 2 2v6"/>',
seed:'<ellipse cx="12" cy="13" rx="5" ry="7"/><path d="M12 6v14"/>',
lab:'<path d="M9 3h6M10 3v7l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><circle cx="10" cy="17" r="1"/><circle cx="14" cy="15" r="1"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
minus:'<path d="M5 12h14"/>',
dot:'<circle cx="12" cy="12" r="4"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
ruler2:'<path d="M2 8h20v8H2z"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/>',
};
SR.IC=IC;
function icon(n,x,y,s,col,op){const d=IC[n]||IC.dot;const sw=cl(s*.055,1.4,4.6);return `<g transform="translate(${f2(x-s/2)} ${f2(y-s/2)}) scale(${f2(s/24)})" fill="none" stroke="${col}" stroke-width="${f2(sw*24/s)}" stroke-linecap="round" stroke-linejoin="round"${op!=null?` opacity="${f2(op)}"`:''}>${d}</g>`}
SR.icon=icon;SR.iconSVG=(n,s,col)=>`<svg viewBox="0 0 24 24" width="${s||20}" height="${s||20}" fill="none" stroke="${col||'currentColor'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||IC.dot}</svg>`;

/* ---------- drawing helpers ---------- */
const tx=(x,y,s,o)=>{o=o||{};return `<text x="${f2(x)}" y="${f2(y)}" text-anchor="${o.a||'middle'}" font-family="${o.d?DISP:'Inter, system-ui, sans-serif'}" font-weight="${o.w||600}" font-size="${f2(o.s||16)}" fill="${o.c||'#f4f4f6'}"${o.op!=null?` opacity="${f2(o.op)}"`:''}${o.d?' style="font-stretch:108%;letter-spacing:-.01em"':''}${o.st?` stroke="${o.st}" stroke-width="${o.sw||5}" paint-order="stroke"`:''}>${esc(s)}</text>`};
const popG=(cx,cy,k,inner)=>{if(k<=0)return'';const s=.55+.45*eb(k);return `<g opacity="${f2(ez(k*1.4))}" transform="translate(${f2(cx)} ${f2(cy)}) scale(${f2(s)}) translate(${f2(-cx)} ${f2(-cy)})">${inner}</g>`};
const upG=(k,dy,inner)=>k<=0?'':`<g opacity="${f2(ez(k))}" transform="translate(0 ${f2((1-ez(k))*dy)})">${inner}</g>`;
const isIc=n=>!!IC[n];
function badge(n,x,y,r,col,o){o=o||{};let g=`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${o.fo||.15}" stroke="${col}" stroke-opacity="${o.so||.55}" stroke-width="${o.sw||2}"/>`;
  if(isIc(n))g+=icon(n,x,y,r*1.05,o.ic||col);else{const s=String(n);g+=tx(x,y+r*.17,s,{s:r*(s.length<=2?.62:s.length<=4?.46:.34),w:800,d:1,c:o.ic||col})}return g}
function wrap(s,n){const w=String(s).split(/\s+/);const out=[];let cur='';w.forEach(x=>{if((cur+' '+x).trim().length>n&&cur){out.push(cur);cur=x}else cur=(cur+' '+x).trim()});if(cur)out.push(cur);return out}
const lines=(x,y,arr,o,lh)=>arr.map((l,i)=>tx(x,y+i*lh,l,o)).join('');
const arrowHead=(x,y,ang,s,col)=>{const a1=ang+2.6,a2=ang-2.6;return `<path d="M${f2(x)} ${f2(y)}L${f2(x+Math.cos(a1)*s)} ${f2(y+Math.sin(a1)*s)}M${f2(x)} ${f2(y)}L${f2(x+Math.cos(a2)*s)} ${f2(y+Math.sin(a2)*s)}" stroke="${col}" stroke-width="${f2(Math.max(2,s*.22))}" stroke-linecap="round" fill="none"/>`};
function arrowLine(x1,y1,x2,y2,k,col,w){if(k<=0)return'';const x=x1+(x2-x1)*ez(k),y=y1+(y2-y1)*ez(k),ang=Math.atan2(y2-y1,x2-x1);return `<path d="M${f2(x1)} ${f2(y1)}L${f2(x)} ${f2(y)}" stroke="${col}" stroke-width="${w||3}" stroke-linecap="round"/>`+arrowHead(x,y,ang,(w||3)*3.6,col)}
const rng=seed=>{let s=seed||7;return()=>(s=s*16807%2147483647)/2147483647};
const lerpHex=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const glow=(id,col)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity=".55"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`;

const V={};

/* stat: one big number or formula with a caption and a few icons */
V.stat=(p,X)=>{const{W,H,e,col}=X;const n=String(p.n);const cy=H*(p.ic?.42:.5);let g='';
  const R=Math.min(W,H);for(let i=0;i<3;i++)g+=`<circle cx="${W/2}" cy="${f2(cy)}" r="${f2(R*(.2+i*.1)*(.9+.1*ez(e-i*.2)))}" fill="none" stroke="${col}" stroke-opacity="${.16-i*.04}" stroke-width="1.5" stroke-dasharray="${i?'4 8':'none'}"/>`;
  const num=/^\d+$/.test(n)&&+n>9?String(Math.round(+n*ez(e/1.2))):n;
  const fs=Math.min(H*.3,W*.84/Math.max(1.4,n.length*.6));
  g+=upG(ap(e,0,0,.5),20,tx(W/2,cy+fs*.34,num,{s:fs,w:800,d:1,c:col}));
  if(p.u)g+=upG(ap(e,0,0,.5,.25),14,tx(W/2,cy+fs*.34+cl(fs*.3,26,52),p.u,{s:cl(fs*.2,17,34),w:700}));
  if(p.ic){const k=p.ic.length,s=Math.min(H*.1,W/(k*2.4)),y=H*.86;p.ic.forEach((ic,i)=>{const x=W/2+(i-(k-1)/2)*s*2.3;g+=popG(x,y,ap(e,i,.12,.5,.5),badge(ic,x,y,s,col))})}
  return g};

/* items: icon cards that pop in; hl highlights one (or an array) */
V.items=(p,X)=>{const{W,H,e,col}=X;const it=p.it,n=it.length;const land=W>H*1.05;
  const cols=p.cols||(land?(n<=4?n:Math.ceil(n/2)):(n<=2?n:2)),rows=Math.ceil(n/cols),pad=Math.max(12,W*.018);
  const cw=(W-pad*(cols+1))/cols,ch=Math.min((H-pad*(rows+1))/rows,cw*(p.sub===false?.9:1.15));const oy=(H-(ch*rows+pad*(rows-1)))/2;let g='';
  const hl=p.hl==null?null:[].concat(p.hl);
  it.forEach((x,i)=>{const[ic,lab,sub,c2]=x;const c=c2||col;const r=i%cols,q=Math.floor(i/cols);const lastRow=q===rows-1,inRow=lastRow?n-q*cols:cols;
    const x0=pad+r*(cw+pad)+(cols-inRow)*(cw+pad)/2,y0=oy+q*(ch+pad);const on=hl&&hl.includes(i),dim=hl&&!on;
    const br=Math.min(ch*.19,cw*.2),cx=x0+cw/2,by=y0+ch*(sub?.27:.36);const fs=cl(Math.min(ch*.1,cw*.085),14,26),ss=cl(Math.min(ch*.075,cw*.06),12,17);
    let card=`<rect x="${f2(x0)}" y="${f2(y0)}" width="${f2(cw)}" height="${f2(ch)}" rx="${f2(Math.min(26,cw*.1))}" fill="${on?c:'#ffffff'}" fill-opacity="${on?.13:.045}" stroke="${on?c:'#ffffff'}" stroke-opacity="${on?.9:.1}" stroke-width="${on?2.5:1.2}"/>`;
    card+=badge(ic,cx,by,br,c);const L=wrap(lab,Math.max(8,Math.floor(cw/(fs*.56))));card+=lines(cx,by+br+fs*1.45,L.slice(0,2),{s:fs,w:700},fs*1.15);
    if(sub){const S=wrap(sub,Math.max(10,Math.floor(cw/(ss*.52))));card+=lines(cx,by+br+fs*1.45+Math.min(2,L.length)*fs*1.15+ss*.6,S.slice(0,4),{s:ss,w:500,c:'#b7b9c6'},ss*1.3)}
    g+=`<g opacity="${dim?.28:1}">`+popG(cx,y0+ch/2,ap(e,i,.11,.55),card)+'</g>'});return g};

/* chain: stations joined by arrows with a travelling token (energy, food chains, processes) */
V.chain=(p,X)=>{const{W,H,t,e,col}=X;const it=p.it,n=it.length,hor=W>=H*.95;let g='';
  const r=hor?Math.min(H*.13,W/(n*3.1)):Math.min(W*.11,H/(n*3.1));const P=it.map((_,i)=>hor?[W*(i+.5)/n,H*.42]:[W*.3,H*(i+.5)/n]);
  const hl=p.hl==null?null:[].concat(p.hl);
  for(let i=0;i<n-1;i++){const[a,b]=[P[i],P[i+1]];const k=ap(e,i,.32,.45,.25);const gap=r+10;
    const x1=hor?a[0]+gap:a[0],y1=hor?a[1]:a[1]+gap,x2=hor?b[0]-gap:b[0],y2=hor?b[1]:b[1]-gap;g+=arrowLine(x1,y1,x2,y2,k,'rgba(255,255,255,.55)',2.5);
    if(p.al&&p.al[i])g+=upG(k,6,tx((x1+x2)/2+(hor?0:16),(y1+y2)/2+(hor?-12:5),p.al[i],{s:cl(r*.3,12,16),w:600,c:'#c9cbd6',a:hor?'middle':'start'}))}
  if(e>n*.32+.6&&!p.still){const tot=n-1,u=((t*.45)%1)*tot,i=Math.floor(u),f=u-i;if(i<tot){const a=P[i],b=P[i+1];const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;g+=`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r*.12)}" fill="${col}"/><circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r*.3)}" fill="${col}" opacity=".25"/>`}}
  it.forEach((x,i)=>{const[ic,lab,val,c2]=x;const c=c2||col;const[cx,cy]=P[i];const on=hl&&hl.includes(i),dim=hl&&!on;let s='';
    s+=badge(ic,cx,cy,r,c,{fo:on?.3:.15,sw:on?3.5:2});
    if(p.dots&&p.dots[i]){const R=rng(i+3);const m=Math.min(70,p.dots[i]);for(let j=0;j<m;j++){const a=R()*6.283,d=Math.sqrt(R())*r*.82;s+=`<circle cx="${f2(cx+Math.cos(a)*d)}" cy="${f2(cy+Math.sin(a)*d)}" r="${f2(Math.max(2.2,r*.06))}" fill="#ff5d5d"/>`}}
    const fs=cl(r*.36,13,22),vs=cl(r*.3,12,19);
    if(hor){const L=wrap(lab,Math.max(8,Math.floor((W/n)/(fs*.55))));s+=lines(cx,cy+r+fs*1.5,L.slice(0,2),{s:fs,w:700},fs*1.15);if(val)s+=tx(cx,cy+r+fs*1.5+Math.min(2,L.length)*fs*1.15+vs*.3,val,{s:vs,w:700,c})}
    else{s+=tx(cx+r+18,cy+(val?-2:fs*.35),lab,{s:fs,w:700,a:'start'});if(val)s+=tx(cx+r+18,cy+vs+6,val,{s:vs,w:700,c,a:'start'})}
    g+=`<g opacity="${dim?.3:1}">`+popG(cx,cy,ap(e,i,.32,.5),s)+'</g>'});return g};

/* cols: compare two groups */
V.cols=(p,X)=>{const{W,H,e}=X;const land=W>H*.9;const pad=Math.max(14,W*.02);let g='';
  [p.a,p.b].forEach((S,j)=>{const c=S.c||(j?'#ff7a6b':'#3ddc84');const x0=land?pad+j*(W-pad)/2:pad,y0=land?pad:pad+j*(H-pad)/2,w=land?(W-pad*3)/2:W-pad*2,h=land?H-pad*2:(H-pad*3)/2;
    let s=`<rect x="${f2(x0)}" y="${f2(y0)}" width="${f2(w)}" height="${f2(h)}" rx="24" fill="${c}" fill-opacity=".08" stroke="${c}" stroke-opacity=".45" stroke-width="1.5"/>`;
    const hs=cl(Math.min(w*.075,h*.08),18,34),br=hs*1.05;s+=badge(S.ic||'dot',x0+28+br,y0+28+br,br,c)+tx(x0+40+br*2+10,y0+28+br+hs*.36,S.t,{s:hs,w:800,d:1,a:'start'});
    const items=S.it||[],m=items.length,top=y0+br*2+52,rh=Math.min((y0+h-top-18)/Math.max(1,m),hs*2.1),fs=cl(rh*.42,14,24);
    items.forEach((it,i)=>{const[ic,lab]=Array.isArray(it)?it:[S.mark||(j?'cross':'check'),it];const y=top+i*rh+rh/2;
      s+=upG(ap(e,i,.12,.45,.35+j*.25),10,icon(ic,x0+30+fs*.5,y,fs*1.15,c)+tx(x0+30+fs*1.6,y+fs*.36,lab,{s:fs,w:600,a:'start'}))});
    g+=upG(ap(e,j,.25,.5),18,s)});return g};

/* rel: ecological relationship between two organisms */
V.rel=(p,X)=>{const{W,H,e,col}=X;const r=Math.min(H*.17,W*.13),y=H*.42;let g='';const S={'+':'#3ddc84','−':'#ff5d5d','-':'#ff5d5d','0':'#a9acb8'};
  [[p.a,p.sa,W*.27],[p.b,p.sb,W*.73]].forEach(([o,sg,x],j)=>{let s=badge(o[0],x,y,r,col)+tx(x,y+r+cl(r*.38,16,26)+8,o[1],{s:cl(r*.32,15,24),w:700});g+=popG(x,y,ap(e,j,.2,.5),s);
    const sy=y-r-r*.32,sr=r*.34;const sc=S[sg]||'#fff';g+=popG(x+r*.75,sy+r*.2,ap(e,j,.2,.5,.6),`<circle cx="${f2(x+r*.75)}" cy="${f2(sy+r*.2)}" r="${f2(sr)}" fill="${sc}"/>`+tx(x+r*.75,sy+r*.2+sr*.36,sg==='-'?'−':sg,{s:sr*1.1,w:800,c:'#0b0c10'}))});
  const k=ap(e,0,0,.5,.4);g+=arrowLine(W*.27+r+16,y-10,W*.73-r-16,y-10,k,'rgba(255,255,255,.5)',2.5)+arrowLine(W*.73-r-16,y+12,W*.27+r+16,y+12,k,'rgba(255,255,255,.5)',2.5);
  if(p.n)g+=upG(ap(e,0,0,.5,.8),12,tx(W/2,H*.88,p.n,{s:cl(Math.min(W,H)*.075,22,44),w:800,d:1,c:col}));return g};

/* beaker: reactions you can see (fizzing, coating, temperature, colour change) */
V.beaker=(p,X)=>{const{W,H,t,e}=X;const bw=Math.min(W*.34,H*.5),bh=bw*1.08,cx=W*(p.temp?.42:.5),base=H*.86,top=base-bh,x0=cx-bw/2,x1=cx+bw/2;let g='';
  const lvl=base-bh*.62;const lc=p.to?lerpHex(p.liq||'#4a8cff',p.to,ez((e-.8)/3.5)):(p.liq||'#4a8cff');
  g+=`<path d="M${f2(x0)} ${f2(lvl)}L${f2(x0)} ${f2(base-18)}Q${f2(x0)} ${f2(base)} ${f2(x0+18)} ${f2(base)}L${f2(x1-18)} ${f2(base)}Q${f2(x1)} ${f2(base)} ${f2(x1)} ${f2(base-18)}L${f2(x1)} ${f2(lvl)}Z" fill="${lc}" fill-opacity=".55"/>`;
  g+=`<path d="M${f2(x0)} ${f2(lvl)}Q${f2(cx)} ${f2(lvl+Math.sin(t*2)*3)} ${f2(x1)} ${f2(lvl)}" stroke="${lc}" stroke-width="3" fill="none"/>`;
  if(p.strip){const sw=bw*.12,sx=cx-sw/2,sy=top-bh*.22,sh=bh*.9;g+=`<rect x="${f2(sx)}" y="${f2(sy)}" width="${f2(sw)}" height="${f2(sh)}" rx="5" fill="${p.sc||'#b9c0c9'}"/>`+tx(cx,sy-12,p.strip,{s:cl(bw*.08,14,22),w:800});
    if(p.coat){const k=ez((e-1)/4);const R=rng(9);for(let j=0;j<40;j++){const yy=lvl+R()*(sy+sh-lvl-6),xx=sx+(R()<.5?-2:sw+2)+(R()-.5)*6;if(R()<k)g+=`<circle cx="${f2(xx)}" cy="${f2(yy)}" r="${f2(3+R()*4)}" fill="${p.coat}"/>`}}}
  if(p.bub){const R=rng(4);const N=Math.round(26*p.bub);for(let j=0;j<N;j++){const sp=.35+R()*.5,ph=R(),xx=(p.strip?cx+(R()-.5)*bw*.2:x0+20+R()*(bw-40)),u=((t*sp+ph)%1);const yy=base-10-u*(base-10-lvl);g+=`<circle cx="${f2(xx+Math.sin(t*3+j)*3)}" cy="${f2(yy)}" r="${f2(2.5+R()*4)}" fill="none" stroke="#ffffff" stroke-opacity="${f2(.7*(1-u*.6))}" stroke-width="1.5"/>`}}
  g+=`<path d="M${f2(x0-8)} ${f2(top)}L${f2(x0)} ${f2(top+10)}L${f2(x0)} ${f2(base-18)}Q${f2(x0)} ${f2(base)} ${f2(x0+18)} ${f2(base)}L${f2(x1-18)} ${f2(base)}Q${f2(x1)} ${f2(base)} ${f2(x1)} ${f2(base-18)}L${f2(x1)} ${f2(top+10)}L${f2(x1+8)} ${f2(top)}" stroke="#e9ecf2" stroke-opacity=".8" stroke-width="3" fill="none"/>`;
  for(let i=1;i<4;i++)g+=`<path d="M${f2(x0)} ${f2(base-bh*.2*i)}h${f2(bw*.12)}" stroke="#e9ecf2" stroke-opacity=".35" stroke-width="2"/>`;
  if(p.flame){const fy=base+H*.02;g+=icon('flame',cx,fy+bw*.12,bw*.22,'#ffb23f')}
  if(p.temp){const[a,b]=p.temp,k=ez((e-.6)/3),v=a+(b-a)*k,tx0=x1+bw*.42,th=bh*1.05,ty=base-th,tw=bw*.09;const hot=b>a;const tc=hot?'#ff7a4a':'#5bb8ff';
    g+=`<rect x="${f2(tx0-tw/2)}" y="${f2(ty)}" width="${f2(tw)}" height="${f2(th)}" rx="${f2(tw/2)}" fill="rgba(255,255,255,.08)" stroke="#e9ecf2" stroke-opacity=".6" stroke-width="2"/>`;
    const fill=th*(.15+.75*(v-0)/60);g+=`<rect x="${f2(tx0-tw*.22)}" y="${f2(base-fill)}" width="${f2(tw*.44)}" height="${f2(fill-tw*.3)}" rx="${f2(tw*.22)}" fill="${tc}"/><circle cx="${f2(tx0)}" cy="${f2(base-tw*.25)}" r="${f2(tw*.62)}" fill="${tc}"/>`;
    g+=tx(tx0,ty-14,Math.round(v)+' °C',{s:cl(bw*.1,16,28),w:800,d:1,c:tc})+(k>.3?icon(hot?'up':'down',tx0+tw*2.2,ty+th*.35,cl(bw*.12,18,34),tc,ez((k-.3)*3)):'')}
  if(p.label)g+=tx(cx,base+cl(bw*.1,18,28)+(p.flame?bw*.18:4),p.label,{s:cl(bw*.075,14,20),w:600,c:'#c9cbd6'});return g};

/* mols: ball-and-stick particles on each side of an equation, with atom counts */
const EC={H:'#f2f2f2',O:'#ff5a4f',C:'#3d424d',N:'#5b8cff',Cl:'#3ee07a',Na:'#b48cff',Mg:'#c9d6c0',Zn:'#8fa3b8',Fe:'#d9803f',Ca:'#e8e2a0',K:'#d38cff',Cu:'#e08a5a',S:'#ffd84f',Li:'#ff9ccf'};
const MOLS={H2:[['H',-.45,0],['H',.45,0]],O2:[['O',-.55,0],['O',.55,0]],N2:[['N',-.55,0],['N',.55,0]],Cl2:[['Cl',-.6,0],['Cl',.6,0]],H2O:[['O',0,0],['H',-.75,.55],['H',.75,.55]],CO2:[['C',0,0],['O',-1,0],['O',1,0]],
  CH4:[['C',0,0],['H',-.75,-.6],['H',.75,-.6],['H',-.75,.6],['H',.75,.6]],NH3:[['N',0,0],['H',-.8,.5],['H',.8,.5],['H',0,-.85]],HCl:[['H',-.5,0],['Cl',.45,0]],NaCl:[['Na',-.6,0],['Cl',.6,0]],MgO:[['Mg',-.6,0],['O',.55,0]],CaO:[['Ca',-.6,0],['O',.55,0]],CuO:[['Cu',-.6,0],['O',.55,0]],
  MgCl2:[['Mg',0,0],['Cl',-1.15,0],['Cl',1.15,0]],ZnCl2:[['Zn',0,0],['Cl',-1.15,0],['Cl',1.15,0]],NaOH:[['Na',-.95,0],['O',.2,0],['H',.95,0]],Fe2O3:[['Fe',-.7,-.45],['Fe',.7,-.45],['O',-1.35,.5],['O',0,.5],['O',1.35,.5]],
  CaCO3:[['Ca',-1.4,0],['C',0,0],['O',.95,0],['O',-.45,.85],['O',-.45,-.85]],CuSO4:[['Cu',-1.65,0],['S',0,0],['O',.75,-.6],['O',.75,.6],['O',-.75,-.6],['O',-.75,.6]],ZnSO4:[['Zn',-1.65,0],['S',0,0],['O',.75,-.6],['O',.75,.6],['O',-.75,-.6],['O',-.75,.6]],
  FeSO4:[['Fe',-1.65,0],['S',0,0],['O',.75,-.6],['O',.75,.6],['O',-.75,-.6],['O',-.75,.6]],MgSO4:[['Mg',-1.65,0],['S',0,0],['O',.75,-.6],['O',.75,.6],['O',-.75,-.6],['O',-.75,.6]],H2SO4:[['H',-1.5,0],['S',0,0],['H',1.5,0],['O',0,-.9],['O',0,.9],['O',-.7,0],['O',.7,0]]};
['Mg','Na','Fe','Cu','Zn','C','Ca','K','Li','O','H','S'].forEach(e=>{MOLS[e]=[[e,0,0]]});
const molW=f=>{const m=MOLS[f]||[];let a=0,b=0;m.forEach(([,x])=>{a=Math.min(a,x);b=Math.max(b,x)});return b-a+1};
function molDraw(f,x,y,u){return (MOLS[f]||[]).map(([el,dx,dy])=>{const r=(el==='H'?.33:.46)*u;const c=EC[el]||'#ccc';return `<circle cx="${f2(x+dx*u)}" cy="${f2(y+dy*u)}" r="${f2(r)}" fill="${c}" stroke="${el==='C'?'#9aa3b5':'rgba(0,0,0,.35)'}" stroke-width="1.5"/>`+(r>u*.4?tx(x+dx*u,y+dy*u+r*.36,el,{s:r*.82,w:800,c:el==='C'?'#fff':'#14151a'}):'')}).join('')}
V.mols=(p,X)=>{const{W,H,t,e,col}=X;let g='';const land=W>H*.9;const sides=[p.l,p.r];const u=Math.min(W/(land?24:14),H/(p.count?11:8));const cy=H*(p.count?.32:.42);
  const count=side=>{const m={};side.forEach(([f,k])=>(MOLS[f]||[]).forEach(([el])=>m[el]=(m[el]||0)+(k||1)));return m};
  sides.forEach((side,j)=>{const x0=j?W*.56:W*.04,x1=j?W*.96:W*.44;const flat=[];side.forEach(([f,k])=>{for(let i=0;i<(k||1);i++)flat.push(f)});const tot=flat.reduce((a,f)=>a+molW(f)*u+u*.6,0);let x=(x0+x1)/2-tot/2;
    flat.forEach((f,i)=>{const w=molW(f)*u;const mx=x+w/2-(MOLS[f]&&MOLS[f].length?0:0);const cxm=x+w/2,bob=Math.sin(t*1.6+i+j*2)*3;g+=popG(cxm,cy,ap(e,i,.1,.5,j*.6),`<g transform="translate(0 ${f2(bob)})">${molDraw(f,cxm-(Math.min(...(MOLS[f]||[[0,0]]).map(a=>a[1]))+Math.max(...(MOLS[f]||[[0,0]]).map(a=>a[1])))/2*u,cy,u)}</g>`);x+=w+u*.6});
    const eq=side.map(([f,k])=>((k||1)>1?k:'')+fm(f)).join(' + ');g+=upG(ap(e,0,0,.5,.3+j*.6),10,tx((x0+x1)/2,cy+u*1.9,eq,{s:cl(u*.85,18,40),w:800,d:1}))});
  g+=arrowLine(W*.455,cy,W*.545,cy,ap(e,0,0,.5,.5),'#ffffff',3);
  if(p.count){const L=count(p.l),R=count(p.r);const els=[...new Set([...Object.keys(L),...Object.keys(R)])];const rh=cl(H*.075,26,42),y0=H*.6,fs=cl(rh*.55,14,22),cw=Math.min(W*.18,150);
    els.forEach((el,i)=>{const y=y0+i*rh,ok=L[el]===R[el];const k=ap(e,i,.15,.4,1.1);g+=upG(k,8,`<circle cx="${f2(W/2-cw*1.5)}" cy="${f2(y)}" r="${f2(rh*.33)}" fill="${EC[el]||'#ccc'}"/>`+tx(W/2-cw*1.5,y+fs*.34,el,{s:fs*.8,w:800,c:'#14151a'})+tx(W/2-cw*.6,y+fs*.36,String(L[el]||0),{s:fs,w:700})+tx(W/2+cw*.4,y+fs*.36,String(R[el]||0),{s:fs,w:700})+icon(ok?'check':'cross',W/2+cw*1.3,y,fs*1.3,ok?'#3ddc84':'#ff5d5d'))});
    g+=upG(ap(e,0,0,.4,1),6,tx(W/2-cw*.6,y0-rh*.75,'left',{s:fs*.75,c:'#a9acb8'})+tx(W/2+cw*.4,y0-rh*.75,'right',{s:fs*.75,c:'#a9acb8'}))}
  return g};

/* metal: ions in a sea of electrons; flow = current, slide = malleable layers, nonmetal = no free electrons */
V.metal=(p,X)=>{const{W,H,t,e,col}=X;const m=p.mode||'sea';const cols=9,rows=5;const s=Math.min(W*.8/cols,H*.66/rows),ox=W/2-s*cols/2+s/2,oy=H*.46-s*rows/2+s/2;let g='';
  if(m==='nonmetal'){const R=rng(5);for(let i=0;i<14;i++){const x=W*.12+R()*W*.76,y=H*.16+R()*H*.6,a=R()*3;g+=popG(x,y,ap(e,i,.05,.5),`<g transform="rotate(${f2(a*60)} ${f2(x)} ${f2(y)})"><circle cx="${f2(x-s*.28)}" cy="${f2(y)}" r="${f2(s*.3)}" fill="#ffd84f"/><circle cx="${f2(x+s*.28)}" cy="${f2(y)}" r="${f2(s*.3)}" fill="#ffd84f"/></g>`)}
    return g+tx(W/2,H*.9,'separate molecules, no free electrons',{s:cl(s*.3,14,20),w:600,c:'#c9cbd6'})}
  const sl=m==='slide'?ez((e-1.2)/1.4)*s:0;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=ox+c*s+(r<2?sl:0),y=oy+r*s;g+=popG(x,y,ap(e,r*cols+c,.012,.4),`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(s*.36)}" fill="#c9ced8" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.5"/>`+tx(x,y+s*.13,'+',{s:s*.38,w:800,c:'#3b3f4a'}))}
  if(m==='slide'&&e>1.2)g+=arrowLine(ox-s*.5,oy-s*.75,ox+s*1.6,oy-s*.75,ez((e-1.2)/1.2),col,3);
  const R=rng(11);const N=40;for(let i=0;i<N;i++){const bx=R()*cols*s,by=R()*rows*s;let x,y;
    if(m==='flow'){x=ox-s/2+((bx+t*s*1.6)%(cols*s));y=oy-s/2+by+Math.sin(t*3+i)*4}else{x=ox-s/2+bx+Math.sin(t*1.3+i*1.7)*s*.35;y=oy-s/2+by+Math.cos(t*1.1+i)*s*.35}
    g+=`<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(Math.max(3,s*.09))}" fill="#5bb8ff" opacity="${f2(ez(e-.6))}"/>`}
  if(m==='flow')g+=upG(ap(e,0,0,.5,.8),8,icon('battery',W*.12,H*.9,cl(s*.9,30,56),col)+tx(W*.12+cl(s*.9,30,56)*.8,H*.9+6,'electrons drift → current',{s:cl(s*.3,14,20),w:700,a:'start'}));
  if(m==='sea')g+=upG(ap(e,0,0,.5,.8),8,tx(W/2,H*.92,'+ metal ions in a sea of free electrons',{s:cl(s*.3,14,20),w:600,c:'#c9cbd6'}));
  if(m==='slide')g+=upG(ap(e,0,0,.5,2),8,tx(W/2,H*.92,'layers slide but stay bonded: it bends, it does not snap',{s:cl(s*.3,14,20),w:600,c:'#c9cbd6'}));
  return g};

/* iso: nuclei side by side */
V.iso=(p,X)=>{const{W,H,e}=X;const L=p.list,n=L.length;let g='';
  L.forEach(([name,pr,ne],i)=>{const cx=W*(i+.5)/n,cy=H*.44,N=pr+ne,br=Math.min(W/n*.07,H*.05,24-Math.min(10,N*.2));const R=rng(3+i);const kinds=[...Array(N)].map((_,j)=>j<pr?'p':'n').sort(()=>R()-.5);
    let s=`<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(br*Math.sqrt(N)*1.15+14)}" fill="#ffffff" fill-opacity=".04" stroke="#ffffff" stroke-opacity=".12"/>`;
    kinds.forEach((k,j)=>{const rr=br*1.02*Math.sqrt(j+.5),a=j*2.39996;s+=`<circle cx="${f2(cx+Math.cos(a)*rr)}" cy="${f2(cy+Math.sin(a)*rr)}" r="${f2(br)}" fill="${k==='p'?'#ff5d6c':'#a8adbb'}" stroke="rgba(0,0,0,.35)"/>`});
    const fs=cl(W/n*.07,16,30),y2=cy+br*Math.sqrt(N)*1.15+fs*1.6;s+=tx(cx,y2,name,{s:fs,w:800,d:1});s+=tx(cx,y2+fs*1.2,pr+' protons',{s:fs*.62,w:700,c:'#ff8a95'})+tx(cx,y2+fs*2,ne+' neutrons',{s:fs*.62,w:700,c:'#c3c7d2'});
    g+=popG(cx,cy,ap(e,i,.35,.6),s)});return g};

/* sankey: energy in -> useful + wasted */
V.sankey=(p,X)=>{const{W,H,t,e,col}=X;const tot=p.in[1];const outs=p.out;const bandH=H*.36,cy=H*.44,xa=W*.06,xs=W*.4,xe=W*(W>H?.74:.8);let g='';const sc=bandH/tot;
  const k=ez((e-.2)/1.2);g+=`<rect x="${f2(xa)}" y="${f2(cy-bandH/2)}" width="${f2((xs-xa)*k)}" height="${f2(bandH)}" fill="#ffffff" fill-opacity=".16"/>`;
  g+=upG(ap(e,0,0,.4,.2),8,tx(xa,cy-bandH/2-14,`${p.in[0]} ${p.in[1]} ${p.u||'J'}`,{s:cl(H*.04,15,24),w:800,a:'start'}));
  let y=cy-bandH/2;const gap=H*.1;let ty=cy-(bandH+gap*(outs.length-1))/2;outs.forEach(([lab,v,cc],i)=>{const h=v*sc,c=cc||(i?'#8f94a3':col);if(i)ty+=outs[i-1][1]*sc+gap;const kk=ez((e-.9-i*.25)/1.1);if(kk>0){
      const x2=xs+(xe-xs)*kk;g+=`<path d="M${f2(xs)} ${f2(y)}C${f2(xs+(xe-xs)*.5)} ${f2(y)} ${f2(xs+(xe-xs)*.5)} ${f2(ty)} ${f2(x2)} ${f2(ty)}L${f2(x2)} ${f2(ty+h)}C${f2(xs+(xe-xs)*.5)} ${f2(ty+h)} ${f2(xs+(xe-xs)*.5)} ${f2(y+h)} ${f2(xs)} ${f2(y+h)}Z" fill="${c}" fill-opacity="${i?.35:.75}"/>`;
      if(kk>.9){g+=tx(xe+14,ty+h/2-2,`${lab}`,{s:cl(H*.038,14,22),w:800,a:'start',c:i?'#d6d8e0':c})+tx(xe+14,ty+h/2+cl(H*.038,14,22)*1.1,`${v} ${p.u||'J'}${i?' wasted':' useful'}`,{s:cl(H*.03,12,18),w:600,a:'start',c:'#a9acb8'})}}
    y+=h});
  if(p.ic)g+=popG(xs,cy,ap(e,0,0,.5,.5),`<circle cx="${f2(xs)}" cy="${f2(cy)}" r="${f2(Math.min(H*.1,W*.06))}" fill="#16171d" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`+icon(p.ic,xs,cy,Math.min(H*.1,W*.06)*1.1,'#fff'));
  if(p.eff)g+=upG(ap(e,0,0,.5,2.2),10,tx(W/2,H*.95,p.eff,{s:cl(H*.05,18,30),w:800,d:1,c:col}));return g};

/* bars: values as growing columns */
V.bars=(p,X)=>{const{W,H,e,col}=X;const d=p.d,n=d.length,mx=p.max||Math.max(...d.map(x=>x[1]));const L=W*.08,R=W*.94,bot=H*(p.cap?.74:.8),top=H*.12;const sl=(R-L)/n,bw=Math.min(sl*.64,130);let g='';
  g+=`<path d="M${f2(L)} ${f2(bot)}H${f2(R)}" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>`;const hl=p.hl==null?null:[].concat(p.hl);
  d.forEach(([lab,v,c2],i)=>{const k=ap(e,i,.16,.9,.1),h=(bot-top)*v/mx*ez(k),x=L+sl*(i+.5);const on=!hl||hl.includes(i);const c=c2||col;
    g+=`<rect x="${f2(x-bw/2)}" y="${f2(bot-h)}" width="${f2(bw)}" height="${f2(Math.max(0,h))}" rx="${f2(Math.min(10,bw*.12))}" fill="${c}" fill-opacity="${on?.9:.28}"/>`;
    const fs=cl(bw*.24,14,26);if(k>0)g+=tx(x,bot-h-12,p.fmt?p.fmt(v):String(v)+(p.u||''),{s:fs,w:800,d:1,c:on?'#fff':'#9a9daa',op:ez(k*2)});
    const ls=cl(sl*.11,12,18);g+=lines(x,bot+ls*1.6,wrap(lab,Math.max(6,Math.floor(sl/(ls*.56)))).slice(0,2),{s:ls,w:600,c:'#c9cbd6'},ls*1.2)});
  if(p.cap)g+=upG(ap(e,0,0,.5,n*.16+.6),10,tx(W/2,H*.95,p.cap,{s:cl(H*.045,16,28),w:800,d:1,c:col}));return g};

/* eq: maths written out line by line */
V.eq=(p,X)=>{const{W,H,e,col}=X;const l=p.l,n=l.length;const mxl=Math.max(...l.map(x=>x.length));const fs=Math.min(H/(n*1.75+.6),W*.92/(mxl*.56),p.max||96);const y0=H/2-(n-1)*fs*1.25/2+fs*.34;let g='';
  l.forEach((s,i)=>{const k=ap(e,i,p.gap||.7,.55);const on=p.hl==null?i===n-1&&n>1&&p.last!==false:[].concat(p.hl).includes(i);g+=upG(k,fs*.4,tx(W/2,y0+i*fs*1.25,s,{s:fs,w:800,d:1,c:on?col:'#f4f4f6',op:p.hl!=null&&!on?.55:1}))});
  if(p.cap)g+=upG(ap(e,n,p.gap||.7,.5),8,tx(W/2,Math.min(H*.94,y0+n*fs*1.25+fs*.1),p.cap,{s:cl(fs*.34,15,24),w:600,c:'#b7b9c6'}));return g};

/* tri: formula triangle */
V.tri=(p,X)=>{const{W,H,e,col}=X;const s=Math.min(W*.6,H*.78),cx=W/2,top=H/2-s*.45,bot=top+s*.86,lx=cx-s/2,rx=cx+s/2;let g='';const k=ez(e/.8);
  g+=`<path d="M${f2(cx)} ${f2(top)}L${f2(rx)} ${f2(bot)}L${f2(lx)} ${f2(bot)}Z" fill="${col}" fill-opacity=".08" stroke="${col}" stroke-width="3" stroke-dasharray="${f2(s*3)}" stroke-dashoffset="${f2(s*3*(1-k))}"/><path d="M${f2(cx-s*.27)} ${f2(top+s*.47)}H${f2(cx+s*.27)}M${f2(cx)} ${f2(top+s*.47)}V${f2(bot)}" stroke="${col}" stroke-width="3" opacity="${f2(k)}"/>`;
  const fs=s*.17;g+=popG(cx,top+s*.36,ap(e,0,0,.5,.6),tx(cx,top+s*.36,p.top,{s:fs,w:800,d:1}))+popG(cx-s*.2,bot-s*.13,ap(e,1,.2,.5,.6),tx(cx-s*.2,bot-s*.13,p.l,{s:fs,w:800,d:1}))+popG(cx+s*.2,bot-s*.13,ap(e,2,.2,.5,.6),tx(cx+s*.2,bot-s*.13,p.r,{s:fs,w:800,d:1}));
  if(p.cap)g+=upG(ap(e,0,0,.5,1.3),8,tx(cx,Math.min(H*.96,bot+fs*.9),p.cap,{s:cl(fs*.38,14,22),w:600,c:'#c9cbd6'}));return g};

/* dots: patterns behind sequences */
V.dots=(p,X)=>{const{W,H,e,col}=X;const s=p.seq,n=s.length;const cw=W/n;let g='';const sh=p.shape||'sq';
  const side=v=>sh==='sq'?Math.ceil(Math.sqrt(v)):sh==='tri'?Math.ceil((Math.sqrt(8*v+1)-1)/2):sh==='rect'?Math.ceil(Math.sqrt(v)):Math.min(v,5);
  const mxs=Math.max(...s.map(side));const r=Math.min(cw*.72/(mxs*2.4),H*.5/(mxs*2.4));const base=H*.62;
  s.forEach((v,i)=>{const cx=cw*(i+.5);const k=ap(e,i,.35,.5);let d='';
    if(sh==='sq'){const m=Math.round(Math.sqrt(v));for(let a=0;a<m;a++)for(let b=0;b<m;b++)d+=`<circle cx="${f2(cx+(b-(m-1)/2)*r*2.4)}" cy="${f2(base-r-a*r*2.4)}" r="${f2(r)}" fill="${col}"/>`}
    else if(sh==='tri'){const m=side(v);for(let a=0;a<m;a++)for(let b=0;b<=a;b++)d+=`<circle cx="${f2(cx+(b-a/2)*r*2.4)}" cy="${f2(base-r-(m-1-a)*r*2.4)}" r="${f2(r)}" fill="${col}"/>`}
    else{const per=5;for(let j=0;j<v;j++){const a=Math.floor(j/per),b=j%per;d+=`<circle cx="${f2(cx+(b-2)*r*2.4)}" cy="${f2(base-r-a*r*2.4)}" r="${f2(r)}" fill="${col}"/>`}}
    g+=upG(k,16,d+tx(cx,base+cl(cw*.18,26,54),String(v),{s:cl(cw*.2,22,56),w:800,d:1}));
    if(p.d&&i<n-1){const kk=ap(e,i,.35,.4,.5);g+=upG(kk,8,tx(cw*(i+1),base+cl(cw*.18,26,54)+cl(cw*.15,20,40),(s[i+1]-v>=0?'+':'−')+Math.abs(s[i+1]-v),{s:cl(cw*.14,16,32),w:800,d:1,c:col}))}});
  return g};

/* gen: a magnet spinning in a coil makes current */
V.gen=(p,X)=>{const{W,H,t,e,col}=X;const cx=W*.36,cy=H*.46,R=Math.min(W*.2,H*.3);const sp=p.spin==null?1:p.spin;const a=t*sp*2.4;let g='';
  for(let i=0;i<7;i++){const y=cy-R*.75+i*R*.25;g+=`<ellipse cx="${f2(cx)}" cy="${f2(y)}" rx="${f2(R*1.05)}" ry="${f2(R*.13)}" fill="none" stroke="#e08a5a" stroke-width="${f2(R*.06)}" opacity=".55"/>`}
  const mw=R*1.3,mh=R*.34;g+=`<g transform="rotate(${f2(a*57.3)} ${f2(cx)} ${f2(cy)})"><rect x="${f2(cx-mw/2)}" y="${f2(cy-mh/2)}" width="${f2(mw/2)}" height="${f2(mh)}" rx="6" fill="#ff5d6c"/><rect x="${f2(cx)}" y="${f2(cy-mh/2)}" width="${f2(mw/2)}" height="${f2(mh)}" rx="6" fill="#5b8cff"/>`+tx(cx-mw/4,cy+mh*.25,'N',{s:mh*.7,w:800,c:'#fff'})+tx(cx+mw/4,cy+mh*.25,'S',{s:mh*.7,w:800,c:'#fff'})+'</g>';
  for(let i=0;i<7;i++){const y=cy-R*.75+i*R*.25;g+=`<path d="M${f2(cx-R*1.05)} ${f2(y)}A${f2(R*1.05)} ${f2(R*.13)} 0 0 0 ${f2(cx+R*1.05)} ${f2(y)}" fill="none" stroke="#e08a5a" stroke-width="${f2(R*.06)}"/>`}
  const bx=W*.8,by=cy-R*.2,br=Math.min(W*.07,H*.1);const I=sp*Math.abs(Math.sin(a));
  g+=`<path d="M${f2(cx+R*1.05)} ${f2(cy-R*.75)}H${f2(bx)}V${f2(by-br)}M${f2(cx+R*1.05)} ${f2(cy+R*.75)}H${f2(bx)}V${f2(by+br*1.4)}" stroke="#c9cbd6" stroke-width="3" fill="none"/>`;
  g+=`<circle cx="${f2(bx)}" cy="${f2(by)}" r="${f2(br*2.6)}" fill="url(#gl)" opacity="${f2(I)}"/><defs>${glow('gl','#ffd84f')}</defs>`+icon('bulb',bx,by+br*.2,br*2.2,I>.25?'#ffd84f':'#c9cbd6');
  const fs=cl(R*.16,14,22);g+=upG(ap(e,0,0,.5,.6),6,tx(cx,cy+R*1.2,'magnet spins inside a coil',{s:fs,w:600,c:'#c9cbd6'})+tx(bx,by+br*2.4,'current lights the bulb',{s:fs,w:600,c:'#c9cbd6'}));return g};

/* wave: labelled transverse or longitudinal wave, optional bobbing duck to show energy not matter */
V.wave=(p,X)=>{const{W,H,t,e,col}=X;const mid=H*.5,A=H*.17*(p.A||1),lam=W*.36*(p.lam||1),om=2*Math.PI*(p.f||.6);let g='';const k=ez(e/1);const x0=W*.04,x1=W*.96;
  if(p.type==='long'){const N=46;for(let i=0;i<N;i++){const bx=x0+(x1-x0)*i/(N-1);const x=bx+Math.sin(2*Math.PI*bx/lam-om*t)*lam*.06;g+=`<line x1="${f2(x)}" x2="${f2(x)}" y1="${f2(mid-H*.16)}" y2="${f2(mid+H*.16)}" stroke="${col}" stroke-width="3" opacity="${f2(k)}"/>`}
    if(p.lbl){const fs=cl(H*.04,14,22);g+=upG(ap(e,0,0,.5,.8),8,tx(W*.3,mid-H*.22,'compression',{s:fs,w:700})+tx(W*.62,mid-H*.22,'rarefaction',{s:fs,w:700,c:'#a9acb8'}))}
    g+=upG(ap(e,0,0,.5,.6),8,arrowLine(W*.35,H*.84,W*.65,H*.84,1,'#fff',2.5)+tx(W/2,H*.93,'vibrations along the direction of travel',{s:cl(H*.035,13,20),w:600,c:'#c9cbd6'}));return g}
  let d='';const n=120;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;if(i/n>k)break;const y=mid-A*Math.sin(2*Math.PI*(x-x0)/lam-om*t);d+=(i?'L':'M')+f2(x)+' '+f2(y)}
  g+=`<path d="M${f2(x0)} ${f2(mid)}H${f2(x1)}" stroke="#fff" stroke-opacity=".2" stroke-dasharray="5 7"/><path d="${d}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`;
  const L=[].concat(p.lbl||[]);const fs=cl(H*.04,14,22);const ph=om*t;const cX=x0+lam*(.25+ph/(2*Math.PI)%1);
  if(L.includes('A')){const xa=x0+lam*1.25;const ya=mid-A*Math.sin(2*Math.PI*(xa-x0)/lam-ph);g+=upG(ap(e,0,0,.4,1),6,`<path d="M${f2(xa)} ${f2(mid)}V${f2(ya)}" stroke="#fff" stroke-width="2.5"/>`+tx(xa+10,(mid+ya)/2+5,'amplitude',{s:fs,w:700,a:'start'}))}
  if(L.includes('λ')){const y=H*.15;g+=upG(ap(e,0,0,.4,1.3),6,`<path d="M${f2(x0+lam*.25)} ${f2(y)}H${f2(x0+lam*1.25)}M${f2(x0+lam*.25)} ${f2(y-8)}v16M${f2(x0+lam*1.25)} ${f2(y-8)}v16" stroke="#ffd84f" stroke-width="2.5"/>`+tx(x0+lam*.75,y-12,'wavelength λ',{s:fs,w:700,c:'#ffd84f'}))}
  if(L.includes('crest')){const xc=x0+lam*(2.25+(ph/(2*Math.PI))%1);g+=upG(ap(e,0,0,.4,1.6),6,(xc<x1?tx(xc,mid-A-14,'crest',{s:fs,w:700}):'')+(xc-lam/2<x1&&xc-lam/2>x0?tx(xc-lam/2,mid+A+30,'trough',{s:fs,w:700,c:'#a9acb8'}):''))}
  if(p.duck){const xd=W*.5,yd=mid-A*Math.sin(2*Math.PI*(xd-x0)/lam-ph);g+=`<path d="M${f2(xd)} ${f2(mid-A-20)}V${f2(mid+A+20)}" stroke="#fff" stroke-opacity=".35" stroke-dasharray="4 6"/><circle cx="${f2(xd)}" cy="${f2(yd)}" r="${f2(Math.max(9,H*.028))}" fill="#ffd84f" stroke="#14151a" stroke-width="2"/>`;
    g+=upG(ap(e,0,0,.5,.8),6,(W<620?tx(x0,H*.9,'the duck only bobs up and down:',{s:fs*.9,w:600,a:'start',c:'#c9cbd6'})+tx(x0,H*.9+fs*1.2,'the water does not travel',{s:fs*.9,w:600,a:'start',c:'#c9cbd6'}):tx(x0,H*.95,'the duck only bobs up and down: the water does not travel',{s:fs*.9,w:600,a:'start',c:'#c9cbd6'}))+arrowLine(W*.62,H*.09,W*.88,H*.09,1,'#fff',2.5)+tx(W*.6,H*.09+6,'energy travels',{s:fs*.9,w:700,a:'end'}))}
  return g};

/* body/zoom: nested scale levels (organism -> cell -> nucleus -> DNA) */
V.zoom=(p,X)=>{const{W,H,e,col}=X;const L=p.it,n=L.length;let g='';const s0=Math.min(W/(n*1.5),H*.4);
  L.forEach(([ic,lab,sz],i)=>{const cx=W*(i+.5)/n,cy=H*.44,r=s0*(.5-.06*i);const k=ap(e,i,.45,.5);
    let s=badge(ic,cx,cy,Math.max(r,s0*.26),col)+tx(cx,cy+s0*.62,lab,{s:cl(s0*.15,14,22),w:700})+(sz?tx(cx,cy+s0*.62+cl(s0*.14,14,20)*1.2,sz,{s:cl(s0*.12,12,18),w:600,c:col}):'');
    g+=popG(cx,cy,k,s);if(i<n-1){const kk=ap(e,i,.45,.4,.3);g+=arrowLine(cx+s0*.42,cy,W*(i+1.5)/n-s0*.42,cy,kk,'rgba(255,255,255,.5)',2.5)}});return g};

SR.V=V;
SR.vis=(kind,p,X)=>{try{return V[kind]?V[kind](p||{},X):''}catch(err){return ''}};
SR.visStatic=(kind,p,W,H,col)=>`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" width="100%" height="100%">${SR.vis(kind,p,{W,H,t:3,e:30,h:30,col})}</svg>`;
SR.fm=fm;SR.EC=EC;
}
