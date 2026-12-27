// PopFacade v2.0 — 500 generated presets (seeded, deterministic).
// Boss-grammar composition: stacked boxes, recessed pale ground floor,
// picture-frame balcony voids, 3 colours in large zones, one vertical tie,
// designed parapet, slatted gate / roller shutter. Curated palettes only.
// Items are generated on demand when a preset is loaded (iPad-fast);
// metadata for all 500 is tiny. Composition hash per preset is unique.
import {ELEMENTS} from './elements/registry.js?v=2.2';

const STYLES=['Heritage','Modern','Minimal','Tropical','Colonial','Industrial','Art Deco','Vernacular','Coastal','Contemporary','Classic','Courtyard','Hyderabadi','Deccan','Mediterranean','Scandinavian'];
const ARCHETYPES=['Hero Box','Stacked Repeat','Rental Repeat','Alternating Frame','Corner Wrap','Arcade Bay','Screen House','Glass Villa','Frame House','Terrace Living','Gatehouse','Pilotis House'];
const COLOURWAYS=[
 {name:'Sage / Cream',base:'#f2ecdd',warm:'#a9744f',bold:'#7a8a6a',dark:'#3a3f3a'},
 {name:'Maroon / Cream',base:'#f6efe0',warm:'#8a5a33',bold:'#7a2e35',dark:'#3a2e2e'},
 {name:'Navy / White',base:'#ffffff',warm:'#a9744f',bold:'#24406e',dark:'#232a36'},
 {name:'Terracotta / Wood',base:'#f4e8d4',warm:'#8a5a33',bold:'#b56545',dark:'#4a3628'},
 {name:'Pink / Maroon',base:'#fdeef2',warm:'#9a5a4a',bold:'#c94f7c',dark:'#5a2e3e'},
 {name:'Blue / Gold',base:'#f2ecdd',warm:'#c9a86a',bold:'#2e5a8a',dark:'#26303c'},
 {name:'Charcoal / Teak',base:'#f2ecdd',warm:'#8a5a33',bold:'#3a3f46',dark:'#23211e'},
 {name:'Olive / Stone',base:'#f0e6d0',warm:'#c9b393',bold:'#6f7a4a',dark:'#3d3a2c'},
 {name:'Brick / Ivory',base:'#f6efe0',warm:'#a85f36',bold:'#7a4a2c',dark:'#3a2e24'},
 {name:'Slate / Brass',base:'#eef2f4',warm:'#c9a86a',bold:'#5a6a72',dark:'#26303c'},
];
const pools={},basePools={};
for(const e of ELEMENTS){(pools[e.cat] ||= []).push(e);
  if(!e.variant)(basePools[e.cat] ||= []).push(e);}
const mulberry32=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);
  t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};

export const GEN_PRESETS=Array.from({length:500},(_,i)=>{
  const floors=i%4+1;                                   // G+1..G+4 even spread
  const plot=20+((i*7)%31);                             // 20..50 ft
  const style=STYLES[i%STYLES.length];
  const archetype=ARCHETYPES[Math.floor(i/STYLES.length)%ARCHETYPES.length];
  const colourway=COLOURWAYS[i%COLOURWAYS.length];
  return {index:i,seed:1000+i*7919,floors,plot,style,archetype,
    colourway:colourway.name,pal:colourway,generated:true,
    name:`#${String(i+1).padStart(3,'0')} G+${floors} ${style} ${archetype} — ${plot} ft · ${colourway.name}`};
});

export function buildGeneratedPreset(meta){
  const rnd=mulberry32(meta.seed);
  const pal=meta.pal;
  // Aesthetic rule: mostly hand-built bases (cleaner), variants as accents.
  const pick=(cat,baseBias=.62)=>{const src=(rnd()<baseBias&&basePools[cat]?.length)?basePools[cat]:pools[cat];
    return src[Math.floor(rnd()*src.length)];};
  const pickId=id=>ELEMENTS.find(e=>e.id===id);
  const bw=Math.min(27,Math.max(13,meta.plot*0.86)), bx=20-bw/2;
  const top=5.4, ground=28.55, rows=meta.floors+1;
  const rowH=(ground-top)/rows;
  const items=[];
  const add=(e,x,y,w,h,c1,c2)=>items.push([e.id,Math.round(x*100)/100,Math.round(y*100)/100,
    Math.round(w*100)/100,Math.round(h*100)/100,e.depth,c1,c2]);
  const alt=meta.archetype==='Alternating Frame';
  const rental=meta.archetype==='Rental Repeat';
  // parapet / roof cap
  add(rnd()<.6?pickId('parapet-cap-light-slot'):pick('Railings & Parapet',.8),bx+.4,top,bw-.8,Math.min(1.9,rowH*.34),pal.base,pal.warm);
  // one full-height vertical tie (boss grammar), side chosen by seed
  const tieLeft=rnd()<.5, tieW=Math.min(3.4,bw*.14);
  add(pick('Structural & Projections',.85),tieLeft?bx+.3:bx+bw-tieW-.3,top+rowH*.4,tieW,rowH*rows-rowH*.9,pal.base,pal.bold);
  const innerX=bx+(tieLeft?tieW+.9:.7), innerW=bw-tieW-1.6;
  const leftW=innerW*(.52+rnd()*.14), rightW=innerW-leftW-.7;
  let floorTypes=null;
  for(let fl=0;fl<meta.floors;fl++){
    const y=top+rowH*(fl+1)+.35, h=rowH-1.15;
    const frameC=alt&&(fl%2)?pal.bold:pal.base, frameC2=alt&&(fl%2)?pal.base:pal.warm;
    if(!rental||!floorTypes){
      floorTypes={bal:pick('Balconies'),win:pick('Windows'),
        clad:pick(rnd()<.55?'Cladding & Panels':'Windows')};
    }
    add(floorTypes.bal,innerX,y,leftW,h,frameC,frameC2);
    if(fl%2===0){add(floorTypes.win,innerX+leftW+.7,y+.25,rightW,h*.9,pal.dark,'#c3d5da');}
    else{add(floorTypes.clad,innerX+leftW+.7,y+.25,rightW,h*.9,pal.base,pal.bold);}
    // slab band between floors
    add(pickId('floating-slab-brow'),bx+.2,y+h+.18,bw-.4,.62,pal.dark,pal.warm);
    // X wall washers / planter accent on some floors
    add(pickId('x-updown-wall-washer'),innerX+leftW*.30,y+h-1.05,leftW*.40,.95,'#3a3a3e','#ffe2ae');
    add(pickId('hanging-planter-spill'),innerX+.3,y+h-.55,leftW*.7,.85,pal.base,'#6f9163');
  }
  // ground floor: recessed pale, door/gate/shutter + window + planter
  const gy=top+rowH*rows-rowH+.35, gh=rowH-1.0;
  const commercial=meta.floors>=3&&rnd()<.6;
  if(commercial){
    add(pick('Gates & Compound'),innerX,gy,leftW,gh,'#9aa0a6',pal.bold);
    add(pick('Gates & Compound'),innerX+leftW+.7,gy,rightW,gh,'#9aa0a6',pal.dark);
  }else{
    add(pick('Doors'),innerX,gy,leftW*.62,gh,pal.warm,pal.dark);
    add(pick('Windows'),innerX+leftW*.70,gy+.4,leftW*.30+rightW*.4,gh*.68,pal.base,'#c3d5da');
    add(pick('Gates & Compound'),innerX+leftW+rightW*.45,gy,rightW*.55,gh,pal.warm,pal.dark);
  }
  add(pick('Extras',.8),innerX+.4,gy+gh-1.0,innerW*.42,.95,pal.base,'#6f9163');
  add(pickId('wall-lantern-pair'),innerX+innerW*.55,gy+.25,innerW*.34,1.1,'#3a3a3e','#ffe2ae');
  add(pickId('house-number-totem'),bx+bw-2.1,gy+gh-3.4,1.7,3.4,pal.dark,pal.warm);
  add(pickId('hanging-planter-spill'),bx+.6,top+rowH*.30,bw*.42,.9,pal.base,'#6f9163');
  return {name:meta.name,plot:meta.plot,floors:meta.floors,items,
    wall:pal.base,accent:pal.bold};
}
export function presetHash(meta){
  const b=buildGeneratedPreset(meta);
  const s=b.items.map(a=>a[0]+'@'+a[1]+','+a[2]).join('|')+b.plot+'/'+b.floors;
  let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;
  return (h>>>0).toString(16);
}
