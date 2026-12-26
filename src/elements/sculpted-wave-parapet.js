import {f,shade,ink,hatch} from '../depth/engine.js';
export const meta={id:'sculpted-wave-parapet',name:'Sculpted Wave Parapet',cat:'Signature Elements',w:14,h:3.2,depth:10,c1:'#f2ecdd',c2:'#e8c48a',dyn:[{key:'amp',label:'Wave amplitude',min:0.1,max:1.8,step:0.05,def:1.15}],states:['Lit','Unlit']};
export function draw(p){const base=p.y+p.h,amp=Math.min(p.dyn?.amp??1.15,p.h*.55),mid=p.y+amp+.25;
 let top=`M${p.x},${f(mid)}`;for(let i=1;i<=36;i++){top+=` L${f(p.x+p.w*i/36)},${f(mid-Math.sin(i/36*Math.PI*2.6)*amp)}`;}
 let s=`<path d="${top} L${p.x+p.w},${base} L${p.x},${base} Z" fill="${p.c1}"/>`;
 s+=`<path d="${top}" fill="none" stroke="#23211e" stroke-width=".13"/>`;
 let slot=`M${p.x},${f(mid+.62)}`;for(let i=1;i<=36;i++){slot+=` L${f(p.x+p.w*i/36)},${f(mid+.62-Math.sin(i/36*Math.PI*2.6)*amp)}`;}
 s+=`<path d="${slot}" fill="none" stroke="#241a10" stroke-width=".3"/>`;
 if(p.state!=='Unlit')s+=`<path d="${slot}" fill="none" stroke="${p.c2}" stroke-width=".1"/>`;
 let rib=`M${p.x},${f(base-.45)}`;for(let i=1;i<=36;i++){rib+=` L${f(p.x+p.w*i/36)},${f(base-.45-Math.sin(i/36*Math.PI*2.6+.4)*amp*.45)}`;}
 s+=`<path d="${rib}" fill="none" stroke="${shade(p.c1,-.4)}" stroke-width=".055"/>`;
 for(let i=0;i<=10;i++){const x=p.x+p.w*i/10,y=mid-Math.sin(i/10*Math.PI*2.6)*amp;
  s+=`<line x1="${f(x)}" y1="${f(y+.12)}" x2="${f(x)}" y2="${base}" stroke="${shade(p.c1,-.32)}" stroke-width=".04" opacity=".7"/>`;}
 s+=hatch(p.x+p.w*.6,mid,p.w*.4,p.h-amp-.2,p.id+'sw',.24,.16);
 return s+ink(p.x,base-.03,p.w,.05,.06);}
