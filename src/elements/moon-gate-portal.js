import {f,shade,ink,hatch,glass,foliage} from '../depth/engine.js';
export const meta={id:'moon-gate-portal',name:'Moon Gate Portal',cat:'Signature Elements',w:8,h:9,depth:30,c1:'#b06a3e',c2:'#f2ecdd',dyn:[{key:'ring',label:'Ring thickness',min:0.12,max:0.7,step:0.02,def:0.34}],states:['Open','Closed']};
export function draw(p){const cx=p.x+p.w/2,cy=p.y+p.h*.46,r=Math.min(p.w,p.h)*.42;
 let s=`<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="${p.c2}"/>`;
 s+=hatch(p.x,p.y,p.w*.3,p.h,p.id+'mg',.18,.17);
 s+=`<circle cx="${f(cx+.28)}" cy="${f(cy+.3)}" r="${f(r)}" fill="#3c3a36" opacity=".3"/>`;
 s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#cfe0e2"/>`;
 s+=glass(p,cx-r*.72,cy-r*.25,r*1.44,r*1.05,'#c3d5da');
 s+=`<path d="M${f(cx-r)},${f(cy+r*.55)} Q${f(cx)},${f(cy+r*.18)} ${f(cx+r)},${f(cy+r*.55)} L${f(cx+r)},${f(cy+r)} L${f(cx-r)},${f(cy+r)} Z" fill="#d9cdb4"/>`;
 s+=foliage(cx-r*.95,cy-r*1.02,r*1.15,.85,'#6f9163',43,.6)+foliage(cx+r*.25,cy-r*.35,r*.8,.75,'#6f9163',47,.5);
 s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="none" stroke="${p.c1}" stroke-width="${p.dyn?.ring??.34}"/>`;
 if(p.state==='Closed')s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r-.24)}" fill="${shade(p.c1,-.12)}" opacity=".92"/><line x1="${f(cx)}" y1="${f(cy-r+.24)}" x2="${f(cx)}" y2="${f(cy+r-.24)}" stroke="#23211e" stroke-width=".07"/><circle cx="${f(cx+.28)}" cy="${f(cy)}" r=".12" fill="#ffe2ae"/>`;
 s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r+.22)}" fill="none" stroke="#23211e" stroke-width=".055"/>`;
 s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r-.22)}" fill="none" stroke="#23211e" stroke-width=".045"/>`;
 for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=`<circle cx="${f(cx+Math.cos(a)*r)}" cy="${f(cy+Math.sin(a)*r)}" r=".075" fill="${shade(p.c1,-.4)}"/>`;}
 s+=`<polygon points="${f(cx-r*.75)},${p.y+p.h} ${f(cx+r*.75)},${p.y+p.h} ${f(cx+r*.5)},${f(p.y+p.h-.5)} ${f(cx-r*.5)},${f(p.y+p.h-.5)}" fill="#cbb99b"/>`;
 return s+ink(p.x,p.y,p.w,p.h,.06);}
