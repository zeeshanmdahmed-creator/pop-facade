import {recess,glass,slab,f,shade,foliage} from '../depth/engine.js';
export const meta={id:'tray-balcony',name:'Tray Balcony',cat:'Balcony & Railing',w:9,h:7.5,depth:48,c1:'#f4eee1',c2:'#8a5a33'};
export function draw(p){const r=recess(p,shade(p.c2,-0.5));
 let s=r.svg+glass(p,r.ix,r.iy,r.iw,r.ih*0.82);
 // floor plane sliver
 s+=`<polygon points="${p.x},${p.y+p.h} ${p.x+p.w},${p.y+p.h} ${f(r.ix+r.iw)},${f(r.iy+r.ih)} ${f(r.ix)},${f(r.iy+r.ih)}" fill="#cbb99b"/>`;
 for(let i=1;i<6;i++)s+=`<line x1="${f(p.x+p.w*i/6)}" y1="${p.y+p.h}" x2="${f(r.ix+r.iw*i/6)}" y2="${f(r.iy+r.ih)}" stroke="#a68f6d" stroke-width="0.03"/>`;
 // glass railing see-through
 const ry=p.y+p.h-3.4;
 s+=`<rect x="${f(p.x+0.25)}" y="${f(ry)}" width="${f(p.w-0.5)}" height="3.1" fill="#bfe0ea" opacity="0.28"/>
     <line x1="${f(p.x+0.25)}" y1="${f(ry)}" x2="${f(p.x+p.w-0.25)}" y2="${f(ry)}" stroke="#e8f6fa" stroke-width="0.09"/>`;
 for(let i=0;i<=4;i++)s+=`<rect x="${f(p.x+0.25+(p.w-0.5)*i/4-0.035)}" y="${f(ry)}" width="0.07" height="3.1" fill="#39424c"/>`;
 s+=slab({...p,y:p.y+p.h-0.55},0.55,p.c2);
 s+=foliage(p.x+0.4,ry-0.25,2.2,0.9,'#3e7d3a',3)+foliage(p.x+p.w-2.6,ry-0.25,2.2,0.9,'#4c8a42',7);
 // downlights in soffit
 for(let i=0;i<4;i++)s+=`<circle cx="${f(r.ix+r.iw*(0.15+i*0.23))}" cy="${f(r.iy+0.12)}" r="0.09" fill="#ffe2ae"/>`;
 return s;}
