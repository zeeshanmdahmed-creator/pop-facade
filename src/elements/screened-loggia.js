import {recess,glass,f,shade,slab} from '../depth/engine.js';
export const meta={id:'screened-loggia',name:'Screened Loggia',cat:'Balcony & Railing',w:10,h:8,depth:42,c1:'#a85f36',c2:'#f0e7d6'};
export function draw(p){const r=recess({...p,c1:p.c2},shade(p.c1,-0.6));
 let s=r.svg+glass(p,r.ix,r.iy,r.iw,r.ih);
 // perforated screen, true holes via even-odd path
 const sx=r.ix, sw=r.iw*0.55, sy=r.iy, sh=r.ih;
 let d=`M${f(sx)},${f(sy)} h${f(sw)} v${f(sh)} h${f(-sw)} Z `;
 const cols=Math.floor(sw/0.55), rows=Math.floor(sh/0.55);
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const cx=sx+0.32+i*0.55, cy=sy+0.32+j*0.55, rad=0.16;
   d+=`M${f(cx-rad)},${f(cy)} a${rad},${rad} 0 1,0 ${f(rad*2)},0 a${rad},${rad} 0 1,0 ${f(-rad*2)},0 `;}
 s+=`<path d="${d}" fill-rule="evenodd" fill="${p.c1}"/>
     <rect x="${f(sx)}" y="${f(sy)}" width="${f(sw)}" height="${f(sh)}" fill="none" stroke="${shade(p.c1,-0.35)}" stroke-width="0.09"/>
     <rect x="${f(sx+sw)}" y="${f(sy)}" width="0.14" height="${f(sh)}" fill="${shade(p.c1,-0.3)}"/>`;
 // open half glass railing
 const ry=p.y+p.h-3.2;
 s+=`<rect x="${f(r.ix+r.iw*0.58)}" y="${f(ry)}" width="${f(r.iw*0.4)}" height="2.9" fill="#bfe0ea" opacity="0.28"/>
     <line x1="${f(r.ix+r.iw*0.58)}" y1="${f(ry)}" x2="${f(r.ix+r.iw*0.98)}" y2="${f(ry)}" stroke="#e8f6fa" stroke-width="0.08"/>`;
 s+=slab({...p,y:p.y+p.h-0.5,c1:p.c2},0.5,shade(p.c2,-0.3));
 return s;}
