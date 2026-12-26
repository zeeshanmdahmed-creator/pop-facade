import {recess,woodSlats,f,shade,ink,hatch} from '../depth/engine.js';
export const meta={id:'pivot-entry-portal',name:'Pivot Entry Portal',cat:'Windows & Doors',w:6,h:9.5,depth:24,c1:'#a9744f',c2:'#4a4a4e'};
export function draw(p){const r=recess({...p,c1:p.c2},shade(p.c1,-0.55));
 let s=r.svg;
 s+=woodSlats(r.ix,r.iy,r.iw*0.72,r.ih,p.c1,p.id,0.5);
 s+=`<rect x="${f(r.ix+r.iw*0.72)}" y="${f(r.iy)}" width="${f(r.iw*0.28)}" height="${f(r.ih)}" fill="#7fa8ba" opacity="0.85"/>
     <line x1="${f(r.ix+r.iw*0.18)}" y1="${f(r.iy)}" x2="${f(r.ix+r.iw*0.18)}" y2="${f(r.iy+r.ih)}" stroke="${shade(p.c1,-0.5)}" stroke-width="0.07"/>
     <rect x="${f(r.ix+r.iw*0.6)}" y="${f(r.iy+r.ih*0.32)}" width="0.09" height="${f(r.ih*0.36)}" rx="0.04" fill="#1d2229"/>
     <rect x="${f(r.ix+r.iw*0.6+0.13)}" y="${f(r.iy+r.ih*0.32)}" width="0.05" height="${f(r.ih*0.36)}" fill="#000" opacity="0.25"/>`;
 for(let i=0;i<3;i++)s+=`<circle cx="${f(r.ix+r.iw*(0.2+i*0.3))}" cy="${f(r.iy+0.14)}" r="0.1" fill="#ffe2ae"/>
   <polygon points="${f(r.ix+r.iw*(0.2+i*0.3)-0.35)},${f(r.iy+r.ih*0.55)} ${f(r.ix+r.iw*(0.2+i*0.3)+0.35)},${f(r.iy+r.ih*0.55)} ${f(r.ix+r.iw*(0.2+i*0.3))},${f(r.iy+0.2)}" fill="#ffca7a" opacity="0.13"/>`;
 s+=`<polygon points="${f(p.x-0.4)},${p.y+p.h+0.35} ${f(p.x+p.w+0.4)},${p.y+p.h+0.35} ${f(p.x+p.w)},${p.y+p.h} ${p.x},${p.y+p.h}" fill="#d9cdb4"/>
     <rect x="${f(p.x-0.4)}" y="${f(p.y+p.h+0.35)}" width="${f(p.w+0.8)}" height="0.22" fill="#8f7f63"/>`;
 s+=hatch(r.ix+r.iw*0.72,r.iy,r.iw*0.28,r.ih,p.id+'pv',0.3,0.16)+ink(p.x,p.y,p.w,p.h,0.06);return s;}
