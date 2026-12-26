import {f,shade,ink,ret} from '../depth/engine.js';
export const meta={id:'glass-waterfall-corner',name:'Glass Waterfall Corner',cat:'Signature Elements',w:7,h:11,depth:24,c1:'#7fa8ba',c2:'#3a3a3e',dyn:[{key:'flow',label:'Flow lines',min:3,max:24,step:1,def:14}],states:['Flowing','Dry']};
export function draw(p){const r=Math.min(1.35,ret(p.depth)),fw=p.w-r;
 let s=`<polygon points="${f(p.x+fw)},${p.y} ${f(p.x+p.w)},${f(p.y+r*.65)} ${f(p.x+p.w)},${f(p.y+p.h-.7)} ${f(p.x+fw)},${f(p.y+p.h-.35)}" fill="${shade(p.c1,-.3)}" opacity=".85"/>`;
 s+=`<rect x="${p.x}" y="${p.y}" width="${f(fw)}" height="${f(p.h-.35)}" fill="${p.c1}" opacity=".62"/>`;
 const flowN=p.state==='Dry'?0:Math.round(p.dyn?.flow??14);for(let i=0;i<flowN;i++){const x=p.x+.35+i*(fw-.7)/Math.max(1,flowN-1);
  let d=`M${f(x)},${f(p.y+.25)}`;for(let k=1;k<=8;k++)d+=` Q${f(x+Math.sin(k*1.4+i)*.17)},${f(p.y+(p.h-.6)*k/8)} ${f(x+Math.sin(k*1.4+i+1)*.1)},${f(p.y+(p.h-.6)*(k+.5)/8)}`;
  s+=`<path d="${d}" fill="none" stroke="#ffffff" stroke-width="${i%3?.045:.085}" opacity="${i%3?.45:.75}"/>`;}
 for(let j=1;j<5;j++)s+=`<line x1="${p.x}" y1="${f(p.y+p.h*j/5)}" x2="${f(p.x+fw)}" y2="${f(p.y+p.h*j/5)}" stroke="${p.c2}" stroke-width=".06" opacity=".75"/>`;
 s+=`<rect x="${f(p.x+fw-.09)}" y="${p.y}" width=".18" height="${f(p.h-.35)}" fill="${p.c2}"/>`;
 s+=`<ellipse cx="${f(p.x+p.w/2)}" cy="${f(p.y+p.h-.28)}" rx="${f(p.w*.52)}" ry=".34" fill="#9fc6d8" opacity=".8"/>`;
 s+=`<ellipse cx="${f(p.x+p.w/2)}" cy="${f(p.y+p.h-.28)}" rx="${f(p.w*.34)}" ry=".2" fill="none" stroke="#fff" stroke-width=".05" opacity=".8"/>`;
 s+=`<ellipse cx="${f(p.x+p.w/2)}" cy="${f(p.y+p.h-.28)}" rx="${f(p.w*.18)}" ry=".11" fill="none" stroke="#fff" stroke-width=".045" opacity=".7"/>`;
 return s+ink(p.x,p.y,fw,p.h-.35,.06);}
