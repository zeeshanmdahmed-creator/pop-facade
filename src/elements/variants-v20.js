// PopFacade v2.0 — parametric variant engine (honest label).
// 107 hand-built base elements x style/material/pattern/profile/colourway
// parameters = 4,893 catalogue variants; 5,000 total entries. Variants are
// NOT 5,000 hand-drawn artworks: each reuses its base true-depth drawing
// with a visibly different trim system (pattern band, side pilasters,
// profile frame, corner motifs), material palette, depth, size, dynamic
// default and start state. Every variant keeps ◆ stretch / ▶ visibility /
// ⇋ flip / ▦ array grips + front/accent colours via the app.
import {f,shade,mute,ink,INK} from '../depth/engine.js?v=3.5';

export const VARIANT_STYLES=['Heritage','Modern','Minimal','Tropical','Colonial','Industrial','Art Deco','Vernacular','Coastal','Contemporary','Classic','Neo-Classical','Rustic','Urban','Courtyard','Hyderabadi','Deccan','Mediterranean','Scandinavian','Brutalist'];
export const VARIANT_MATERIALS=[
 ['Teak','#8a5a33'],['Walnut','#5a3a24'],['Stone','#c9b393'],['Brick','#a85f36'],['Terracotta','#b56545'],
 ['Corten','#9a5a36'],['Concrete','#b9bcc0'],['Charcoal ACP','#3a3f46'],['Marble','#e8e2d4'],['Granite','#6e6a63'],
 ['Sandstone','#d3b98a'],['Sage','#8aa382'],['Maroon','#7a2e35'],['Navy','#24406e'],['Ivory','#f2ead9'],
 ['Copper','#b87333'],['Brass','#c9a86a'],['Slate','#5a6a72'],['Olive','#6f7a4a'],['Clay','#c08552']];
export const VARIANT_PATTERNS=['Grid','Diagonal','Chevron','Diamond','Perforated','Vertical Slat','Horizontal Band','Checker','Arch Repeat','X-Cross','Wave','Groove','Fluted','Jaali','Lattice','Stripe'];
export const VARIANT_PROFILES=['Deep Frame','Shadow Gap','Stepped','Bevelled','Finned','Recessed','Proud Band','Double Frame','Pilaster','Cornice'];
// Curated aesthetic palettes only: [base tone, accent, material name].
// No random colour clashes — every combo is a designed pairing.
const PALETTES=[
 ['#f2ecdd','#8a5a33','Teak'],['#f6efe0','#7a2e35','Maroon'],['#ffffff','#24406e','Navy'],
 ['#f4e8d4','#b56545','Terracotta'],['#e8dcc2','#a85f36','Brick'],['#f2ecdd','#8aa382','Sage'],
 ['#ffffff','#3a3f46','Charcoal ACP'],['#f0e6d0','#c9b393','Stone'],['#f6efe0','#5a3a24','Walnut'],
 ['#eef2f4','#5a6a72','Slate'],['#f4e8d4','#9a5a36','Corten'],['#ffffff','#c9a86a','Brass'],
 ['#f2ecdd','#b87333','Copper'],['#e8dcc2','#6f7a4a','Olive'],['#f6efe0','#d3b98a','Sandstone'],
 ['#ffffff','#b9bcc0','Concrete'],['#f0e6d0','#6e6a63','Granite'],['#f4e8d4','#c08552','Clay'],
 ['#f2ecdd','#7a4a2c','Teak'],['#ffffff','#8a5a33','Teak'],['#f6efe0','#24406e','Navy'],
 ['#e8dcc2','#7a2e35','Maroon'],['#f2ecdd','#3a3f46','Charcoal ACP'],['#ffffff','#8aa382','Sage']];
// Style-coherent pattern/profile sets (rejects ugly random combos)
const STYLE_SETS={
 'Heritage':[['Arch Repeat','Jaali','Diamond','Lattice'],['Deep Frame','Cornice','Pilaster']],
 'Modern':[['Grid','Vertical Slat','Groove','Stripe'],['Shadow Gap','Proud Band','Double Frame']],
 'Minimal':[['Groove','Horizontal Band','Grid'],['Shadow Gap','Recessed','Proud Band']],
 'Tropical':[['Vertical Slat','Jaali','Wave'],['Finned','Pilaster','Deep Frame']],
 'Colonial':[['Arch Repeat','Lattice','Grid'],['Cornice','Pilaster','Deep Frame']],
 'Industrial':[['Perforated','Grid','Diagonal'],['Shadow Gap','Proud Band','Finned']],
 'Art Deco':[['Chevron','Diamond','Wave','Stripe'],['Stepped','Double Frame','Deep Frame']],
 'Vernacular':[['Jaali','Checker','Arch Repeat'],['Deep Frame','Pilaster','Cornice']],
 'Coastal':[['Horizontal Band','Wave','Vertical Slat'],['Proud Band','Shadow Gap','Bevelled']],
 'Contemporary':[['Fluted','Groove','Vertical Slat','Grid'],['Double Frame','Shadow Gap','Proud Band']],
 'Classic':[['Diamond','Arch Repeat','Grid'],['Cornice','Pilaster','Deep Frame']],
 'Neo-Classical':[['Fluted','Arch Repeat','Diamond'],['Pilaster','Cornice','Stepped']],
 'Rustic':[['Checker','Lattice','Diagonal'],['Deep Frame','Pilaster','Bevelled']],
 'Urban':[['Grid','Perforated','Stripe'],['Shadow Gap','Finned','Proud Band']],
 'Courtyard':[['Jaali','Arch Repeat','Checker'],['Deep Frame','Pilaster','Recessed']],
 'Hyderabadi':[['Jaali','Arch Repeat','Diamond','X-Cross'],['Deep Frame','Cornice','Pilaster']],
 'Deccan':[['Jaali','Checker','Arch Repeat'],['Pilaster','Deep Frame','Stepped']],
 'Mediterranean':[['Arch Repeat','Wave','Checker'],['Bevelled','Cornice','Deep Frame']],
 'Scandinavian':[['Vertical Slat','Grid','Groove'],['Shadow Gap','Recessed','Proud Band']],
 'Brutalist':[['Grid','Groove','Diagonal'],['Recessed','Shadow Gap','Proud Band']]};
const CAT_WEIGHT={'Windows':1.7,'Doors':1.7,'Balconies':1.7};
const rnd=(seed,i)=>{const v=Math.sin(seed*127.1+i*311.7)*43758.5453;return v-Math.floor(v);};
const pick=(arr,seed,i)=>arr[Math.floor(rnd(seed,i)*arr.length)%arr.length];

const R=(x,y,w,h,fill,op=1,rx=0)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}" opacity="${op}"/>`;
const L=(x1,y1,x2,y2,c,sw=.05,op=1)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${sw}" opacity="${op}"/>`;
const C=(cx,cy,r,fill,op=1)=>`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" opacity="${op}"/>`;
const P=(pts,fill,op=1)=>`<polygon points="${pts.map(q=>f(q[0])+','+f(q[1])).join(' ')}" fill="${fill}" opacity="${op}"/>`;

// Pattern motif strip inside a band rect (x,y,w,h), colour c on transparent.
function motif(pattern,x,y,w,h,c,seed){
  let s='';const n=Math.max(2,Math.min(24,Math.round(w/Math.max(.45,h*.9))));
  const cw=w/n;
  for(let i=0;i<n;i++){const cx=x+cw*(i+.5),cy=y+h/2,r=Math.min(cw,h)*.34;
    if(pattern==='Diamond')s+=P([[cx,cy-r],[cx+r,cy],[cx,cy+r],[cx-r,cy]],c,.9);
    else if(pattern==='Perforated'||pattern==='Jaali')s+=C(cx,cy,r*.62,shade(c,-.35)) +C(cx,cy,r*.30,'#f8f2e1',.85);
    else if(pattern==='Checker')s+=R(x+cw*i+.03,y+.03,cw-.06,h-.06,i%2?c:shade(c,.55),.9);
    else if(pattern==='Chevron')s+=`<path d="M${f(cx-r)},${f(cy+r*.7)} L${f(cx)},${f(cy-r*.7)} L${f(cx+r)},${f(cy+r*.7)}" fill="none" stroke="${c}" stroke-width=".09"/>`;
    else if(pattern==='X-Cross')s+=L(cx-r,cy-r*.8,cx+r,cy+r*.8,c,.075)+L(cx+r,cy-r*.8,cx-r,cy+r*.8,c,.075);
    else if(pattern==='Arch Repeat')s+=`<path d="M${f(cx-r)},${f(y+h-.06)} L${f(cx-r)},${f(cy)} A${f(r)},${f(r)} 0 0 1 ${f(cx+r)},${f(cy)} L${f(cx+r)},${f(y+h-.06)} Z" fill="${c}" opacity=".85"/>`;
    else if(pattern==='Wave')s+=`<path d="M${f(x+cw*i)},${f(cy)} q${f(cw/4)},${f(-h*.42)} ${f(cw/2)},0 q${f(cw/4)},${f(h*.42)} ${f(cw/2)},0" fill="none" stroke="${c}" stroke-width=".085"/>`;
    else if(pattern==='Diagonal')s+=L(x+cw*i,y+h,x+cw*(i+1),y,c,.08);
    else if(pattern==='Vertical Slat'||pattern==='Fluted')s+=R(cx-cw*.16,y+.04,cw*.32,h-.08,c,.92)+L(cx,y+.04,cx,y+h-.04,shade(c,-.4),.03,.7);
    else if(pattern==='Horizontal Band'||pattern==='Stripe')s+=R(x+cw*i+.02,cy-h*.14,cw-.04,h*.28,c,.9);
    else if(pattern==='Groove')s+=L(cx,y+.05,cx,y+h-.05,shade(c,-.45),.07)+L(cx+.07,y+.05,cx+.07,y+h-.05,'#ffffff',.035,.65);
    else if(pattern==='Lattice')s+=L(x+cw*i,y,x+cw*(i+1),y+h,c,.055)+L(x+cw*(i+1),y,x+cw*i,y+h,c,.055);
    else s+=R(x+cw*i+.04,y+.04,cw-.08,h-.08,'none')+ink(x+cw*i+.04,y+.04,cw-.08,h-.08,.04); // Grid
  }
  return s;
}

// Trim overlay: profile frame + pattern bands + pilasters + corner motifs.
// Uses the placed element's live c1/c2 so colour controls + colourways work.
function trim(p,v){
  const{x,y,w,h}=p,c=mute(p.c2||v.matHex,.14),band=Math.min(.62,Math.max(.34,h*.075));
  let s='';
  // profile frame (outside the base box, reads as designed surround)
  if(v.profile==='Deep Frame'||v.profile==='Double Frame'){
    s+=R(x-.30,y-.30,w+.60,.30,shade(c,-.08))+R(x-.30,y+h,w+.60,.30,shade(c,-.22))
      +R(x-.30,y,.30,h,shade(c,.10))+R(x+w,y,.30,h,shade(c,-.30))
      +ink(x-.30,y-.30,w+.60,h+.60,.06);
    if(v.profile==='Double Frame')s+=ink(x-.52,y-.52,w+1.04,h+1.04,.045);
  }else if(v.profile==='Shadow Gap'){
    s+=R(x-.22,y-.22,w+.44,h+.44,'#3c3a36',.28)+ink(x-.22,y-.22,w+.44,h+.44,.05);
  }else if(v.profile==='Stepped'){
    s+=R(x-.24,y-.24,w+.48,.24,shade(c,.18))+R(x-.44,y-.48,w+.88,.24,shade(c,-.05))
      +R(x-.24,y+h,w+.48,.24,shade(c,-.25))+ink(x-.44,y-.48,w+.88,.24,.05);
  }else if(v.profile==='Cornice'){
    s+=R(x-.42,y-.52,w+.84,.34,shade(c,-.12))+R(x-.42,y-.52,w+.84,.11,shade(c,.40),.85)
      +ink(x-.42,y-.52,w+.84,.34,.055)+R(x-.2,y+h,w+.4,.24,shade(c,-.28));
  }else if(v.profile==='Bevelled'){
    s+=P([[x-.3,y],[x,y-.3],[x+w,y-.3],[x+w+.3,y],[x+w+.3,y+h],[x+w,y+h+.3],[x,y+h+.3],[x-.3,y+h]],'none')
      +`<polygon points="${f(x-.3)},${f(y)} ${f(x)},${f(y-.3)} ${f(x+w)},${f(y-.3)} ${f(x+w+.3)},${f(y)} ${f(x+w+.3)},${f(y+h)} ${f(x+w)},${f(y+h+.3)} ${f(x)},${f(y+h+.3)} ${f(x-.3)},${f(y+h)}" fill="none" stroke="${shade(c,-.2)}" stroke-width=".16"/>`;
  }else if(v.profile==='Recessed'){
    s+=ink(x-.34,y-.34,w+.68,h+.68,.09)+ink(x-.18,y-.18,w+.36,h+.36,.04);
  }else if(v.profile==='Proud Band'){
    s+=R(x-.18,y-.42,w+.36,.42,shade(c,-.05))+R(x-.18,y-.42,w+.36,.13,shade(c,.42),.85)+ink(x-.18,y-.42,w+.36,.42,.055);
  }
  // pattern band top (inside top edge) + bottom plinth band
  s+=R(x,y,w,band,shade(p.c1||'#f2ecdd',-.06),.92)+motif(v.pattern,x+.06,y+.05,w-.12,band-.10,c,v.seed)
    +L(x,y+band,x+w,y+band,INK,.045,.8);
  s+=R(x,y+h-band,w,band,shade(c,-.14),.95)+motif(v.pattern,x+.06,y+h-band+.05,w-.12,band-.10,shade(c,.45),v.seed+9)
    +L(x,y+h-band,x+w,y+h-band,INK,.045,.8);
  // side pilasters / fins
  if(v.profile==='Pilaster'||v.profile==='Finned'){
    const pw=Math.min(.55,Math.max(.30,w*.07));
    const fins=v.profile==='Finned'?3:1;
    for(let i=0;i<fins;i++){
      s+=R(x-pw-i*.30,y+band,pw,h-2*band,shade(c,i*.08-.05))+R(x-pw-i*.30,y+band,pw*.36,h-2*band,shade(c,.38),.8);
      s+=R(x+w+i*.30,y+band,pw,h-2*band,shade(c,-.22-i*.06));
    }
    s+=R(x-pw-(fins-1)*.30-.08,y+band-.22,pw+.16,.22,shade(c,-.18))
      +R(x+w+(fins-1)*.30-.08,y+band-.22,pw+.16,.22,shade(c,-.30));
  }
  // corner rosettes
  const rr=Math.min(.30,band*.48);
  [[x+.34,y+band+.34],[x+w-.34,y+band+.34],[x+.34,y+h-band-.34],[x+w-.34,y+h-band-.34]]
    .forEach(([cx,cy])=>{s+=C(cx,cy,rr,shade(c,-.10))+C(cx,cy,rr*.55,shade(c,.45))+C(cx,cy,rr*.24,shade(c,-.35));});
  return s;
}

export function buildVariants(bases,totalVariants){
  // Weighted allocation: Doors / Windows / Balconies prominent (like a
  // facade catalogue), every other category still well covered.
  const weights=bases.map(b=>CAT_WEIGHT[b.cat]||1);
  const wsum=weights.reduce((a,b)=>a+b,0);
  const counts=weights.map(w=>Math.floor(totalVariants*w/wsum));
  let left=totalVariants-counts.reduce((a,b)=>a+b,0);
  const order=bases.map((b,i)=>i).sort((a,b)=>
    (totalVariants*weights[b]/wsum-counts[b])-(totalVariants*weights[a]/wsum-counts[a]));
  for(let k=0;left>0;k=(k+1)%order.length){counts[order[k]]++;left--;}
  const queue=[]; // interleave so early library pages mix categories
  let added=true;
  while(added){added=false;
    for(let i=0;i<bases.length;i++)if(counts[i]>0){queue.push(bases[i]);counts[i]--;added=true;}}
  const out=[];
  for(let i=0;i<totalVariants;i++){
    const base=queue[i];
    const seed=i+1;
    const style=pick(VARIANT_STYLES,seed,1);
    const pal=pick(PALETTES,seed,2);
    const set=STYLE_SETS[style];
    const pattern=pick(set[0],seed,3), profile=pick(set[1],seed,4);
    const c1=pal[0], c2=pal[1], matName=pal[2];
    const code='V'+String(i+1).padStart(4,'0');
    const v={seed,style,material:matName,matHex:c2,pattern,profile};
    const dyn=(base.dyn||[]).map(pr=>{
      const span=pr.max-pr.min;
      const def=Math.min(pr.max,Math.max(pr.min,
        Math.round((pr.min+span*rnd(seed,6))/ (pr.step||1))*(pr.step||1)));
      return {...pr,def:Math.round(def*100)/100};});
    const states=base.states?.length?base.states.map((_,k)=>base.states[(k+Math.floor(rnd(seed,7)*base.states.length))%base.states.length]):base.states;
    const wScale=.92+rnd(seed,8)*.18, hScale=.94+rnd(seed,9)*.14;
    out.push({
      id:`var-${code.toLowerCase()}-${base.id}`,
      name:`${style} ${matName} ${base.name} · ${pattern} ${code}`,
      cat:base.cat, variant:true, baseId:base.id, code,
      style, material:matName, pattern, profile,
      w:Math.round(base.w*wScale*100)/100, h:Math.round(base.h*hScale*100)/100,
      depth:Math.max(2,Math.round(base.depth*(.8+rnd(seed,10)*.55))),
      c1, c2, dyn, states,
      draw:p=>base.draw(p)+trim(p,v),
    });
  }
  return out;
}
