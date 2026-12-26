// PopFacade depth engine — one sun, value steps, true-depth stack.
// Units: feet on sheet. Depth param is inches; returns drawn at 0.55 foreshorten.
export const SUN = { azimuth: -0.55, elevation: 0.85, label: "2:30 PM" }; // sun upper-left
export const f = (n) => Math.round(n * 1000) / 1000;
export function shade(hex, amt) { // amt -1..1
  let h = hex.replace('#',''); if (h.length===3) h=[...h].map(c=>c+c).join('');
  let [r,g,b] = [0,2,4].map(i=>parseInt(h.substr(i,2),16));
  const t = amt<0?0:255, p=Math.abs(amt);
  r=Math.round(r+(t-r)*p); g=Math.round(g+(t-g)*p); b=Math.round(b+(t-b)*p);
  return `rgb(${r},${g},${b})`;
}
export const ret = (depthIn) => Math.max(0.04, (depthIn/12)*0.55); // return width ft
export const shadowOp = (depthIn) => Math.min(0.42, 0.14 + depthIn/160);
// Recessed opening: back plane, returns, soffit, sill, contact shadow.
// Returns inner rect {ix,iy,iw,ih} for caller to fill (glass/door/etc).
export function recess(p, backFill) {
  const {x,y,w,h,depth,c1,id} = p, r = Math.min(ret(depth), w*0.22, h*0.22);
  const ix=x+r, iy=y+r*0.9, iw=w-2*r, ih=h-r*1.55;
  const blur = 0.06 + depth/220;
  return { ix,iy,iw,ih, svg: `
  <defs><linearGradient id="${id}-cs" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#000" stop-opacity="${shadowOp(depth)}"/>
    <stop offset="0.35" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
  <rect x="${f(ix)}" y="${f(iy)}" width="${f(iw)}" height="${f(ih)}" fill="${backFill}"/>
  <polygon points="${x},${y} ${f(ix)},${f(iy)} ${f(ix)},${f(iy+ih)} ${x},${y+h}" fill="${shade(c1,-0.18)}"/>
  <polygon points="${x+w},${y} ${f(ix+iw)},${f(iy)} ${f(ix+iw)},${f(iy+ih)} ${x+w},${y+h}" fill="${shade(c1,-0.38)}"/>
  <polygon points="${x},${y} ${x+w},${y} ${f(ix+iw)},${f(iy)} ${f(ix)},${f(iy)}" fill="${shade(c1,-0.52)}"/>
  <polygon points="${x},${y+h} ${x+w},${y+h} ${f(ix+iw)},${f(iy+ih)} ${f(ix)},${f(iy+ih)}" fill="${shade(c1,0.28)}"/>
  <rect x="${f(ix)}" y="${f(iy)}" width="${f(iw)}" height="${f(ih)}" fill="url(#${id}-cs)"/>
  <rect x="${f(ix)}" y="${f(iy)}" width="${f(iw*0.16)}" height="${f(ih)}" fill="#000" opacity="${shadowOp(depth)*0.55}"/>
  `};
}
// Proud slab / brow: top face, front band, soffit, cast shadow below.
export function slab(p, thickFt, soffitFill) {
  const {x,y,w,depth,c1,id}=p, r=ret(depth);
  return `<defs><linearGradient id="${id}-sh" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#1a1208" stop-opacity="${shadowOp(depth)+0.12}"/>
    <stop offset="1" stop-color="#1a1208" stop-opacity="0"/></linearGradient></defs>
  <rect x="${f(x+0.12)}" y="${f(y+thickFt)}" width="${f(w-0.1)}" height="${f(0.5+depth/28)}" fill="url(#${id}-sh)"/>
  <polygon points="${x},${y} ${f(x+r*0.7)},${f(y-r*0.45)} ${f(x+w+r*0.7)},${f(y-r*0.45)} ${x+w},${y}" fill="${shade(c1,0.32)}"/>
  <rect x="${x}" y="${y}" width="${w}" height="${f(thickFt*0.55)}" fill="${c1}"/>
  <rect x="${x}" y="${f(y+thickFt*0.55)}" width="${w}" height="${f(thickFt*0.45)}" fill="${soffitFill}"/>
  <line x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="#fff" stroke-opacity="0.55" stroke-width="0.035"/>`;
}
export function glass(p, ix,iy,iw,ih, tint="#9fc6d8") {
  const {id}=p;
  return `<defs><linearGradient id="${id}-gl" x1="0" y1="0" x2="0.7" y2="1">
    <stop offset="0" stop-color="${shade(tint,0.45)}"/><stop offset="0.45" stop-color="${tint}"/>
    <stop offset="1" stop-color="${shade(tint,-0.42)}"/></linearGradient></defs>
  <rect x="${f(ix)}" y="${f(iy)}" width="${f(iw)}" height="${f(ih)}" fill="url(#${id}-gl)"/>
  <polygon points="${f(ix+iw*0.12)},${f(iy+ih)} ${f(ix+iw*0.48)},${f(iy)} ${f(ix+iw*0.68)},${f(iy)} ${f(ix+iw*0.32)},${f(iy+ih)}" fill="#fff" opacity="0.20"/>
  <polygon points="${f(ix+iw*0.72)},${f(iy+ih)} ${f(ix+iw*0.92)},${f(iy)} ${f(ix+iw)},${f(iy)} ${f(ix+iw*0.84)},${f(iy+ih)}" fill="#fff" opacity="0.13"/>
  <rect x="${f(ix)}" y="${f(iy+ih*0.72)}" width="${f(iw)}" height="${f(ih*0.28)}" fill="#2c2118" opacity="0.18"/>`;
}
export function woodSlats(x,y,w,h,c,id,pitch=0.32){
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${shade(c,-0.45)}"/>`;
  for(let sx=x; sx<x+w-0.05; sx+=pitch){
    const sw=Math.min(pitch*0.62, x+w-sx);
    s+=`<rect x="${f(sx)}" y="${y}" width="${f(sw)}" height="${h}" fill="${c}"/>
        <rect x="${f(sx)}" y="${y}" width="${f(sw*0.35)}" height="${h}" fill="${shade(c,0.22)}"/>
        <rect x="${f(sx+sw*0.8)}" y="${y}" width="${f(sw*0.2)}" height="${h}" fill="${shade(c,-0.3)}"/>`;
  } return s;
}
export function foliage(x,y,w,len,c="#3e7d3a",seed=1){
  let s='', rnd=(i)=>{const v=Math.sin(seed*127.1+i*311.7)*43758.5453;return v-Math.floor(v);};
  const cols=[shade(c,-0.35),c,shade(c,0.3)];
  for(let layer=0;layer<3;layer++){
    for(let i=0;i<Math.max(6,w*5);i++){
      const cx=x+rnd(i+layer*40)*w, cy=y+rnd(i*3+layer)*len*(0.35+layer*0.3), r=0.10+rnd(i*7+layer)*0.17;
      s+=`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(r)}" ry="${f(r*1.35)}" fill="${cols[layer]}" opacity="0.92" transform="rotate(${f(rnd(i)*50-25)} ${f(cx)} ${f(cy)})"/>`;
    }
  } return s;
}
export const frame = (x,y,w,h,c,t=0.14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="${t}"/>`;
