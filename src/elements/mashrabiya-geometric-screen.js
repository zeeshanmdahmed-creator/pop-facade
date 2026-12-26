import {f,shade,ink,glass} from '../depth/engine.js';
export const meta={id:'mashrabiya-geometric-screen',name:'Mashrabiya Geometric Screen',cat:'Signature Elements',w:8,h:9,depth:12,c1:'#8a5a33',c2:'#c3d5da',dyn:[{key:'density',label:'Screen density',min:3,max:9,step:1,def:5}],states:['Screen','Open']};
export function draw(p){let s=glass(p,p.x,p.y,p.w,p.h,p.c2);
 const cell=p.w/Math.round(p.dyn?.density??5),cols=Math.ceil(p.w/cell),rows=Math.ceil(p.h/cell);
 let d=`M${p.x},${p.y} h${p.w} v${p.h} h${-p.w} Z `;
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const cx=p.x+(i+.5)*cell,cy=p.y+(j+.5)*cell,r=cell*.34;
  // 8-point star hole (two rotated squares)
  for(const rot of [0,Math.PI/4]){d+='M';for(let k=0;k<4;k++){const a=rot+k*Math.PI/2;d+=`${f(cx+Math.cos(a)*r)},${f(cy+Math.sin(a)*r)} `;}d+='Z ';}
  const rr=cell*.13;d+=`M${f(cx-rr)},${f(cy)} a${rr},${rr} 0 1,0 ${f(rr*2)},0 a${rr},${rr} 0 1,0 ${f(-rr*2)},0 `;}
 if(p.state!=='Open')s+=`<path d="${d}" fill-rule="evenodd" fill="${p.c1}"/>`;
 for(let i=0;i<=cols;i++)s+=`<line x1="${f(p.x+i*cell)}" y1="${p.y}" x2="${f(p.x+i*cell)}" y2="${p.y+p.h}" stroke="${shade(p.c1,-.45)}" stroke-width=".045"/>`;
 for(let j=0;j<=rows;j++)s+=`<line x1="${p.x}" y1="${f(p.y+j*cell)}" x2="${p.x+p.w}" y2="${f(p.y+j*cell)}" stroke="${shade(p.c1,-.45)}" stroke-width=".045"/>`;
 return s+ink(p.x,p.y,p.w,p.h,.075);}
