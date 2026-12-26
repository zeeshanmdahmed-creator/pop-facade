// PopFacade depth engine — v0.3 watercolour sketch language.
// Architectural sketch elevation: thin ink outlines, translucent wash fills with
// gradient pooling, diagonal hatch shadows, wood-grain soffits, blob foliage.
// Units: feet on sheet. Depth param is inches; returns drawn at 0.55 foreshorten.
export const SUN = { azimuth: -0.55, elevation: 0.85, label: "2:30 PM" };
export const INK = '#2e2e33';
export const f = (n) => Math.round(n * 1000) / 1000;
export function shade(hex, amt) {
  let h = String(hex).replace('#',''); if (h.length===3) h=[...h].map(c=>c+c).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(h)) h='cbbfa8';
  let [r,g,b] = [0,2,4].map(i=>parseInt(h.substr(i,2),16));
  const t = amt<0?0:255, p=Math.abs(amt);
  r=Math.round(r+(t-r)*p); g=Math.round(g+(t-g)*p); b=Math.round(b+(t-b)*p);
  return `rgb(${r},${g},${b})`;
}
// Muted natural palette: pull any colour toward warm paper grey (watercolour feel)
export function mute(hex, amt=0.32){
  let h=String(hex).replace('#',''); if(h.length===3)h=[...h].map(c=>c+c).join('');
  if(!/^[0-9a-fA-F]{6}$/.test(h)) return hex;
  const [r,g,b]=[0,2,4].map(i=>parseInt(h.substr(i,2),16));
  const mix=(v,t)=>Math.round(v+(t-v)*amt);
  return `rgb(${mix(r,216)},${mix(g,208)},${mix(b,192)})`;
}
export const ret = (depthIn) => Math.max(0.04, (depthIn/12)*0.55);
export const shadowOp = (depthIn) => Math.min(0.34, 0.10 + depthIn/200);
const rnd = (seed,i)=>{const v=Math.sin(seed*127.1+i*311.7)*43758.5453;return v-Math.floor(v);};

// Thin ink outline, slightly doubled like a hand-drawn pen line.
export function ink(x,y,w,h,sw=0.045,rx=0){
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="none" stroke="${INK}" stroke-width="${sw}"/>`
       + `<rect x="${f(x+0.035)}" y="${f(y+0.03)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="none" stroke="${INK}" stroke-width="${f(sw*0.45)}" opacity="0.35"/>`;
}
export function inkPath(d,sw=0.05,fill='none',op=1){
  return `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" opacity="${op}"/>`;
}
// Watercolour wash fill: translucent base, pooling darker at bottom, pale bloom top-left.
export function wash(x,y,w,h,c,id,op=0.92,rx=0){
  return `<defs><linearGradient id="${id}-w" x1="0" y1="0" x2="0.35" y2="1">
    <stop offset="0" stop-color="${shade(c,0.30)}"/><stop offset="0.55" stop-color="${mute(c,0.18)}"/>
    <stop offset="1" stop-color="${shade(c,-0.16)}"/></linearGradient></defs>
  <rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="url(#${id}-w)" opacity="${op}"/>
  <ellipse cx="${f(x+w*0.28)}" cy="${f(y+h*0.22)}" rx="${f(w*0.34)}" ry="${f(h*0.26)}" fill="#ffffff" opacity="0.20"/>
  <rect x="${f(x)}" y="${f(y+h*0.86)}" width="${f(w)}" height="${f(h*0.14)}" fill="${shade(c,-0.28)}" opacity="0.28"/>`;
}
// Diagonal ink hatch shadow clipped to a rect (reference shadow language).
export function hatch(x,y,w,h,id,op=0.5,gap=0.16){
  return `<defs><pattern id="${id}-h" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
    <line x1="0" y1="0" x2="0" y2="${gap}" stroke="${INK}" stroke-width="0.028"/></pattern></defs>
  <rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="url(#${id}-h)" opacity="${op}"/>`;
}
// Wood-grain soffit / canopy underside: warm brown wash, plank lines, grain streaks, downlights.
export function woodGrain(x,y,w,h,c='#a9744f',id='wg',lights=0){
  let s=`<defs><linearGradient id="${id}-wood" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${shade(c,0.22)}"/><stop offset="0.6" stop-color="${mute(c,0.10)}"/>
    <stop offset="1" stop-color="${shade(c,-0.30)}"/></linearGradient></defs>
  <rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="url(#${id}-wood)"/>`;
  const planks=Math.max(3,Math.round(h/0.34));
  for(let i=1;i<planks;i++){const py=y+h*i/planks;
    s+=`<line x1="${f(x+0.05)}" y1="${f(py)}" x2="${f(x+w-0.05)}" y2="${f(py+rnd(i,x)*0.04-0.02)}" stroke="${shade(c,-0.45)}" stroke-width="0.03" opacity="0.65"/>`;}
  for(let i=0;i<Math.max(6,w*2.2);i++){const gy=y+rnd(i+3,w)*h, gx=x+rnd(i+9,h)*(w*0.7);
    s+=`<path d="M${f(gx)},${f(gy)} q${f(w*0.14)},${f(rnd(i,7)*0.1-0.05)} ${f(w*0.3)},0" stroke="${shade(c,-0.38)}" stroke-width="0.025" fill="none" opacity="0.5"/>`;}
  for(let i=0;i<lights;i++){const cx=x+w*(i+0.5)/lights;
    s+=`<rect x="${f(cx-0.11)}" y="${f(y+h*0.42)}" width="0.22" height="0.16" fill="#3a3a3e"/>
        <circle cx="${f(cx)}" cy="${f(y+h*0.5)}" r="0.055" fill="#ffe9bd"/>`;}
  return s;
}
// Recessed opening: wash back plane, hatched returns/soffit, ink edges.
export function recess(p, backFill) {
  const {x,y,w,h,depth,c1,id} = p, r = Math.min(ret(depth), w*0.22, h*0.22);
  const ix=x+r, iy=y+r*0.9, iw=w-2*r, ih=h-r*1.55;
  return { ix,iy,iw,ih, svg: `
  <defs><linearGradient id="${id}-cs" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#4a4a52" stop-opacity="${shadowOp(depth)}"/>
    <stop offset="0.4" stop-color="#4a4a52" stop-opacity="0"/></linearGradient></defs>
  <rect x="${f(ix)}" y="${f(iy)}" width="${f(iw)}" height="${f(ih)}" fill="${mute(backFill,0.15)}"/>
  <polygon points="${x},${y} ${f(ix)},${f(iy)} ${f(ix)},${f(iy+ih)} ${x},${y+h}" fill="${shade(c1,-0.10)}" opacity="0.9"/>
  <polygon points="${x+w},${y} ${f(ix+iw)},${f(iy)} ${f(ix+iw)},${f(iy+ih)} ${x+w},${y+h}" fill="${shade(c1,-0.30)}" opacity="0.92"/>
  <polygon points="${x},${y} ${x+w},${y} ${f(ix+iw)},${f(iy)} ${f(ix)},${f(iy)}" fill="${shade(c1,-0.42)}" opacity="0.94"/>
  <polygon points="${x},${y+h} ${x+w},${y+h} ${f(ix+iw)},${f(iy+ih)} ${f(ix)},${f(iy+ih)}" fill="${shade(c1,0.20)}"/>
  ${hatch(x+w-r,y,r,h,id+'r',0.42,0.15)}
  ${hatch(x,y,w,r*0.9,id+'t',0.5,0.15)}
  <rect x="${f(ix)}" y="${f(iy)}" width="${f(iw)}" height="${f(ih)}" fill="url(#${id}-cs)"/>
  ${ink(ix,iy,iw,ih,0.04)}${ink(x,y,w,h,0.055)}`};
}
// Proud slab / canopy: ink top edge, cream band, wood-grain soffit, soft cast shadow + hatch.
export function slab(p, thickFt, soffitFill) {
  const {x,y,w,depth,c1,id}=p, r=ret(depth);
  const wood = /#8|#a|#b|#7|#5/.test(String(soffitFill)) ? soffitFill : '#a9744f';
  return `<defs><linearGradient id="${id}-sh" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#55555e" stop-opacity="${shadowOp(depth)+0.10}"/>
    <stop offset="1" stop-color="#55555e" stop-opacity="0"/></linearGradient></defs>
  <rect x="${f(x+0.15)}" y="${f(y+thickFt)}" width="${f(w-0.1)}" height="${f(0.55+depth/30)}" fill="url(#${id}-sh)"/>
  ${hatch(x+0.15,y+thickFt,w-0.1,Math.min(0.8,0.3+depth/60),id+'sh',0.30,0.17)}
  <polygon points="${x},${y} ${f(x+r*0.7)},${f(y-r*0.45)} ${f(x+w+r*0.7)},${f(y-r*0.45)} ${x+w},${y}" fill="${shade(c1,0.26)}"/>
  <rect x="${x}" y="${y}" width="${w}" height="${f(thickFt*0.5)}" fill="${mute(c1,0.12)}"/>
  ${woodGrain(x,y+thickFt*0.5,w,thickFt*0.5,wood,id+'sf',Math.max(2,Math.round(w/4)))}
  <line x1="${f(x-0.06)}" y1="${y}" x2="${f(x+w+0.06)}" y2="${y}" stroke="${INK}" stroke-width="0.07"/>
  <line x1="${x}" y1="${f(y+thickFt)}" x2="${x+w}" y2="${f(y+thickFt)}" stroke="${INK}" stroke-width="0.045"/>`;
}
// Sketch glass: pale blue-grey wash, soft curtain stripes, faint hatch, dapple, ink frame.
export function glass(p, ix,iy,iw,ih, tint="#c3d5da") {
  const {id}=p; let s=`<defs><linearGradient id="${id}-gl" x1="0" y1="0" x2="0.6" y2="1">
    <stop offset="0" stop-color="#eef3f1"/><stop offset="0.45" stop-color="${mute(tint,0.25)}"/>
    <stop offset="1" stop-color="${shade(tint,-0.28)}"/></linearGradient></defs>
  <rect x="${f(ix)}" y="${f(iy)}" width="${f(iw)}" height="${f(ih)}" fill="url(#${id}-gl)" opacity="0.96"/>`;
  for(let i=0;i<Math.max(3,iw*1.6);i++){const cx=ix+rnd(i+5,iw)*iw;
    s+=`<path d="M${f(cx)},${f(iy+0.05)} q${f(rnd(i,3)*0.16-0.08)},${f(ih*0.5)} 0,${f(ih-0.1)}" stroke="#ffffff" stroke-width="${f(0.1+rnd(i,8)*0.16)}" fill="none" opacity="0.35"/>`;}
  s+=hatch(ix+iw*0.55,iy,iw*0.45,ih,id+'gl',0.16,0.2);
  s+=`<polygon points="${f(ix+iw*0.1)},${f(iy+ih)} ${f(ix+iw*0.42)},${f(iy)} ${f(ix+iw*0.58)},${f(iy)} ${f(ix+iw*0.26)},${f(iy+ih)}" fill="#fff" opacity="0.18"/>`;
  s+=dapple(ix,iy,iw,ih,id.length+iw);
  s+=ink(ix,iy,iw,ih,0.05);
  return s;
}
export function woodSlats(x,y,w,h,c,id,pitch=0.32){
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${shade(c,-0.5)}"/>`;
  for(let sx=x,i=0; sx<x+w-0.05; sx+=pitch,i++){
    const sw=Math.min(pitch*0.66, x+w-sx);
    s+=`<rect x="${f(sx)}" y="${y}" width="${f(sw)}" height="${h}" fill="${mute(c,0.12)}"/>
        <path d="M${f(sx+sw*0.4)},${f(y+0.1)} q${f(rnd(i,x)*0.06-0.03)},${f(h*0.5)} 0,${f(h-0.2)}" stroke="${shade(c,-0.42)}" stroke-width="0.025" fill="none" opacity="0.6"/>
        <line x1="${f(sx)}" y1="${y}" x2="${f(sx)}" y2="${f(y+h)}" stroke="${INK}" stroke-width="0.028" opacity="0.55"/>`;
  }
  return s+ink(x,y,w,h,0.045);
}
// Watercolour foliage: translucent green wash blobs + ink sprigs/leaves.
export function foliage(x,y,w,len,c="#6f9163",seed=1,scale=1){
  let s=''; const cols=['#9db98d','#7ba06e','#5d8460','#c2d2ae'];
  for(let layer=0;layer<3;layer++){
    for(let i=0;i<Math.max(9,w*6.5);i++){
      const cx=x+rnd(seed+i+layer*40,w)*w, cy=y+rnd(seed+i*3+layer,len)*len*(0.4+layer*0.28),
            r=(0.22+rnd(seed+i*7+layer,5)*0.42)*scale;
      s+=`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(r*1.25)}" ry="${f(r)}" fill="${cols[(i+layer)%4]}" opacity="${0.5+layer*0.16}"/>`;
    }
  }
  for(let i=0;i<Math.max(5,w*2.4);i++){const cx=x+rnd(seed+i+80,w)*w, cy=y+rnd(seed+i+90,len)*len*0.9;
    s+=`<path d="M${f(cx)},${f(cy)} q0.12,-0.22 0.3,-0.3 M${f(cx)},${f(cy)} q-0.14,-0.18 -0.3,-0.22" stroke="#47603f" stroke-width="0.03" fill="none" opacity="0.75"/>`;}
  return s;
}
// Sketch tree: thin trunk/branches + watercolour canopy blobs.
export function tree(x,yBase,h,seed=1,w=3.4){
  let s=`<path d="M${f(x)},${f(yBase)} q0.08,${f(-h*0.45)} -0.05,${f(-h*0.72)} M${f(x)},${f(yBase-h*0.4)} q${f(-w*0.28)},${f(-h*0.16)} ${f(-w*0.42)},${f(-h*0.34)} M${f(x)},${f(yBase-h*0.48)} q${f(w*0.3)},${f(-h*0.14)} ${f(w*0.44)},${f(-h*0.3)}" stroke="#6b5138" stroke-width="0.09" fill="none"/>`;
  s+=foliage(x-w/2,yBase-h,w,h*0.52,'#6f9163',seed);
  return s;
}
// Watercolour hedge block with ink top edge and leaf sprigs.
export function hedge(x,y,w,h,seed=3){
  let s=wash(x,y,w,h,'#8fae7d','hg'+seed+x,0.85,0.18);
  s+=foliage(x,y-0.15,w,h*0.85,'#6f9163',seed);
  s+=`<line x1="${f(x)}" y1="${f(y+0.05)}" x2="${f(x+w)}" y2="${f(y+0.02)}" stroke="${INK}" stroke-width="0.04" opacity="0.6"/>`;
  return s;
}
// Dappled leaf shadows (soft grey-green blobs) on walls/garage/glass.
export function dapple(x,y,w,h,seed=4){
  let s='';
  for(let i=0;i<Math.max(4,w*h*0.55);i++){
    const cx=x+rnd(seed+i,w)*w, cy=y+rnd(seed+i+40,h)*h, r=0.14+rnd(seed+i+80,6)*0.34;
    s+=`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(r*1.4)}" ry="${f(r*0.8)}" fill="#7d8a76" opacity="0.16" transform="rotate(${f(rnd(i,seed)*60-30)} ${f(cx)} ${f(cy)})"/>`;
  }
  return s;
}
export const frame = (x,y,w,h,c,t=0.14)=>ink(x,y,w,h,Math.max(0.045,t*0.45));
