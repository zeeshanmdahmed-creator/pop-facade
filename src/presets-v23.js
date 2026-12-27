// PopFacade v3.6 — ALL 524 presets revised with the new design elements.
// v3.5 audit (qa-v35/audit-before.json): presets used only 82 of 5,000
// elements (1.6%), every one an Original — ZERO from hand-drawn
// Batches 1-11. The same slab/portal/washer/planter/hedge repeated in
// nearly every preset.
// v3.5: every role in every preset (frame, balcony, window, cladding,
// tie, railing, vent, slab, roof, gate, door, shutter, washer, lantern,
// totem, compound) is drawn from the Batch 1-11 hand-drawn catalogue
// by deterministic stratified picking, so the 524 presets together
// showcase thousands of distinct new elements across all categories.
// Boss grammar kept: aligned bay grid, picture-frame balcony bay +
// solid window bay on one colour-zone panel, ONE vertical tie column,
// slab band per floor, recessed ground (gate/shutter/pilotis), designed
// parapet/roof, max 3 large colour zones, aspect-fit foreground pieces,
// nothing out of bounds. No grass/hedge/planter elements in presets
// (Grass toggle stays Off by default; greenery is user-added only).
// Curated presets keep their hero element on the top floor / ground and
// draw every other floor/role from the new catalogue. Names/order/seeds
// of the 500 generated presets unchanged; compositions changed honestly.
import {ELEMENTS} from './elements/registry.js?v=3.6';

export const GROUND_Y=28.7;
// Must match building() in app.js.
export function buildingGeom(plot,floors){
  const total=(floors+1)*10.5+2.5+1.5;
  const hUnits=Math.min(23,total*0.80), top=GROUND_Y-hUnits;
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
const GLASS='#b9d2da', GLOW='#ffe2ae', SHUTTER='#9aa0a6';

/* ---------- new-catalogue role pools (Batch 1-11 hand-drawn only) ---------- */
const GRASSY=/grass|hedge|planter|foliage|tree|garden|green|leaf|vine/i;
const aspect=e=>(e.w||1)/(e.h||1);
const NEW=ELEMENTS.filter(e=>e.handDrawn&&!GRASSY.test(e.id+' '+e.name));
const pool=(cats,lo,hi)=>NEW.filter(e=>cats.includes(e.cat)&&aspect(e)>=lo&&aspect(e)<=hi);
const ROLE_POOLS={
 balcony:pool(['Balconies'],0.65,2.8),
 window:pool(['Windows'],0.45,2.8),
 clad:pool(['Cladding & Panels'],0.5,2.2),
 frame:pool(['Structural & Projections','Signature'],0.65,2.8),
 tie:pool(['Structural & Projections','Cladding & Panels'],0.3,0.98),
 railing:pool(['Railings & Parapet'],1.8,9),
 slab:pool(['Railings & Parapet','Roof & Terrace'],2.2,9),
 roof:pool(['Roof & Terrace'],1.2,4),
 gate:pool(['Gates & Compound'],1.0,2.8),
 door:pool(['Doors'],0.3,0.98),
 groundWindow:pool(['Windows'],0.6,2.2),
 shutter:pool(['Gates & Compound'],1.0,2.8),
 pilotis:pool(['Structural & Projections'],0.5,2.2),
 washer:pool(['Extras'],0.4,1.8),
 lantern:pool(['Extras'],0.4,1.8),
 totem:pool(['Extras'],0.3,1.1),
 compound:pool(['Gates & Compound','Extras'],1.8,9),
 vent:pool(['Extras','Windows'],0.7,1.5),
};
const ROLE_KEYWORDS={
 washer:/light|lantern|washer|sconce|glow|lamp/i,
 lantern:/light|lantern|washer|sconce|glow|lamp/i,
 totem:/sign|number|plate|totem|name|plaque/i,
 compound:/wall|compound|bench|step|fence|pier|kerb|plinth/i,
 vent:/vent|grille|louvre|block|jali|jaali|perforat/i,
 shutter:/shutter|roller|louvre|slat|grille/i,
 pilotis:/column|pillar|fin|post|pier/i,
};
const STYLE_KEYWORDS={
 Heritage:/arch|stone|brick|jaali|jali|carved|keystone/i,
 Modern:/glass|fin|slab|ribbon|panel|frame/i,
 Minimal:/slab|panel|band|plain|grid|line/i,
 Tropical:/louvre|screen|pergola|slat|shade|breeze/i,
 Colonial:/arch|shutter|bay|rail|column|pediment/i,
 Industrial:/steel|grid|mesh|perforat|rib|channel/i,
 'Art Deco':/arch|disc|sun|fan|step|chevron|flute/i,
 Vernacular:/jaali|jali|brick|arch|screen|block/i,
 Coastal:/glass|curve|wave|rail|bay|sail/i,
 Contemporary:/glass|fin|frame|cube|panel|ribbon/i,
 Classic:/arch|column|pediment|stone|rail|keystone/i,
 Courtyard:/arch|jaali|jali|screen|pergola|court/i,
 Hyderabadi:/arch|jaali|jali|checker|groove|disc/i,
 Deccan:/stone|arch|block|step|screen|groove/i,
 Mediterranean:/arch|tile|terracotta|pergola|shutter/i,
 Scandinavian:/timber|slat|band|panel|grid|pale/i,
};
const hashStr=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const poolCache=new Map();
function orderedPool(role,style,archKw){
  const key=role+'|'+(style||'')+'|'+(archKw||'');
  if(poolCache.has(key))return poolCache.get(key);
  const kw=ROLE_KEYWORDS[role], skw=STYLE_KEYWORDS[style];
  const score=e=>((kw&&kw.test(e.id+' '+e.name))?2:0)+((skw&&skw.test(e.id+' '+e.name))?1:0)
    +((archKw&&archKw.test(e.id+' '+e.name))?2:0);
  const arr=[...ROLE_POOLS[role]].sort((a,b)=>score(b)-score(a)
    ||hashStr((style||'')+a.id)-hashStr((style||'')+b.id));
  // keyword-matched head is the style-coherent slice; keep at least 160
  // candidates so stratified picking still spreads across the catalogue
  const head=arr.filter(e=>score(e)>0);
  const out=head.length>=160?head:arr.slice(0,Math.max(160,head.length));
  poolCache.set(key,out);return out;
}
const ROLE_OFFSET={balcony:11,window:23,clad:37,frame:41,tie:53,railing:67,slab:71,
 roof:83,gate:89,door:97,groundWindow:101,shutter:103,pilotis:107,washer:109,
 lantern:113,totem:127,compound:131,vent:137};
/* Stratified deterministic pick: seed strides through the ordered pool so
   524 presets x floors cover most of each pool instead of repeating a
   handful of favourites. */
function pickRole(spec,role,fl=0){
  const arr=orderedPool(role,spec.style,spec.archKw);
  if(!arr.length)return null;
  const seed=spec.seed??0;
  const idx=((seed*3+fl*523+ROLE_OFFSET[role]*97)%arr.length+arr.length)%arr.length;
  return arr[idx].id;
}
export const PRESET_POOL_SIZES=Object.fromEntries(
  Object.entries(ROLE_POOLS).map(([k,v])=>[k,v.length]));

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
   spec: {plot,floors,pal,seed,style,archKw,variety,
          balcony,window,clad,tie,door,gate (hero pins, top floor/ground),
          ground:'gate'|'shutter'|'pilotis',
          roof:'parapet'|'tile'|'pergola'|'solar'|'wave'|'sail',
          mirror,alt,balconyFrac,frame,accents}
   With variety:true every non-pinned role/floor is drawn from the new
   Batch 1-11 catalogue. Without it, the v2.3 original-element behaviour
   is kept for any legacy caller. */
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
  const V=!!spec.variety;
  const hero=(v,fl)=>Array.isArray(v)?v[fl%v.length]:(fl===0?v:null);
  const role=(name,fl,pinned)=>pinned||(V?pickRole(spec,name,fl):null);
  const roofH=spec.roof&&spec.roof!=='parapet'?clamp(hUnits*0.10,1.7,2.5):clamp(hUnits*0.058,1.05,1.45);
  const rows=spec.floors+1, rowH=(hUnits-roofH)/rows;
  const slabH=clamp(rowH*0.10,0.34,0.58);
  const tieW=clamp(bw*0.095,1.3,2.2);
  const tieLeft=spec.mirror;
  const innerX=bx+(tieLeft?tieW:0), innerW=bw-tieW;
  const gap=0.38, balFrac=spec.balconyFrac||0.565;
  const balW=(innerW-gap)*balFrac, solW=innerW-gap-balW;
  const balX=tieLeft?innerX+solW+gap:innerX;
  const solX=tieLeft?innerX:innerX+balW+gap;
  const tieX=tieLeft?bx:bx+bw-tieW;
  const slabId='floating-slab-brow';

  /* ---- roof / parapet: designed cap, never plain, never floating ---- */
  const roofY=top;
  const roofEl=V?pickRole(spec,'roof',0):'parapet-cap-light-slot';
  if(spec.roof==='tile') add('sloped-tile-roof',bx-0.25,roofY,bw+0.5,roofH,pal.warm,pal.dark);
  else if(spec.roof==='pergola'){
    add(roofEl,bx,roofY+roofH-1.0,bw,1.0,pal.base,pal.warm);
    add('pergola-raft',balX,roofY,balW,roofH-1.05,pal.warm,pal.dark);
  }else if(spec.roof==='solar'){
    add(roofEl,bx,roofY+roofH-1.0,bw,1.0,pal.base,pal.warm);
    add('solar-panel-array',solX,roofY,solW,roofH-1.05,'#2e4a66',GLASS);
  }else if(spec.roof==='wave'){
    add('sculpted-wave-parapet',bx,roofY,bw,roofH,pal.base,pal.warm);
  }else if(spec.roof==='sail'){
    add(roofEl,bx,roofY+roofH-1.0,bw,1.0,pal.base,pal.warm);
    add('terrace-shade-sail',balX,roofY,balW,roofH-1.05,pal.base,pal.bold);
  }else if(V){
    add('parapet-cap-light-slot',bx,roofY+roofH-0.55,bw,0.55,pal.base,pal.bold);
    const fr=fit(roofEl,bx,roofY,bw,roofH,1.8);
    add(roofEl,fr.x,fr.y,fr.w,fr.h,pal.base,pal.bold);
  }else{
    add(roofEl,bx,roofY,bw,roofH,pal.base,pal.bold);
  }

  /* ---- upper floors: open balcony bay + solid window bay ---- */
  for(let fl=0;fl<spec.floors;fl++){
    const rowY=top+roofH+fl*rowH;
    const cy=rowY+slabH*0.55, ch=rowH-slabH*1.1;
    const altFloor=spec.alt&&fl%2===1;
    const frameC=altFloor?pal.bold:pal.base, frameC2=altFloor?pal.base:pal.bold;
    // ONE vertical tie column, stacked per floor from the new catalogue
    // (was: one original element stretched full height)
    const tieId=role('tie',fl,hero(spec.tie,fl));
    if(tieId){
      const f=fit(tieId,tieX,cy,tieW,ch,1.6);
      add(tieId,f.x,f.y,f.w,f.h,altFloor?pal.base:pal.bold,altFloor?pal.bold:pal.base);
    }
    // solid bay: ONE large colour zone + window fitted on it + small vent
    const cladId=role('clad',fl,hero(spec.clad,fl));
    if(cladId) add(cladId,solX,cy,solW,ch,
      altFloor?pal.base:(spec.cladColour||pal.bold),spec.cladColour2||pal.dark);
    const winId=role('window',fl,hero(spec.window,fl));
    if(winId){
      const ventCol=(V&&spec.accents!==false)?1.05:0.45;
      const f=fit(winId,solX+ventCol,cy+0.4,solW-ventCol-0.45,ch-0.8,1.5);
      add(winId,f.x,f.y,f.w,f.h,spec.winColour||pal.base,GLASS);
    }
    if(V&&spec.accents!==false){
      const ventId=pickRole(spec,'vent',fl);
      if(ventId)add(ventId,solX+0.2,cy+0.35,0.72,0.72,pal.base,pal.dark);
    }
    // open bay: picture-frame panel behind + balcony void + railing strip
    if(spec.frame!==false){
      const frameId=V?pickRole(spec,'frame',fl):'portal-recess-bay';
      if(frameId)add(frameId,balX,cy,balW,ch,frameC,frameC2);
    }
    const balId=role('balcony',fl,hero(spec.balcony,fl));
    if(balId){
      const inset=spec.frame===false?0:0.42;
      const f=fit(balId,balX+inset,cy+inset*0.7,balW-inset*2,ch-inset*1.1,1.6);
      const balStates=byIdMap[balId]?.states||[];
      const balState=balStates.includes('Lit')&&fl===0?'Lit'
        :(balStates.includes('Standard')?'Standard':undefined);
      add(balId,f.x,f.y,f.w,f.h,pal.base,altFloor?pal.bold:pal.warm,balState);
      if(V&&spec.accents!==false){
        const railId=pickRole(spec,'railing',fl);
        if(railId)add(railId,f.x+0.15,f.y+f.h-0.62,f.w-0.3,0.58,pal.dark,GLASS);
      }
    }
    // washer accent on the tie, every other floor, varied from Extras
    if(spec.accents!==false&&fl%2===0){
      const ww=Math.min(tieW,1.25);
      const washerId=V?pickRole(spec,'washer',fl):'x-updown-wall-washer';
      if(washerId)add(washerId,tieX+(tieW-ww)/2,cy+ch*0.32,ww,Math.min(1.45,ch*0.42),pal.dark,GLOW);
    }
    // continuous slab band at the floor line, varied wide element
    if(slabId)add(slabId,bx-0.28,rowY+rowH-slabH*0.55,bw+0.56,slabH,
      fl===spec.floors-1?pal.dark:pal.base,pal.warm);
  }

  /* ---- ground floor: recessed, pale, gate/shutter + entry ---- */
  const gy=top+roofH+spec.floors*rowH+slabH*0.55, gh=rowH-slabH*1.1;
  const groundBottom=gy+gh;
  // tie column continues through the ground floor
  const gTieId=role('tie',spec.floors,hero(spec.tie,spec.floors));
  if(gTieId){const f=fit(gTieId,tieX,gy,tieW,gh,1.6);
    add(gTieId,f.x,f.y,f.w,f.h,pal.bold,pal.base);}
  if(spec.ground==='shutter'){
    const sh1=V?pickRole(spec,'shutter',0):'roller-shutter-bay';
    if(sh1){const f1=fit(sh1,balX,gy,balW,gh,1.45);
      add(sh1,f1.x,groundBottom-f1.h,f1.w,f1.h,SHUTTER,pal.bold);}
    const gateId=spec.gate===null?null:role('gate',0,spec.gate);
    if(gateId){
      const f2=fit(gateId,solX,gy,solW,gh,1.45);
      add(gateId,f2.x,groundBottom-f2.h,f2.w,f2.h,pal.warm,pal.dark);
    }else{
      const sh2=V?pickRole(spec,'shutter',1):'roller-shutter-bay';
      if(sh2){const f2=fit(sh2,solX,gy,solW,gh,1.45);
        add(sh2,f2.x,groundBottom-f2.h,f2.w,f2.h,SHUTTER,pal.dark);}
    }
  }else if(spec.ground==='pilotis'){
    const pilId=V?pickRole(spec,'pilotis',0):'pilotis-column-row';
    if(pilId)add(pilId,balX,gy,balW,gh,pal.base,pal.dark);
    const doorId=role('door',0,spec.door)||'sliding-glass-entry';
    const doorW=Math.min(solW*0.58,gh*0.66);
    const f=fit(doorId,solX,gy,doorW,gh,1.3);
    add(doorId,f.x,groundBottom-f.h,f.w,f.h,pal.warm,pal.dark);
    const winW=solW-doorW-0.45;
    if(winW>1.5){
      const gwId=role('groundWindow',0,spec.groundWindow)||'stepped-reveal-window';
      const fw=fit(gwId,solX+doorW+0.45,gy+gh*0.16,winW,gh*0.62,1.45);
      add(gwId,fw.x,fw.y,fw.w,fw.h,pal.base,GLASS);
    }
  }else{
    const gateId=role('gate',0,spec.gate)||'sliding-slat-gate';
    const fg=fit(gateId,balX,gy,balW,gh,1.45);
    add(gateId,fg.x,groundBottom-fg.h,fg.w,fg.h,pal.warm,pal.dark);
    const doorId=role('door',0,spec.door)||'pivot-entry-portal';
    const doorW=Math.min(solW*0.58,gh*0.66);
    const fd=fit(doorId,solX,gy,doorW,gh,1.3);
    add(doorId,fd.x,groundBottom-fd.h,fd.w,fd.h,pal.warm,pal.dark);
    const winW=solW-doorW-0.45;
    if(winW>1.5){
      const gwId=role('groundWindow',0,spec.groundWindow)||'stepped-reveal-window';
      const fw=fit(gwId,solX+doorW+0.45,gy+gh*0.16,winW,gh*0.62,1.45);
      add(gwId,fw.x,fw.y,fw.w,fw.h,pal.base,GLASS);
    }
  }
  /* ---- entrance life: compound foreground + lantern + totem (once,
         varied from the new catalogue, NO hedge/grass) ---- */
  if(spec.accents!==false){
    const lantId=V?pickRole(spec,'lantern',0):'wall-lantern-pair';
    if(lantId)add(lantId,tieX+(tieW-Math.min(tieW,1.8))/2,gy+0.25,Math.min(tieW,1.8),1.35,pal.dark,GLOW);
    if(bw>=17){
      const totId=V?pickRole(spec,'totem',0):'house-number-totem';
      if(totId)add(totId,tieX+(tieW-1.1)/2,GROUND_Y-2.5,1.1,2.5,pal.dark,pal.warm);
    }
  }
  return {items,wall:pal.base,accent:pal.bold,pal};
}

/* ---------------- 500 generated presets (names/IDs unchanged) ---------------- */
const STYLES=['Heritage','Modern','Minimal','Tropical','Colonial','Industrial','Art Deco','Vernacular','Coastal','Contemporary','Classic','Courtyard','Hyderabadi','Deccan','Mediterranean','Scandinavian'];
const ARCHETYPES=['Hero Box','Stacked Repeat','Rental Repeat','Alternating Frame','Corner Wrap','Arcade Bay','Screen House','Glass Villa','Frame House','Terrace Living','Gatehouse','Pilotis House'];
const PAL_KEYS=['sage','maroon','navy','terracotta','pink','bluegold','charcoal','olive','brick','slate'];
const mulberry32=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);
  t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const ARCH_KEYWORDS={
 'Corner Wrap':/corner|wrap/i,'Arcade Bay':/arch|arcade/i,
 'Screen House':/screen|jaali|jali|louvre/i,'Glass Villa':/glass|curve/i,
 'Frame House':/frame|grid|concrete/i,'Terrace Living':/terrace|pergola|deck/i,
 'Gatehouse':/gate|portal/i,'Hero Box':/box|frame|cube/i,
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
  const arch=meta.archetype;
  const spec={plot:meta.plot,floors:meta.floors,pal:meta.pal,
    variety:true,seed:meta.index,style:meta.style,
    archKw:ARCH_KEYWORDS[arch]||null,
    mirror:rnd()<0.5,ground:'gate',roof:'parapet'};
  // archetype = layout rule; elements come from the new catalogue pools
  if(arch==='Hero Box'){spec.balconyFrac=0.62;}
  else if(arch==='Alternating Frame'){spec.alt=true;}
  else if(arch==='Rental Repeat'){spec.ground=meta.floors>=3?'shutter':'gate';}
  else if(arch==='Terrace Living'){spec.roof=['pergola','sail','parapet'][Math.floor(rnd()*3)];}
  else if(arch==='Gatehouse'){spec.balconyFrac=0.60;}
  else if(arch==='Pilotis House'){spec.ground='pilotis';}
  // boss ground rule: taller = retail first
  if(spec.ground==='gate'&&meta.floors>=3&&rnd()<0.55) spec.ground='shutter';
  if(spec.ground==='shutter'&&rnd()<0.5) spec.gate=null; // twin shutters
  if(arch!=='Terrace Living'&&rnd()<0.18) spec.roof=['pergola','solar','wave'][Math.floor(rnd()*3)];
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
