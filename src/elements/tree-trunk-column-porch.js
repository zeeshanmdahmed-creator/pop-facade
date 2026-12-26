import {f,shade,ink,foliage,woodGrain} from '../depth/engine.js';
export const meta={id:'tree-trunk-column-porch',name:'Tree-Trunk Column Porch',cat:'Signature Elements',w:11,h:8,depth:48,c1:'#7a5a3d',c2:'#6f9163',dyn:[{key:'trunks',label:'Trunk count',min:2,max:5,step:1,def:3}],states:['Canopy','No canopy']};
export function draw(p){let s=woodGrain(p.x-.2,p.y,p.w+.4,.85,'#9a6a42',p.id+'tc',4);
 s+=`<rect x="${f(p.x-.2)}" y="${f(p.y+.85)}" width="${f(p.w+.4)}" height=".22" fill="#3a3a3e"/>`;
 const tn=Math.round(p.dyn?.trunks??3),trunks=Array.from({length:tn},(_,i)=>tn===1?.5:.14+.72*i/(tn-1));
 for(const t of trunks){const bx=p.x+p.w*t,topY=p.y+1.05,baseY=p.y+p.h-.55;
  s+=`<path d="M${f(bx-.34)},${f(baseY)} Q${f(bx-.16)},${f((topY+baseY)/2)} ${f(bx-.13)},${f(topY+1.15)} Q${f(bx-.75)},${f(topY+.45)} ${f(bx-1.15)},${f(topY)} L${f(bx-.72)},${f(topY)} Q${f(bx-.3)},${f(topY+.5)} ${f(bx)},${f(topY+.85)} Q${f(bx+.32)},${f(topY+.45)} ${f(bx+.78)},${f(topY)} L${f(bx+1.18)},${f(topY)} Q${f(bx+.72)},${f(topY+.5)} ${f(bx+.14)},${f(topY+1.15)} Q${f(bx+.17)},${f((topY+baseY)/2)} ${f(bx+.36)},${f(baseY)} Z" fill="${p.c1}"/>`;
  s+=`<path d="M${f(bx-.08)},${f(baseY)} Q${f(bx+.02)},${f((topY+baseY)/2)} ${f(bx-.02)},${f(topY+1.2)}" stroke="${shade(p.c1,-.45)}" stroke-width=".06" fill="none"/>`;
  s+=`<ellipse cx="${f(bx)}" cy="${f(baseY+.08)}" rx=".62" ry=".16" fill="${shade(p.c1,-.35)}"/>`;}
 s+=p.state==='No canopy'?'':foliage(p.x+.2,p.y-.75,p.w-.4,1.05,p.c2,41,.7);
 s+=`<polygon points="${f(p.x+.6)},${p.y+p.h} ${f(p.x+p.w-.6)},${p.y+p.h} ${f(p.x+p.w-1.15)},${f(p.y+p.h-.55)} ${f(p.x+1.15)},${f(p.y+p.h-.55)}" fill="#d9cdb4"/>`;
 return s+ink(p.x-.2,p.y,p.w+.4,.9,.06);}
