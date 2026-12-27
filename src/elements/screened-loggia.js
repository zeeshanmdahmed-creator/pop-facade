import {recess,glass,f,shade,slab,ink,hatch} from '../depth/engine.js';
export const meta={id:'screened-loggia',name:'Screened Loggia',cat:'Balconies',w:10,h:8,depth:42,c1:'#a97a56',c2:'#f6f0e2'};
export function draw(p){const r=recess({...p,c1:p.c2},shade(p.c1,-0.6));
 let s=r.svg+glass(p,r.ix,r.iy,r.iw,r.ih);
 // perforated screen, true holes via even-odd path
 const sx=r.ix, sw=r.iw*0.94, sy=r.iy, sh=r.ih;
 let d=`M${f(sx)},${f(sy)} h${f(sw)} v${f(sh)} h${f(-sw)} Z `;
 const cols=Math.floor(sw/0.42), rows=Math.floor(sh/0.42);
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const cx=sx+0.24+i*0.42, cy=sy+0.24+j*0.42, rad=0.11;
   d+=`M${f(cx-rad)},${f(cy)} a${rad},${rad} 0 1,0 ${f(rad*2)},0 a${rad},${rad} 0 1,0 ${f(-rad*2)},0 `;}
 s+=`<path d="${d}" fill-rule="evenodd" fill="${p.c1}"/>
     <rect x="${f(sx)}" y="${f(sy)}" width="${f(sw)}" height="${f(sh)}" fill="none" stroke="${shade(p.c1,-0.35)}" stroke-width="0.09"/>
     <rect x="${f(sx+sw)}" y="${f(sy)}" width="0.14" height="${f(sh)}" fill="${shade(p.c1,-0.3)}"/>`;
 for(let i=1;i<3;i++)s+=`<line x1="${f(sx+sw*i/3)}" y1="${f(sy)}" x2="${f(sx+sw*i/3)}" y2="${f(sy+sh)}" stroke="#23211e" stroke-width="0.06"/>`;
 for(let j=1;j<4;j++)s+=`<line x1="${f(sx)}" y1="${f(sy+sh*j/4)}" x2="${f(sx+sw)}" y2="${f(sy+sh*j/4)}" stroke="#23211e" stroke-width="0.06"/>`;
 // open half glass railing
 const railH=Math.min(2.9,p.h*.40), ry=p.y+p.h-railH-.3;
 s+=`<rect x="${f(r.ix+r.iw*0.58)}" y="${f(ry)}" width="${f(r.iw*0.4)}" height="${f(railH)}" fill="#c9d9dc" opacity="0.28"/>
     <line x1="${f(r.ix+r.iw*0.58)}" y1="${f(ry)}" x2="${f(r.ix+r.iw*0.98)}" y2="${f(ry)}" stroke="#e8f6fa" stroke-width="0.08"/>`;
 s+=slab({...p,y:p.y+p.h-0.5,c1:p.c2},0.5,shade(p.c2,-0.3));
 s+=hatch(r.ix+r.iw*0.55,r.iy,r.iw*0.45,r.ih*0.5,p.id+'lh',0.22,0.18)+ink(p.x,p.y,p.w,p.h,0.06);return s;}
