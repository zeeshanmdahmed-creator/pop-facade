// PopFacade v2.4 — preset composition engine (curated + 500 generated).
// v2.2 audit (qa-v23/audit-before.json): 489/500 generated presets had
// overlapping structural pieces, 448 distorted elements (balconies squashed
// to ~13x3.4), random structural elements used as a 3.4-wide full-height
// "tie", random Extras/Gates at ground, planter/washer blobs on every
// floor, curated presets were collages (gates mid-building, elements wider
// than the plot) and scalePreset() squashed everything vertically.
//
// v2.3 fixes, per boss G+1..G+4 grammar (81 images):
//  - ONE aligned bay grid for every preset: parapet cap -> upper floors
//    (open balcony bay + solid window bay) -> recessed ground floor
//    (gate/shutter + door) -> hedge/steps foreground. Nothing floats,
//    nothing leaves the building width, slab band at every floor line.
//  - Elements are FIT to their bay (aspect distortion capped, centred on a
//    large colour-zone panel) instead of stretched to fill it.
//  - Only role-appropriate hand-built elements: balconies in the open bay,
//    windows on the solid bay, narrow screens/columns as the ONE vertical
//    tie, gates/shutters only at ground. No parametric variants in presets
//    (cleaner artwork; variants stay in the library).
//  - Max 3 colour zones (base / warm / bold) + glass + green + glow.
//  - Accents sparingly: X washer on the tie, planter on the TOP balcony
//    only, lantern + totem at the entrance only.
//  - Items are placed in FINAL sheet coordinates (no vertical squash).
// Names/IDs of the 500 generated presets are unchanged; compositions (and
// therefore hashes) changed honestly in v2.3.
import {ELEMENTS} from './elements/registry.js?v=2.4';

export const GROUND_Y=28.7;
// Must match building() in app.js.
export function buildingGeom(plot,floors){
  const total=(floors+1)*10.5+2.5+1.5;
  const hUnits=Math.min(23,total*0.80), top=GROUND_Y-hUnits;
  // v2.3: cap width so tall buildings are not stretched ~2x wider than
  // their true proportion (that stretch squashed every G+3/G+4 balcony).
  const bw=Math.max(13,Math.min(27,plot*0.86,plot*hUnits/total*1.45));
  return {bw,bx:20-bw/2,total,top,ground:GROUND_Y,hUnits};
}
const byIdMap=Object.fromEntries(ELEMENTS.map(e=>[e.id,e]));
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const r2=v=>Math.round(v*100)/100;

export const PRESET_PALETTES={
 sage:{name:'Sage / Cream',base:'#f2ecdd',base2:'#e3e7d6',warm:'#a9744f',bold:'#7a8a6a',dark:'#3a3f3a'},
 maroon:{name:'Maroon / Cream',base:'#f6efe0',base2:'#ead9c2',warm:'#8a5a33',bold:'#7a2e35',dark:'#3a2e2e'},
 navy:{name:'Navy / White',base:'#ffffff',base2:'#dbe4ee',warm:'#a9744f',bold:'#24406e',dark:'#232a36'},
 terracotta:{name:'Terracotta / Wood',base:'#f4e8d4',base2:'#e6cdb0',warm:'#8a5a33',bold:'#b56545',dark:'#4a3628'},
 pink:{name:'Pink / Maroon',base:'#fdeef2',base2:'#f6d3dd',warm:'#9a5a4a',bold:'#c94f7c',dark:'#5a2e3e'},
 bluegold:{name:'Blue / Gold',base:'#f2ecdd',base2:'#d9e2ec',warm:'#c9a86a',bold:'#2e5a8a',dark:'#26303c'},
 charcoal:{name:'Charcoal / Teak',base:'#f2ecdd',base2:'#e2ddd2',warm:'#8a5a33',bold:'#3a3f46',dark:'#23211e'},
 olive:{name:'Olive / Stone',base:'#f0e6d0',base2:'#e4dcc4',warm:'#b39a72',bold:'#6f7a4a',dark:'#3d3a2c'},
 brick:{name:'Brick / Ivory',base:'#f6efe0',base2:'#ecdcc4',warm:'#a85f36',bold:'#7a4a2c',dark:'#3a2e24'},
 slate:{name:'Slate / Brass',base:'#eef2f4',base2:'#dde6ea',warm:'#c9a86a',bold:'#5a6a72',dark:'#26303c'},
};
const GLASS='#b9d2da', GREEN='#6f9163', GLOW='#ffe2ae', SHUTTER='#9aa0a6';

// Fit an element into a bay: fill, but cap aspect distortion and centre.
function fit(id,x,y,w,h,maxDistort=1.55){
  const e=byIdMap[id]; if(!e) return {x,y,w,h};
  const def=(e.w||w)/(e.h||h), bay=w/h, ratio=bay/def;
  let fw=w,fh=h;
  if(ratio>maxDistort) fw=h*def*maxDistort;
  else if(ratio<1/maxDistort) fh=w/(def*maxDistort);
  return {x:x+(w-fw)/2,y:y+(h-fh)/2,w:fw,h:fh};
}

/* Build one proper elevation.
   spec: {plot,floors,pal, balcony,window,clad,tie,door,gate,
          ground:'gate'|'shutter'|'pilotis', roof:'parapet'|'tile'|'pergola'|
          'solar'|'garden'|'wave'|'sail', mirror, alt, rental,
          balconyFrac, frameAlt, accents:true}
   balcony/window/clad may be arrays (cycle per floor, top first). */
export function buildElevation(spec){
  const pal=typeof spec.pal==='string'?PRESET_PALETTES[spec.pal]:spec.pal;
  const {bw,bx,top,hUnits}=buildingGeom(spec.plot,spec.floors);
  const items=[];
  const add=(id,x,y,w,h,c1,c2,state)=>{
    const e=byIdMap[id]; if(!e||w<0.35||h<0.3) return null;
    const it=[id,r2(x),r2(y),r2(w),r2(h),e.depth,c1,c2];
    if(state) it.push(null,state);
    items.push(it); return it;
  };
  const pick=(v,fl)=>Array.isArray(v)?v[fl%v.length]:v;
  const roofH=spec.roof&&spec.roof!=='parapet'?clamp(hUnits*0.10,1.7,2.5):clamp(hUnits*0.058,1.05,1.45);
  const rows=spec.floors+1, rowH=(hUnits-roofH)/rows;
  const slabH=clamp(rowH*0.10,0.34,0.58);
  const tieW=spec.tie?clamp(bw*0.095,1.3,2.2):0;
  const tieLeft=spec.mirror; // tie + solid bay swap sides when mirrored
  const innerX=bx+(tieLeft?tieW:0), innerW=bw-tieW;
  const gap=0.38, balFrac=spec.balconyFrac||0.565;
  const balW=(innerW-gap)*balFrac, solW=innerW-gap-balW;
  const balX=tieLeft?innerX+solW+gap:innerX;
  const solX=tieLeft?innerX:innerX+balW+gap;
  const tieX=tieLeft?bx:bx+bw-tieW;

  /* ---- roof / parapet: designed cap, never plain, never floating ---- */
  const roofY=top;
  if(spec.roof==='tile') add('sloped-tile-roof',bx-0.25,roofY,bw+0.5,roofH,pal.warm,pal.dark);
  else if(spec.roof==='pergola'){
    add('parapet-cap-light-slot',bx,roofY+roofH-1.0,bw,1.0,pal.base,pal.warm);
    add('pergola-raft',balX,roofY,balW,roofH-0.55,pal.warm,pal.dark);
  }else if(spec.roof==='solar'){
    add('parapet-cap-light-slot',bx,roofY+roofH-1.0,bw,1.0,pal.base,pal.warm);
    add('solar-panel-array',solX,roofY,solW,roofH-0.5,'#2e4a66',GLASS);
  }else if(spec.roof==='garden'){
    add('roof-garden-deck',bx,roofY,bw,roofH,pal.warm,GREEN);
  }else if(spec.roof==='wave'){
    add('sculpted-wave-parapet',bx,roofY,bw,roofH,pal.base,pal.warm);
  }else if(spec.roof==='sail'){
    add('parapet-cap-light-slot',bx,roofY+roofH-1.0,bw,1.0,pal.base,pal.warm);
    add('terrace-shade-sail',balX,roofY,balW,roofH-0.45,pal.base,pal.bold);
  }else{
    add('parapet-cap-light-slot',bx,roofY,bw,roofH,pal.base,pal.bold);
  }

  /* ---- ONE full-height vertical tie (boss grammar) ---- */
  if(spec.tie){
    const lightTie=/x-groove|circular-cutout|checkerboard/.test(spec.tie);
    add(spec.tie,tieX,top+roofH,tieW,hUnits-roofH,
      spec.tieColour||(lightTie?pal.base:pal.bold),
      spec.tieColour2||(lightTie?pal.bold:pal.base));
  }

  /* ---- upper floors: open balcony bay + solid window bay ---- */
  for(let fl=0;fl<spec.floors;fl++){
    const rowY=top+roofH+fl*rowH;
    const cy=rowY+slabH*0.55, ch=rowH-slabH*1.1;
    const altFloor=spec.alt&&fl%2===1;
    const frameC=altFloor?pal.bold:pal.base, frameC2=altFloor?pal.base:pal.bold;
    // solid bay: ONE large colour zone (bold, or warm for wood/brick
    // materials) + white-framed window fitted on it — boss 3-colour rule.
    // (v2.3 first pass made every zone warm brown; rebalanced.)
    const cladId=pick(spec.clad,fl);
    const woodClad=/timber|herringbone|terracotta|zigzag|origami/.test(cladId||'');
    if(cladId) add(cladId,solX,cy,solW,ch,
      altFloor?pal.base:(spec.cladColour||(woodClad?pal.warm:pal.bold)),
      spec.cladColour2||pal.dark);
    const winId=pick(spec.window,fl);
    if(winId){
      const f=fit(winId,solX+0.45,cy+0.4,solW-0.9,ch-0.8,1.5);
      const darkWin=/ribbon|clerestory|slit|porthole/.test(winId);
      add(winId,f.x,f.y,f.w,f.h,spec.winColour||(darkWin?pal.dark:pal.base),GLASS);
    }
    // open bay: picture-frame panel behind + balcony void fitted in it
    if(spec.frame!==false)
      add('portal-recess-bay',balX,cy,balW,ch,frameC,frameC2);
    const balId=pick(spec.balcony,fl);
    if(balId){
      const inset=spec.frame===false?0:0.42;
      const f=fit(balId,balX+inset,cy+inset*0.7,balW-inset*2,ch-inset*1.1,1.6);
      const balStates=byIdMap[balId]?.states||[];
      const balState=fl===0?(balStates.includes('Planted')?'Planted':undefined)
        :(balStates.includes('Bare')?'Bare':balStates.includes('Standard')?'Standard':undefined);
      add(balId,f.x,f.y,f.w,f.h,pal.base,altFloor?pal.bold:pal.warm,balState);
      // hanging planter: TOP balcony only (was: green blob every floor)
      if(spec.accents!==false&&fl===0)
        add('hanging-planter-spill',f.x+f.w*0.18,f.y+f.h-0.62,f.w*0.64,0.72,pal.base,GREEN);
    }
    // X washer on the tie, every other floor (premium cue, not clutter)
    if(spec.accents!==false&&spec.tie&&fl%2===0){
      const ww=Math.min(tieW*1.15,2.0);
      add('x-updown-wall-washer',tieX+(tieW-ww)/2,cy+ch*0.28,ww,Math.min(2.1,ch*0.52),pal.dark,GLOW);
    }
    // continuous slab band at the floor line (white/light, boss style)
    add('floating-slab-brow',bx-0.28,rowY+rowH-slabH*0.55,bw+0.56,slabH,
      fl===spec.floors-1?pal.dark:pal.base,pal.warm);
  }

  /* ---- ground floor: recessed, pale, gate/shutter + entry ---- */
  const gy=top+roofH+spec.floors*rowH+slabH*0.55, gh=rowH-slabH*1.1;
  const groundBottom=gy+gh;
  if(spec.ground==='shutter'){
    // retail frontage: two shutters, or shutter + gate (G+3/G+4 boss rule)
    const f1=fit('roller-shutter-bay',balX,gy,balW,gh,1.35);
    add('roller-shutter-bay',f1.x,groundBottom-f1.h,f1.w,f1.h,SHUTTER,pal.bold);
    if(spec.gate){
      const f2=fit(spec.gate,solX,gy,solW,gh,1.4);
      add(spec.gate,f2.x,groundBottom-f2.h,f2.w,f2.h,pal.warm,pal.dark);
    }else{
      const f2=fit('roller-shutter-bay',solX,gy,solW,gh,1.35);
      add('roller-shutter-bay',f2.x,groundBottom-f2.h,f2.w,f2.h,SHUTTER,pal.dark);
    }
  }else if(spec.ground==='pilotis'){
    add('pilotis-column-row',balX,gy,balW,gh,pal.base,pal.dark);
    const doorId=spec.door||'sliding-glass-entry';
    const doorW=Math.min(solW*0.58,gh*0.66);
    const f=fit(doorId,solX,gy,doorW,gh,1.25);
    add(doorId,f.x,groundBottom-f.h,f.w,f.h,pal.warm,pal.dark);
    const winW=solW-doorW-0.45;
    if(winW>1.5){
      const fw=fit('stepped-reveal-window',solX+doorW+0.45,gy+gh*0.16,winW,gh*0.62,1.45);
      add('stepped-reveal-window',fw.x,fw.y,fw.w,fw.h,pal.base,GLASS);
    }
  }else{
    // parking gate in the wide bay, main door + window in the solid bay
    const gateId=spec.gate||'sliding-slat-gate';
    const fg=fit(gateId,balX,gy,balW,gh,1.45);
    add(gateId,fg.x,groundBottom-fg.h,fg.w,fg.h,pal.warm,pal.dark);
    const doorId=spec.door||'pivot-entry-portal';
    const doorW=Math.min(solW*0.58,gh*0.66);
    const fd=fit(doorId,solX,gy,doorW,gh,1.2);
    add(doorId,fd.x,groundBottom-fd.h,fd.w,fd.h,pal.warm,pal.dark);
    const winW=solW-doorW-0.45;
    if(winW>1.5){
      const fw=fit(spec.groundWindow||'stepped-reveal-window',
        solX+doorW+0.45,gy+gh*0.16,winW,gh*0.62,1.45);
      add(spec.groundWindow||'stepped-reveal-window',fw.x,fw.y,fw.w,fw.h,pal.base,GLASS);
    }
  }
  /* ---- entrance life: hedge foreground + lantern + totem (once) ---- */
  if(spec.accents!==false){
    add('low-hedge-compound',bx+0.15,GROUND_Y-0.95,Math.min(bw*0.42,9),0.95,GREEN,pal.base);
    const lx=spec.mirror?bx+0.5:bx+bw-2.3;
    add('wall-lantern-pair',lx,gy+0.25,1.8,1.35,pal.dark,GLOW);
    if(bw>=17) add('house-number-totem',spec.mirror?bx+bw-1.35:bx+0.25,
      GROUND_Y-2.5,1.1,2.5,pal.dark,pal.warm);
  }
  return {items,wall:pal.base,accent:pal.bold,pal};
}

/* ---------------- 500 generated presets (names/IDs unchanged) ---------------- */
const STYLES=['Heritage','Modern','Minimal','Tropical','Colonial','Industrial','Art Deco','Vernacular','Coastal','Contemporary','Classic','Courtyard','Hyderabadi','Deccan','Mediterranean','Scandinavian'];
const ARCHETYPES=['Hero Box','Stacked Repeat','Rental Repeat','Alternating Frame','Corner Wrap','Arcade Bay','Screen House','Glass Villa','Frame House','Terrace Living','Gatehouse','Pilotis House'];
const PAL_KEYS=['sage','maroon','navy','terracotta','pink','bluegold','charcoal','olive','brick','slate'];
const mulberry32=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);
  t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};

// Style-coherent, role-appropriate pools (hand-built only).
const STYLE_POOLS={
 Heritage:{bal:['twin-arched-balcony-void','screened-loggia','planter-edge-balcony'],win:['arched-keystone-window','shuttered-casement','picture-window-frame'],clad:['herringbone-brick','jaali-block-wall','fluted-stone-panels'],tie:['x-groove-column','jaali-block-wall','fluted-stone-panels'],door:['double-leaf-carved-door','arched-timber-door'],gate:['laser-cut-gate','sliding-slat-gate']},
 Modern:{bal:['tray-balcony','deep-shade-balcony','curved-glass-balcony'],win:['picture-window-frame','ribbon-window-deep-mullions','oriel-window-box'],clad:['timber-batten-wall','board-formed-concrete','aluminium-louvre-cladding'],tie:['deep-fin-screen','timber-batten-wall','circular-cutout-column'],door:['pivot-entry-portal','fluted-panel-door'],gate:['sliding-slat-gate','folding-gate']},
 Minimal:{bal:['tray-balcony','planter-edge-balcony','curved-glass-balcony'],win:['ribbon-window-deep-mullions','clerestory-band','picture-window-frame'],clad:['board-formed-concrete','shadow-gap-stone-field','folded-plate-cladding'],tie:['deep-fin-screen','shadow-gap-stone-field'],door:['fluted-panel-door','pivot-entry-portal'],gate:['folding-gate','sliding-slat-gate']},
 Tropical:{bal:['pergola-balcony','planter-edge-balcony','screened-loggia'],win:['bay-window-hood','shuttered-casement','diamond-lattice-window'],clad:['timber-batten-wall','terracotta-baguette','jaali-block-wall'],tie:['timber-batten-wall','terracotta-baguette'],door:['louvered-entry-door','double-leaf-carved-door'],gate:['sliding-slat-gate','laser-cut-gate']},
 Colonial:{bal:['french-rail-balcony','juliet-balcony','planter-edge-balcony'],win:['arched-keystone-window','shuttered-casement','bay-window-hood'],clad:['herringbone-brick','fluted-stone-panels','shadow-gap-stone-field'],tie:['fluted-stone-panels','x-groove-column'],door:['arched-timber-door','double-leaf-carved-door'],gate:['arched-pedestrian-gate','laser-cut-gate']},
 Industrial:{bal:['bridge-balcony','deep-shade-balcony','tray-balcony'],win:['picture-window-frame','clerestory-band','slit-window-fins'],clad:['corten-perforated','board-formed-concrete','aluminium-louvre-cladding'],tie:['corten-perforated','circular-cutout-column'],door:['barn-slider-door','fluted-panel-door'],gate:['folding-gate','laser-cut-gate']},
 'Art Deco':{bal:['curved-glass-balcony','twin-arched-balcony-void','planter-edge-balcony'],win:['porthole-cluster','diamond-lattice-window','picture-window-frame'],clad:['fluted-stone-panels','checkerboard-corner-panel','mosaic-tile-band'],tie:['circular-cutout-column','checkerboard-corner-panel'],door:['fluted-panel-door','sidelight-entry-combo'],gate:['laser-cut-gate','folding-gate']},
 Vernacular:{bal:['screened-loggia','planter-edge-balcony','twin-arched-balcony-void'],win:['shuttered-casement','vent-block-window','stepped-reveal-window'],clad:['herringbone-brick','jaali-block-wall','terracotta-baguette'],tie:['jaali-block-wall','fluted-stone-panels'],door:['double-leaf-carved-door','arched-timber-door'],gate:['sliding-slat-gate','arched-pedestrian-gate']},
 Coastal:{bal:['curved-glass-balcony','bridge-balcony','planter-edge-balcony'],win:['bay-window-hood','ribbon-window-deep-mullions','corner-wrap-window'],clad:['timber-batten-wall','mosaic-tile-band','board-formed-concrete'],tie:['deep-fin-screen','timber-batten-wall'],door:['sliding-glass-entry','louvered-entry-door'],gate:['folding-gate','sliding-slat-gate']},
 Contemporary:{bal:['deep-shade-balcony','tray-balcony','corner-balcony-wrap'],win:['oriel-window-box','picture-window-frame','corner-wrap-window'],clad:['timber-batten-wall','fluted-stone-panels','deep-fin-screen'],tie:['deep-fin-screen','circular-cutout-column','x-groove-column'],door:['pivot-entry-portal','sidelight-entry-combo'],gate:['sliding-slat-gate','laser-cut-gate']},
 Classic:{bal:['french-rail-balcony','twin-arched-balcony-void','juliet-balcony'],win:['arched-keystone-window','picture-window-frame','bay-window-hood'],clad:['fluted-stone-panels','shadow-gap-stone-field','herringbone-brick'],tie:['x-groove-column','fluted-stone-panels'],door:['double-leaf-carved-door','arched-timber-door'],gate:['laser-cut-gate','arched-pedestrian-gate']},
 Courtyard:{bal:['screened-loggia','pergola-balcony','planter-edge-balcony'],win:['diamond-lattice-window','arched-keystone-window','vent-block-window'],clad:['jaali-block-wall','terracotta-baguette','herringbone-brick'],tie:['jaali-block-wall','terracotta-baguette'],door:['recessed-porch-door','double-leaf-carved-door'],gate:['arched-pedestrian-gate','sliding-slat-gate']},
 Hyderabadi:{bal:['twin-arched-balcony-void','screened-loggia','deep-shade-balcony'],win:['arched-keystone-window','picture-window-frame','vent-block-window'],clad:['jaali-block-wall','checkerboard-corner-panel','fluted-stone-panels'],tie:['x-groove-column','circular-cutout-column','jaali-block-wall'],door:['pivot-entry-portal','double-leaf-carved-door'],gate:['sliding-slat-gate','laser-cut-gate']},
 Deccan:{bal:['screened-loggia','twin-arched-balcony-void','planter-edge-balcony'],win:['stepped-reveal-window','vent-block-window','arched-keystone-window'],clad:['shadow-gap-stone-field','jaali-block-wall','herringbone-brick'],tie:['checkerboard-corner-panel','shadow-gap-stone-field'],door:['recessed-porch-door','pivot-entry-portal'],gate:['sliding-slat-gate','folding-gate']},
 Mediterranean:{bal:['twin-arched-balcony-void','pergola-balcony','french-rail-balcony'],win:['arched-keystone-window','shuttered-casement','bay-window-hood'],clad:['terracotta-baguette','herringbone-brick','mosaic-tile-band'],tie:['terracotta-baguette','x-groove-column'],door:['arched-timber-door','double-leaf-carved-door'],gate:['arched-pedestrian-gate','sliding-slat-gate']},
 Scandinavian:{bal:['tray-balcony','planter-edge-balcony','bridge-balcony'],win:['ribbon-window-deep-mullions','picture-window-frame','clerestory-band'],clad:['timber-batten-wall','board-formed-concrete','shadow-gap-stone-field'],tie:['timber-batten-wall','deep-fin-screen'],door:['fluted-panel-door','louvered-entry-door'],gate:['folding-gate','sliding-slat-gate']},
};

export const GEN_PRESETS=Array.from({length:500},(_,i)=>{
  const floors=i%4+1;
  const plot=20+((i*7)%31);
  const style=STYLES[i%STYLES.length];
  const archetype=ARCHETYPES[Math.floor(i/STYLES.length)%ARCHETYPES.length];
  const pal=PRESET_PALETTES[PAL_KEYS[i%PAL_KEYS.length]];
  return {index:i,seed:1000+i*7919,floors,plot,style,archetype,
    colourway:pal.name,pal,generated:true,
    name:`#${String(i+1).padStart(3,'0')} G+${floors} ${style} ${archetype} — ${plot} ft · ${pal.name}`};
});

export function buildGeneratedPreset(meta){
  const rnd=mulberry32(meta.seed);
  const pool=STYLE_POOLS[meta.style]||STYLE_POOLS.Modern;
  const pick=arr=>arr[Math.floor(rnd()*arr.length)];
  const arch=meta.archetype;
  const spec={plot:meta.plot,floors:meta.floors,pal:meta.pal,
    balcony:pick(pool.bal),window:pick(pool.win),clad:pick(pool.clad),
    tie:pick(pool.tie),door:pick(pool.door),gate:pick(pool.gate),
    mirror:rnd()<0.5,ground:'gate',roof:'parapet'};
  // archetype = layout rule, not a random element dump
  if(arch==='Hero Box'){spec.balconyFrac=0.62;}
  else if(arch==='Alternating Frame'){spec.alt=true;}
  else if(arch==='Rental Repeat'){spec.ground=meta.floors>=3?'shutter':'gate';}
  else if(arch==='Corner Wrap'){spec.balcony='corner-balcony-wrap';spec.window='corner-wrap-window';spec.tie='checkerboard-corner-panel';}
  else if(arch==='Arcade Bay'){spec.balcony='twin-arched-balcony-void';spec.window='arched-keystone-window';}
  else if(arch==='Screen House'){spec.balcony='screened-loggia';spec.clad='jaali-block-wall';spec.tie='jaali-block-wall';}
  else if(arch==='Glass Villa'){spec.balcony=pick(['curved-glass-balcony','deep-shade-balcony']);spec.window=pick(['picture-window-frame','ribbon-window-deep-mullions']);spec.door='sliding-glass-entry';}
  else if(arch==='Frame House'){spec.clad=pick(['board-formed-concrete','shadow-gap-stone-field']);spec.tie='x-groove-column';}
  else if(arch==='Terrace Living'){spec.roof=pick(['pergola','garden','sail']);spec.balcony=pick(['pergola-balcony','planter-edge-balcony']);}
  else if(arch==='Gatehouse'){spec.gate=pick(['laser-cut-gate','sliding-slat-gate']);spec.balconyFrac=0.60;}
  else if(arch==='Pilotis House'){spec.ground='pilotis';}
  // boss ground rule: taller = retail first
  if(spec.ground==='gate'&&meta.floors>=3&&rnd()<0.55) spec.ground='shutter';
  if(spec.ground==='shutter'&&rnd()<0.5) spec.gate=null; // twin shutters
  if(arch!=='Terrace Living'&&rnd()<0.18) spec.roof=pick(['pergola','solar','wave']);
  const b=buildElevation(spec);
  return {name:meta.name,plot:meta.plot,floors:meta.floors,items:b.items,
    wall:b.wall,accent:b.accent};
}
export function presetHash(meta){
  const b=buildGeneratedPreset(meta);
  const s=b.items.map(a=>a[0]+'@'+a[1]+','+a[2]).join('|')+b.plot+'/'+b.floors;
  let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;
  return (h>>>0).toString(16);
}
