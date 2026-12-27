import {recess,glass,slab,f,shade,foliage,inkPath,wash,hatch,patternFill} from '../depth/engine.js';
export const meta={id:'tray-balcony',name:'Tray Balcony',cat:'Balconies',w:9,h:7.5,depth:48,c1:'#f6f1e6',c2:'#a9744f'};
export function draw(p){const r=recess(p,shade(p.c2,-0.5));
 let s=r.svg+glass(p,r.ix,r.iy,r.iw,r.ih*0.82);
 // floor plane sliver
 s+=`<polygon points="${p.x},${p.y+p.h} ${p.x+p.w},${p.y+p.h} ${f(r.ix+r.iw)},${f(r.iy+r.ih)} ${f(r.ix)},${f(r.iy+r.ih)}" fill="#cbb99b"/>`;
 for(let i=1;i<6;i++)s+=`<line x1="${f(p.x+p.w*i/6)}" y1="${p.y+p.h}" x2="${f(r.ix+r.iw*i/6)}" y2="${f(r.iy+r.ih)}" stroke="#a68f6d" stroke-width="0.03"/>`;
 // glass railing see-through
 const railH=Math.min(3.1,p.h*.42), ry=p.y+p.h-railH-.3;
 s+=`<rect x="${f(p.x+0.25)}" y="${f(ry)}" width="${f(p.w-0.5)}" height="${f(railH)}" fill="#c9d9dc" opacity="0.28"/>
     <line x1="${f(p.x+0.25)}" y1="${f(ry)}" x2="${f(p.x+p.w-0.25)}" y2="${f(ry)}" stroke="#e8f6fa" stroke-width="0.09"/>`;
 for(let i=0;i<=4;i++)s+=`<rect x="${f(p.x+0.25+(p.w-0.5)*i/4-0.035)}" y="${f(ry)}" width="0.07" height="${f(railH)}" fill="#3c3c40"/>`;
 s+=slab({...p,y:p.y+p.h-0.55},0.55,p.c2);
 if(p.state==='Planted')s+=foliage(p.x+0.4,ry-0.25,2.2,0.9,'#6f9163',3)+foliage(p.x+p.w-2.6,ry-0.25,2.2,0.9,'#4c8a42',7);
 // downlights in soffit
 for(let i=0;i<4;i++)s+=`<circle cx="${f(r.ix+r.iw*(0.15+i*0.23))}" cy="${f(r.iy+0.12)}" r="0.09" fill="#ffe2ae"/>`;
 // curved balcony front (reference language): cream wash band, rounded corner, hatch under
 s+=inkPath(`M${f(p.x)},${f(p.y+p.h-Math.min(2.2,p.h*0.42))} L${f(p.x+p.w-1.15)},${f(p.y+p.h-Math.min(2.2,p.h*0.42))} Q${f(p.x+p.w)},${f(p.y+p.h-Math.min(2.2,p.h*0.42))} ${f(p.x+p.w)},${f(p.y+p.h-1.2)} L${f(p.x+p.w)},${f(p.y+p.h)} L${f(p.x)},${f(p.y+p.h)} Z`,0.06,'#f1ead9');
 s+=wash(p.x,p.y+p.h-Math.min(2.2,p.h*0.42),p.w,Math.min(2.2,p.h*0.42),'#e6dcc4',p.id+'curve',0.85); s+=patternFill('concrete',p.x,p.y+p.h-Math.min(2.2,p.h*0.42),p.w,Math.min(2.2,p.h*0.42),'#e6dcc4',p.id+'cb',0.30);
 s+=hatch(p.x+p.w*0.62,p.y+p.h-Math.min(2.2,p.h*0.42),p.w*0.38,Math.min(2.2,p.h*0.42),p.id+'ch',0.28,0.17);
 if(p.state==='Planted')s+=foliage(p.x+0.25,p.y+p.h-Math.min(2.2,p.h*0.42)-0.45,p.w-0.5,0.45,'#6f9163',17,0.5);
 return s;}
