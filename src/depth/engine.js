// PopFacade depth engine — v0.4 TECHNICAL SHEET language.
// Dimensioned architectural sheet: ink outlines, grey/sepia value shading,
// material hatch patterns (wood vertical, brick, concrete speckle, glass
// diagonal, perforated dots, slats), selective warm wood/brick colour.
// Units: feet on sheet. Depth param is inches; returns at 0.55 foreshorten.
export const SUN = { azimuth: -0.55, elevation: 0.85, label: "2:30 PM" };
export const INK = '#23211e';
export const f = (n) => Math.round(n * 1000) / 1000;
export function shade(hex, amt) {
  let h = String(hex).replace('#',''); if (h.length===3) h=[...h].map(c=>c+c).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(h)) h='cbbfa8';
  let [r,g,b] = [0,2,4].map(i=>parseInt(h.substr(i,2),16));
  const t = amt<0?0:255, p=Math.abs(amt);
  r=Math.round(r+(t-r)*p); g=Math.round(g+(t-g)*p); b=Math.round(b+(t-b)*p);
  return `rgb(${r},${g},${b})`;
}
// Pull colour toward warm sepia paper grey (technical sheet feel)
export function mute(hex, amt=0.32){
  let h=String(hex).replace('#',''); if(h.length===3)h=[...h].map(c=>c+c).join('');
  if(!/^[0-9a-fA-F]{6}$/.test(h)) return hex;
  const [r,g,b]=[0,2,4].map(i=>parseInt(h.substr(i,2),16));
  const mix=(v,t)=>Math.round(v+(t-v)*amt);
  return `rgb(${mix(r,214)},${mix(g,205)},${mix(b,188)})`;
}
export const ret = (depthIn) => Math.max(0.04, (depthIn/12)*0.55);
export const shadowOp = (depthIn) => Math.min(0.42, 0.14 + depthIn/170);
const rnd = (seed,i)=>{const v=Math.sin(seed*127.1+i*311.7)*43758.5453;return v-Math.floor(v);};

// Crisp ink outline (technical pen), heavier outer line.
export function ink(x,y,w,h,sw=0.055,rx=0){
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="none" stroke="${INK}" stroke-width="${sw}"/>`;
}
export function inkPath(d,sw=0.06,fill='none',op=1){
  return `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" opacity="${op}"/>`;
}
// Flat value wash: sepia gradient, darker pooling at base (sheet shading)
export function wash(x,y,w,h,c,id,op=0.95,rx=0){
  return `<defs><linearGradient id="${id}-w" x1="0" y1="0" x2="0.25" y2="1">
    <stop offset="0" stop-color="${shade(c,0.24)}"/><stop offset="0.55" stop-color="${mute(c,0.22)}"/>
    <stop offset="1" stop-color="${shade(c,-0.20)}"/></linearGradient></defs>
  <rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="url(#${id}-w)" opacity="${op}"/>
  <rect x="${f(x)}" y="${f(y+h*0.88)}" width="${f(w)}" height="${f(h*0.12)}" fill="${shade(c,-0.30)}" opacity="0.30"/>`;
}
// Diagonal hatch shadow
export function hatch(x,y,w,h,id,op=0.55,gap=0.15){
  return `<defs><pattern id="${id}-h" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
    <line x1="0" y1="0" x2="0" y2="${gap}" stroke="${INK}" stroke-width="0.030"/></pattern></defs>
  <rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="url(#${id}-h)" opacity="${op}"/>`;
}
/* ---------- Material hatch patterns (reference sheet language) ---------- */
// kind: wood | brick | concrete | glass | perforated | stone | slat
export function patternFill(kind,x,y,w,h,c,id,op=1){
  const pid=`${id}-pat-${kind}`;
  let def='';
  if(kind==='wood') def=`<pattern id="${pid}" width="0.30" height="1.6" patternUnits="userSpaceOnUse">
    <rect width="0.30" height="1.6" fill="${mute(c,0.08)}"/>
    <line x1="0.02" y1="0" x2="0.02" y2="1.6" stroke="${shade(c,-0.45)}" stroke-width="0.035"/>
    <path d="M0.15,0 q0.05,0.8 0,1.6" stroke="${shade(c,-0.32)}" stroke-width="0.022" fill="none" opacity="0.7"/></pattern>`;
  else if(kind==='brick') def=`<pattern id="${pid}" width="0.72" height="0.36" patternUnits="userSpaceOnUse">
    <rect width="0.72" height="0.36" fill="${mute(c,0.05)}"/>
    <path d="M0,0.18 H0.72 M0,0.36 H0.72 M0.18,0 V0.18 M0.54,0.18 V0.36 M0.36,0 V0.18 M0.02,0.18 V0.36" stroke="${shade(c,-0.42)}" stroke-width="0.030" fill="none"/>
    <circle cx="0.4" cy="0.13" r="0.028" fill="${shade(c,-0.3)}" opacity="0.6"/><circle cx="0.9" cy="0.39" r="0.028" fill="${shade(c,-0.3)}" opacity="0.6"/></pattern>`;
  else if(kind==='concrete') def=`<pattern id="${pid}" width="0.9" height="0.9" patternUnits="userSpaceOnUse">
    <rect width="0.9" height="0.9" fill="${mute(c,0.18)}"/>
    <circle cx="0.18" cy="0.22" r="0.035" fill="${INK}" opacity="0.45"/><circle cx="0.55" cy="0.12" r="0.025" fill="${INK}" opacity="0.4"/>
    <circle cx="0.75" cy="0.48" r="0.04" fill="${INK}" opacity="0.38"/><circle cx="0.32" cy="0.66" r="0.028" fill="${INK}" opacity="0.42"/>
    <circle cx="0.62" cy="0.82" r="0.032" fill="${INK}" opacity="0.35"/><path d="M0.08,0.85 q0.3,-0.12 0.6,0" stroke="${INK}" stroke-width="0.02" fill="none" opacity="0.3"/></pattern>`;
  else if(kind==='glass') def=`<pattern id="${pid}" width="0.85" height="0.85" patternUnits="userSpaceOnUse">
    <rect width="0.85" height="0.85" fill="${mute(c,0.30)}"/>
    <path d="M-0.2,0.85 L0.85,-0.2 M0.25,1.05 L1.05,0.25" stroke="#5a666c" stroke-width="0.028" opacity="0.75"/></pattern>`;
  else if(kind==='perforated') def=`<pattern id="${pid}" width="0.34" height="0.34" patternUnits="userSpaceOnUse">
    <rect width="0.34" height="0.34" fill="${mute(c,0.12)}"/>
    <circle cx="0.09" cy="0.09" r="0.045" fill="${INK}"/><circle cx="0.26" cy="0.26" r="0.045" fill="${INK}"/></pattern>`;
  else if(kind==='stone') def=`<pattern id="${pid}" width="1.5" height="1.0" patternUnits="userSpaceOnUse">
    <rect width="1.5" height="1.0" fill="${mute(c,0.10)}"/>
    <path d="M0,0.5 H1.5 M0.5,0 V0.5 M1.05,0.5 V1.0 M0.18,0.5 V1.0" stroke="${shade(c,-0.4)}" stroke-width="0.035" fill="none"/>
    <circle cx="0.3" cy="0.25" r="0.03" fill="${INK}" opacity="0.4"/><circle cx="1.2" cy="0.75" r="0.035" fill="${INK}" opacity="0.35"/></pattern>`;
  else def=`<pattern id="${pid}" width="0.32" height="0.32" patternUnits="userSpaceOnUse">
    <rect width="0.32" height="0.32" fill="${mute(c,0.15)}"/>
    <line x1="0.03" y1="0" x2="0.03" y2="0.32" stroke="${INK}" stroke-width="0.05"/></pattern>`;
  return `<defs>${def}</defs><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="url(#${pid})" opacity="${op}"/>`;
}
// Wood soffit: warm planks + grain + downlights
export function woodGrain(x,y,w,h,c='#9a6a42',id='wg',lights=0){
  let s=patternFill('wood',x,y,w,h,c,id);
  s+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${shade(c,-0.35)}" opacity="0.18"/>`;
  const planks=Math.max(2,Math.round(h/0.4));
  for(let i=1;i<planks;i++){const py=y+h*i/planks;
    s+=`<line x1="${f(x+0.05)}" y1="${f(py)}" x2="${f(x+w-0.05)}" y2="${f(py)}" stroke="${shade(c,-0.5)}" stroke-width="0.032" opacity="0.7"/>`;}
  for(let i=0;i<lights;i++){const cx=x+w*(i+0.5)/lights;
    s+=`<rect x="${f(cx-0.11)}" y="${f(y+h*0.40)}" width="0.22" height="0.16" fill="#2b2b2e"/>
        <circle cx="${f(cx)}" cy="${f(y+h*0.48)}" r="0.055" fill="#ffe9bd"/>`;}
  return s;
}
// Recessed opening: grey value returns, hatched soffit/right return
export function recess(p, backFill) {
  const {x,y,w,h,depth,c1,id} = p, r = Math.min(ret(depth), w*0.22, h*0.22);
  const ix=x+r, iy=y+r*0.9, iw=w-2*r, ih=h-r*1.55;
  return { ix,iy,iw,ih, svg: `
  <defs><linearGradient id="${id}-cs" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3c3a36" stop-opacity="${shadowOp(depth)}"/>
    <stop offset="0.45" stop-color="#3c3a36" stop-opacity="0"/></linearGradient></defs>
  <rect x="${f(ix)}" y="${f(iy)}" width="${f(iw)}" height="${f(ih)}" fill="${mute(backFill,0.28)}"/>
  <polygon points="${x},${y} ${f(ix)},${f(iy)} ${f(ix)},${f(iy+ih)} ${x},${y+h}" fill="${shade(c1,-0.14)}"/>
  <polygon points="${x+w},${y} ${f(ix+iw)},${f(iy)} ${f(ix+iw)},${f(iy+ih)} ${x+w},${y+h}" fill="${shade(c1,-0.38)}"/>
  <polygon points="${x},${y} ${x+w},${y} ${f(ix+iw)},${f(iy)} ${f(ix)},${f(iy)}" fill="${shade(c1,-0.48)}"/>
  <polygon points="${x},${y+h} ${x+w},${y+h} ${f(ix+iw)},${f(iy+ih)} ${f(ix)},${f(iy+ih)}" fill="${shade(c1,0.16)}"/>
  ${hatch(x+w-r,y,r,h,id+'r',0.5,0.14)}
  ${hatch(x,y,w,r*0.9,id+'t',0.55,0.14)}
  <rect x="${f(ix)}" y="${f(iy)}" width="${f(iw)}" height="${f(ih)}" fill="url(#${id}-cs)"/>
  ${ink(ix,iy,iw,ih,0.05)}${ink(x,y,w,h,0.075)}`};
}
// Proud slab band: dark ink band + wood soffit + cast shadow hatch
export function slab(p, thickFt, soffitFill) {
  const {x,y,w,depth,c1,id}=p, r=Math.min(ret(depth),0.55); // v2.3 cap: full-width bands drew huge white wedges
  const wood = /#8|#a|#b|#7|#5/.test(String(soffitFill)) ? soffitFill : '#9a6a42';
  return `<defs><linearGradient id="${id}-sh" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3c3a36" stop-opacity="${shadowOp(depth)+0.12}"/>
    <stop offset="1" stop-color="#3c3a36" stop-opacity="0"/></linearGradient></defs>
  <rect x="${f(x+0.15)}" y="${f(y+thickFt)}" width="${f(w-0.1)}" height="${f(0.7+depth/26)}" fill="url(#${id}-sh)"/>
  ${hatch(x+0.15,y+thickFt,w-0.1,Math.min(0.9,0.35+depth/55),id+'sh',0.38,0.16)}
  <polygon points="${x},${y} ${f(x+r*0.7)},${f(y-r*0.45)} ${f(x+w+r*0.7)},${f(y-r*0.45)} ${x+w},${y}" fill="${shade(c1,0.30)}"/>
  <rect x="${x}" y="${y}" width="${w}" height="${f(thickFt*0.52)}" fill="${shade(c1,-0.18)}"/>
  ${woodGrain(x,y+thickFt*0.52,w,thickFt*0.48,wood,id+'sf',Math.max(2,Math.round(w/4)))}
  <line x1="${f(x-0.08)}" y1="${y}" x2="${f(x+w+0.08)}" y2="${y}" stroke="${INK}" stroke-width="0.09"/>
  <line x1="${x}" y1="${f(y+thickFt)}" x2="${x+w}" y2="${f(y+thickFt)}" stroke="${INK}" stroke-width="0.055"/>`;
}
// Sheet glass: diagonal glass hatch, warm interior glow option, reflection slash, ink frame
export function glass(p, ix,iy,iw,ih, tint="#b9c8cc") {
  const {id}=p;
  let s=patternFill('glass',ix,iy,iw,ih,tint,id);
  s+=`<polygon points="${f(ix+iw*0.08)},${f(iy+ih)} ${f(ix+iw*0.40)},${f(iy)} ${f(ix+iw*0.56)},${f(iy)} ${f(ix+iw*0.24)},${f(iy+ih)}" fill="#ffffff" opacity="0.28"/>`;
  s+=`<polygon points="${f(ix+iw*0.62)},${f(iy+ih)} ${f(ix+iw*0.86)},${f(iy)} ${f(ix+iw*0.94)},${f(iy)} ${f(ix+iw*0.70)},${f(iy+ih)}" fill="#ffffff" opacity="0.18"/>`;
  // curtain stripes
  for(let i=0;i<Math.max(2,iw*0.9);i++){const cx=ix+0.3+i*(iw-0.6)/Math.max(2,iw*0.9);
    s+=`<line x1="${f(cx)}" y1="${f(iy+0.06)}" x2="${f(cx+0.05)}" y2="${f(iy+ih-0.06)}" stroke="#ffffff" stroke-width="0.07" opacity="0.35"/>`;}
  s+=ink(ix,iy,iw,ih,0.065);
  return s;
}
export function woodSlats(x,y,w,h,c,id,pitch=0.32){
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${shade(c,-0.58)}"/>`;
  for(let sx=x,i=0; sx<x+w-0.05; sx+=pitch,i++){
    const sw=Math.min(pitch*0.68, x+w-sx);
    s+=`<rect x="${f(sx)}" y="${y}" width="${f(sw)}" height="${h}" fill="${mute(c,0.06)}"/>
        <line x1="${f(sx+sw*0.45)}" y1="${f(y+0.08)}" x2="${f(sx+sw*0.45)}" y2="${f(y+h-0.08)}" stroke="${shade(c,-0.45)}" stroke-width="0.022" opacity="0.65"/>
        <line x1="${f(sx)}" y1="${y}" x2="${f(sx)}" y2="${f(y+h)}" stroke="${INK}" stroke-width="0.032" opacity="0.7"/>`;
  }
  return s+ink(x,y,w,h,0.06);
}
// Ink foliage: muted green-grey wash blobs + ink leaf sprigs (sheet plants)
export function foliage(x,y,w,len,c="#6f8560",seed=1,scale=1){
  let s='<g class="pf-grass">'; const cols=['#a8b894','#87997a','#6d8266','#c0c8ac'];
  for(let layer=0;layer<3;layer++){
    for(let i=0;i<Math.max(9,w*6.5);i++){
      const cx=x+rnd(seed+i+layer*40,w)*w, cy=y+rnd(seed+i*3+layer,len)*len*(0.4+layer*0.28),
            r=(0.20+rnd(seed+i*7+layer,5)*0.38)*scale;
      s+=`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(r*1.25)}" ry="${f(r)}" fill="${cols[(i+layer)%4]}" opacity="${0.55+layer*0.15}"/>`;
    }
  }
  for(let i=0;i<Math.max(6,w*3);i++){const cx=x+rnd(seed+i+80,w)*w, cy=y+rnd(seed+i+90,len)*len*0.95;
    s+=`<path d="M${f(cx)},${f(cy)} q0.14,-0.26 0.34,-0.34 M${f(cx)},${f(cy)} q-0.16,-0.2 -0.34,-0.24 M${f(cx)},${f(cy)} q0.02,-0.3 0.1,-0.44" stroke="#3f4a3a" stroke-width="0.032" fill="none" opacity="0.85"/>`;}
  return s+'</g>';
}
export function tree(x,yBase,h,seed=1,w=3.4){
  let s='<g class="pf-grass">'+`<path d="M${f(x)},${f(yBase)} q0.08,${f(-h*0.45)} -0.05,${f(-h*0.72)} M${f(x)},${f(yBase-h*0.4)} q${f(-w*0.28)},${f(-h*0.16)} ${f(-w*0.42)},${f(-h*0.34)} M${f(x)},${f(yBase-h*0.48)} q${f(w*0.3)},${f(-h*0.14)} ${f(w*0.44)},${f(-h*0.3)}" stroke="#4a3d2c" stroke-width="0.09" fill="none"/>`;
  s+=foliage(x-w/2,yBase-h,w,h*0.52,'#6f8560',seed);
  return s+'</g>';
}
export function hedge(x,y,w,h,seed=3){
  let s='<g class="pf-grass">'+wash(x,y,w,h,'#93a37e','hg'+seed+Math.round(x*10),0.9,0.15);
  s+=foliage(x,y-0.15,w,h*0.85,'#6f8560',seed);
  s+=`<line x1="${f(x)}" y1="${f(y+0.05)}" x2="${f(x+w)}" y2="${f(y+0.02)}" stroke="${INK}" stroke-width="0.05" opacity="0.7"/>`;
  return s+'</g>';
}
export function dapple(x,y,w,h,seed=4){
  let s='<g class="pf-grass">';
  for(let i=0;i<Math.max(4,w*h*0.5);i++){
    const cx=x+rnd(seed+i,w)*w, cy=y+rnd(seed+i+40,h)*h, r=0.13+rnd(seed+i+80,6)*0.3;
    s+=`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(r*1.4)}" ry="${f(r*0.8)}" fill="#6d7a66" opacity="0.15" transform="rotate(${f(rnd(i,seed)*60-30)} ${f(cx)} ${f(cy)})"/>`;
  }
  return s+'</g>';
}
export const frame = (x,y,w,h,c,t=0.14)=>ink(x,y,w,h,Math.max(0.055,t*0.5));
