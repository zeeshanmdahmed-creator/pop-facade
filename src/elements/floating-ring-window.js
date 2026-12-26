import {f,shade,ink} from '../depth/engine.js';
export const meta={id:'floating-ring-window',name:'Floating Ring Window',cat:'Signature Elements',w:6,h:6,depth:20,c1:'#3a3a3e',c2:'#c3d5da',dyn:[{key:'ringScale',label:'Ring size',min:0.55,max:1,step:0.01,def:0.88}],states:['Single ring','Double ring']};
export function draw(p){const cx=p.x+p.w/2,cy=p.y+p.h/2,r=Math.min(p.w,p.h)*.5*(p.dyn?.ringScale??.88);
 let s=`<circle cx="${f(cx+.32)}" cy="${f(cy+.38)}" r="${f(r)}" fill="none" stroke="#3c3a36" stroke-width=".3" opacity=".28"/>`;
 s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${p.c2}"/>`;
 s+=`<polygon points="${f(cx-r*.65)},${f(cy+r*.72)} ${f(cx-r*.05)},${f(cy-r*.82)} ${f(cx+r*.28)},${f(cy-r*.82)} ${f(cx-r*.32)},${f(cy+r*.72)}" fill="#fff" opacity=".32"/>`;
 s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r*.68)}" fill="none" stroke="${shade(p.c1,.25)}" stroke-width=".07" opacity=".8"/>`;
 s+=`<line x1="${f(cx-r)}" y1="${f(cy)}" x2="${f(cx+r)}" y2="${f(cy)}" stroke="${p.c1}" stroke-width=".1"/>`;
 s+=`<line x1="${f(cx)}" y1="${f(cy-r)}" x2="${f(cx)}" y2="${f(cy+r)}" stroke="${p.c1}" stroke-width=".1"/>`;
 s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="none" stroke="${p.c1}" stroke-width=".3"/>`;
 s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r+.2)}" fill="none" stroke="#23211e" stroke-width=".05"/>`;
 s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r=".17" fill="${shade(p.c1,-.2)}"/>`;
 for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;s+=`<circle cx="${f(cx+Math.cos(a)*r)}" cy="${f(cy+Math.sin(a)*r)}" r=".09" fill="#ffe2ae"/>`;}
 if(p.state==='Double ring')s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r*1.18)}" fill="none" stroke="${p.c1}" stroke-width=".12" opacity=".75"/>`;return s;}
