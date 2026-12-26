import {f,shade,woodGrain,ink} from '../depth/engine.js';
export const meta={id:'pergola-raft',name:'Pergola Raft',cat:'Roof & Planters',w:11,h:1.6,depth:72,c1:'#a9744f',c2:'#4a4a4e'};
export function draw(p){let s='';
 // striped cast shadow below
 for(let fx=p.x+0.2;fx<p.x+p.w;fx+=1.0)
  s+=`<polygon points="${f(fx)},${f(p.y+1.0)} ${f(fx+0.45)},${f(p.y+1.0)} ${f(fx+0.95)},${f(p.y+3.4)} ${f(fx+0.5)},${f(p.y+3.4)}" fill="#2a1c0c" opacity="0.16"/>`;
 for(let fx=p.x;fx<p.x+p.w-0.2;fx+=1.0){
  s+=`<polygon points="${f(fx)},${p.y} ${f(fx+0.55)},${f(p.y-0.5)} ${f(fx+1.0)},${f(p.y-0.5)} ${f(fx+0.45)},${p.y}" fill="${shade(p.c1,0.3)}"/>
      <rect x="${f(fx)}" y="${p.y}" width="0.45" height="0.85" fill="${p.c1}"/>
      <rect x="${f(fx)}" y="${f(p.y+0.6)}" width="0.45" height="0.25" fill="${shade(p.c1,-0.45)}"/>
      <rect x="${f(fx)}" y="${p.y}" width="0.14" height="0.85" fill="${shade(p.c1,0.25)}"/>`;}
 s+=`<rect x="${f(p.x-0.15)}" y="${f(p.y+0.85)}" width="${f(p.w+0.3)}" height="0.22" fill="${p.c2}"/>
     <line x1="${f(p.x-0.15)}" y1="${f(p.y+0.85)}" x2="${f(p.x+p.w+0.15)}" y2="${f(p.y+0.85)}" stroke="#fff" stroke-opacity="0.4" stroke-width="0.04"/>`;
 // rounded wood soffit raft (reference canopy)
 s+=`<rect x="${f(p.x-0.25)}" y="${f(p.y-0.55)}" width="${f(p.w+0.5)}" height="${f(Math.max(0.9,p.h))}" rx="0.4" fill="#a9744f"/>`;
 s+=woodGrain(p.x-0.1,p.y-0.45,p.w+0.2,Math.max(0.75,p.h-0.15),p.c1,p.id+'raft',Math.max(2,Math.round(p.w/4)));
 s+=ink(p.x-0.25,p.y-0.55,p.w+0.5,Math.max(0.9,p.h),0.065,0.4);
 return s;}
