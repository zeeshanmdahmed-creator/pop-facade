import * as portal from './portal-recess-bay.js';
import * as stepped from './stepped-reveal-window.js';
import * as brow from './floating-slab-brow.js';
import * as tray from './tray-balcony.js';
import * as finRail from './glass-fin-railing.js';
import * as loggia from './screened-loggia.js';
import * as finScreen from './deep-fin-screen.js';
import * as folded from './folded-plate-cladding.js';
import * as stone from './shadow-gap-stone-field.js';
import * as corner from './corner-wrap-window.js';
import * as pivot from './pivot-entry-portal.js';
import * as ribbon from './ribbon-window-deep-mullions.js';
import * as pergola from './pergola-raft.js';
import * as planter from './planter-lip-cascading-green.js';
import * as parapet from './parapet-cap-light-slot.js';
import * as origami from './origami-fold-facade.js';
import * as waveRibbon from './wave-ribbon-balcony.js';
import * as mashrabiya from './mashrabiya-geometric-screen.js';
import * as cubeRoom from './cantilevered-cube-room.js';
import * as spiral from './spiral-stair-tower.js';
import * as treePorch from './tree-trunk-column-porch.js';
import * as moonGate from './moon-gate-portal.js';
import * as kinetic from './kinetic-fin-wall.js';
import * as terraced from './terraced-step-balcony.js';
import * as ringWin from './floating-ring-window.js';
import * as zigzag from './zigzag-brick-weave.js';
import * as waterfall from './glass-waterfall-corner.js';
import * as sunFan from './sun-path-louvre-fan.js';
import * as courtyard from './courtyard-void-frame.js';
import * as waveParapet from './sculpted-wave-parapet.js';
import {ELEMENTS_V10} from './catalog-v10.js?v=2.3';
import {ELEMENTS_V11} from './catalog-v11.js?v=2.3';
import {foliage,f} from '../depth/engine.js?v=2.3';
import {buildVariants} from './variants-v20.js?v=2.3';
const base=[portal,stepped,brow,tray,finRail,loggia,finScreen,folded,stone,corner,pivot,ribbon,pergola,planter,parapet,
  origami,waveRibbon,mashrabiya,cubeRoom,spiral,treePorch,moonGate,kinetic,terraced,ringWin,zigzag,waterfall,sunFan,courtyard,waveParapet]
  .map(m=>({...m.meta, draw:m.draw}));
// Original 15 gain dynamic-block behaviour too: detail-density stretch grip +
// Standard/Lit/Planted visibility states (overlay), flip + array via app.
const withDyn=e=>e.dyn?e:{...e,
  dyn:[{key:'detail',label:'Detail density',min:0,max:12,step:1,def:4}],
  states:['Standard','Lit','Planted'],
  draw:p=>{let s=e.draw(p);const n=Math.round(p.dyn?.detail??4);
    for(let i=0;i<n;i++){const lx=p.x+p.w*(i+.5)/Math.max(1,n);
      s+=`<line x1="${f(lx)}" y1="${f(p.y+p.h-.55)}" x2="${f(lx)}" y2="${f(p.y+p.h-.18)}" stroke="#23211e" stroke-width=".045" opacity=".55"/>`;}
    if(p.state==='Lit')for(let i=0;i<3;i++){const cx=p.x+p.w*(i+.5)/3;
      s+=`<circle cx="${f(cx)}" cy="${f(p.y+.55)}" r=".42" fill="#ffe2ae" opacity=".35"/><circle cx="${f(cx)}" cy="${f(p.y+.55)}" r=".11" fill="#fff3cf"/>`;}
    if(p.state==='Planted')s+=foliage(p.x+.3,p.y+p.h-1.05,p.w-.6,.85,'#6f9163',107,.75);
    return s;}};
export const BASE_ELEMENTS=[...base.map(withDyn),...ELEMENTS_V10,...ELEMENTS_V11];
// v2.0: 107 hand-built originals + 4,893 parametric variants = 5,000.
// Nothing copied from Facade Studio Pro; categories mirror a facade
// catalogue (Windows/Doors/Balconies prominent) with original artwork.
export const VARIANTS=buildVariants(BASE_ELEMENTS,5000-BASE_ELEMENTS.length);
export const ELEMENTS=[...BASE_ELEMENTS,...VARIANTS];
export const byId = Object.fromEntries(ELEMENTS.map(e=>[e.id,e]));
// v2.2: category order copied exactly from Facade Studio Pro
// (Windows, Doors, Gates & Compound, Balconies, Railings & Parapet,
// Cladding & Panels, Roof & Terrace, Structural & Projections, Extras),
// with PopFacade's own Signature last. Organisation only — no Facade
// element designs, names or artwork copied.
const CAT_ORDER=['Windows','Doors','Gates & Compound','Balconies','Railings & Parapet','Cladding & Panels','Roof & Terrace','Structural & Projections','Extras','Signature'];
export const CATEGORIES = CAT_ORDER.filter(c=>ELEMENTS.some(e=>e.cat===c));
