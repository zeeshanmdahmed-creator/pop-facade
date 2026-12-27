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
import {ELEMENTS_V10} from './catalog-v10.js?v=3.5';
import {ELEMENTS_V11} from './catalog-v11.js?v=3.5';
import {foliage,f} from '../depth/engine.js?v=3.5';
import {buildVariants} from './variants-v20.js?v=3.5';
import {handDrawnElements} from './handdrawn-engine.js?v=3.5';
import {BATCH1_A} from './handdrawn-batch1-a.js?v=3.5';
import {BATCH1_B} from './handdrawn-batch1-b.js?v=3.5';
import {BATCH1_C} from './handdrawn-batch1-c.js?v=3.5';
import {BATCH1_D} from './handdrawn-batch1-d.js?v=3.5';
import {BATCH2_A} from './handdrawn-batch2-a.js?v=3.5';
import {BATCH2_B} from './handdrawn-batch2-b.js?v=3.5';
import {BATCH2_C} from './handdrawn-batch2-c.js?v=3.5';
import {BATCH2_D} from './handdrawn-batch2-d.js?v=3.5';
import {BATCH2_E} from './handdrawn-batch2-e.js?v=3.5';
import {BATCH2_F} from './handdrawn-batch2-f.js?v=3.5';
import {BATCH2_G} from './handdrawn-batch2-g.js?v=3.5';
import {BATCH2_H} from './handdrawn-batch2-h.js?v=3.5';
import {BATCH3_A} from './handdrawn-batch3-a.js?v=3.5';
import {BATCH3_B} from './handdrawn-batch3-b.js?v=3.5';
import {BATCH3_C} from './handdrawn-batch3-c.js?v=3.5';
import {BATCH3_D} from './handdrawn-batch3-d.js?v=3.5';
import {BATCH3_E} from './handdrawn-batch3-e.js?v=3.5';
import {BATCH3_F} from './handdrawn-batch3-f.js?v=3.5';
import {BATCH3_G} from './handdrawn-batch3-g.js?v=3.5';
import {BATCH3_H} from './handdrawn-batch3-h.js?v=3.5';
import {BATCH4_A} from './handdrawn-batch4-a.js?v=3.5';
import {BATCH4_B} from './handdrawn-batch4-b.js?v=3.5';
import {BATCH4_C} from './handdrawn-batch4-c.js?v=3.5';
import {BATCH4_D} from './handdrawn-batch4-d.js?v=3.5';
import {BATCH4_E} from './handdrawn-batch4-e.js?v=3.5';
import {BATCH4_F} from './handdrawn-batch4-f.js?v=3.5';
import {BATCH4_G} from './handdrawn-batch4-g.js?v=3.5';
import {BATCH4_H} from './handdrawn-batch4-h.js?v=3.5';
import {BATCH5_A} from './handdrawn-batch5-a.js?v=3.5';
import {BATCH5_B} from './handdrawn-batch5-b.js?v=3.5';
import {BATCH5_C} from './handdrawn-batch5-c.js?v=3.5';
import {BATCH5_D} from './handdrawn-batch5-d.js?v=3.5';
import {BATCH5_E} from './handdrawn-batch5-e.js?v=3.5';
import {BATCH5_F} from './handdrawn-batch5-f.js?v=3.5';
import {BATCH5_G} from './handdrawn-batch5-g.js?v=3.5';
import {BATCH5_H} from './handdrawn-batch5-h.js?v=3.5';
import {BATCH6_A} from './handdrawn-batch6-a.js?v=3.5';
import {BATCH6_B} from './handdrawn-batch6-b.js?v=3.5';
import {BATCH6_C} from './handdrawn-batch6-c.js?v=3.5';
import {BATCH6_D} from './handdrawn-batch6-d.js?v=3.5';
import {BATCH6_E} from './handdrawn-batch6-e.js?v=3.5';
import {BATCH6_F} from './handdrawn-batch6-f.js?v=3.5';
import {BATCH6_G} from './handdrawn-batch6-g.js?v=3.5';
import {BATCH6_H} from './handdrawn-batch6-h.js?v=3.5';
import {BATCH7_A} from './handdrawn-batch7-a.js?v=3.5';
import {BATCH7_B} from './handdrawn-batch7-b.js?v=3.5';
import {BATCH7_C} from './handdrawn-batch7-c.js?v=3.5';
import {BATCH7_D} from './handdrawn-batch7-d.js?v=3.5';
import {BATCH7_E} from './handdrawn-batch7-e.js?v=3.5';
import {BATCH7_F} from './handdrawn-batch7-f.js?v=3.5';
import {BATCH7_G} from './handdrawn-batch7-g.js?v=3.5';
import {BATCH7_H} from './handdrawn-batch7-h.js?v=3.5';
import {BATCH8_A} from './handdrawn-batch8-a.js?v=3.5';
import {BATCH8_B} from './handdrawn-batch8-b.js?v=3.5';
import {BATCH8_C} from './handdrawn-batch8-c.js?v=3.5';
import {BATCH8_D} from './handdrawn-batch8-d.js?v=3.5';
import {BATCH8_E} from './handdrawn-batch8-e.js?v=3.5';
import {BATCH8_F} from './handdrawn-batch8-f.js?v=3.5';
import {BATCH8_G} from './handdrawn-batch8-g.js?v=3.5';
import {BATCH8_H} from './handdrawn-batch8-h.js?v=3.5';
import {BATCH9_A} from './handdrawn-batch9-a.js?v=3.5';
import {BATCH9_B} from './handdrawn-batch9-b.js?v=3.5';
import {BATCH9_C} from './handdrawn-batch9-c.js?v=3.5';
import {BATCH9_D} from './handdrawn-batch9-d.js?v=3.5';
import {BATCH9_E} from './handdrawn-batch9-e.js?v=3.5';
import {BATCH9_F} from './handdrawn-batch9-f.js?v=3.5';
import {BATCH9_G} from './handdrawn-batch9-g.js?v=3.5';
import {BATCH9_H} from './handdrawn-batch9-h.js?v=3.5';
import {BATCH10_A} from './handdrawn-batch10-a.js?v=3.5';
import {BATCH10_B} from './handdrawn-batch10-b.js?v=3.5';
import {BATCH10_C} from './handdrawn-batch10-c.js?v=3.5';
import {BATCH10_D} from './handdrawn-batch10-d.js?v=3.5';
import {BATCH10_E} from './handdrawn-batch10-e.js?v=3.5';
import {BATCH10_F} from './handdrawn-batch10-f.js?v=3.5';
import {BATCH10_G} from './handdrawn-batch10-g.js?v=3.5';
import {BATCH10_H} from './handdrawn-batch10-h.js?v=3.5';
import {BATCH11_A} from './handdrawn-batch11-a.js?v=3.5';
import {BATCH11_B} from './handdrawn-batch11-b.js?v=3.5';
import {BATCH11_C} from './handdrawn-batch11-c.js?v=3.5';
import {BATCH11_D} from './handdrawn-batch11-d.js?v=3.5';
import {BATCH11_E} from './handdrawn-batch11-e.js?v=3.5';
import {BATCH11_F} from './handdrawn-batch11-f.js?v=3.5';
import {BATCH11_G} from './handdrawn-batch11-g.js?v=3.5';
import {BATCH11_H} from './handdrawn-batch11-h.js?v=3.5';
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
export const ORIGINAL_BASES=[...base.map(withDyn),...ELEMENTS_V10,...ELEMENTS_V11];
/* v2.4 Batch 1: individually authored hand-drawn definitions, NO grass.
   Zeeshan rejected parametric variants — these replace them batch by batch
   toward 5,000 hand-drawn. Honest counts exported for the UI. */
export const BATCH1_ELEMENTS=handDrawnElements(
  [...BATCH1_A,...BATCH1_B,...BATCH1_C,...BATCH1_D],'Batch 1');
export const BATCH2_ELEMENTS=handDrawnElements(
  [...BATCH2_A, ...BATCH2_B, ...BATCH2_C, ...BATCH2_D, ...BATCH2_E, ...BATCH2_F, ...BATCH2_G, ...BATCH2_H],'Batch 2');
export const BATCH3_ELEMENTS=handDrawnElements(
  [...BATCH3_A, ...BATCH3_B, ...BATCH3_C, ...BATCH3_D, ...BATCH3_E, ...BATCH3_F, ...BATCH3_G, ...BATCH3_H],'Batch 3');
export const BATCH4_ELEMENTS=handDrawnElements(
  [...BATCH4_A, ...BATCH4_B, ...BATCH4_C, ...BATCH4_D, ...BATCH4_E, ...BATCH4_F, ...BATCH4_G, ...BATCH4_H],'Batch 4');
export const BATCH5_ELEMENTS=handDrawnElements(
  [...BATCH5_A, ...BATCH5_B, ...BATCH5_C, ...BATCH5_D, ...BATCH5_E, ...BATCH5_F, ...BATCH5_G, ...BATCH5_H],'Batch 5');
export const BATCH6_ELEMENTS=handDrawnElements(
  [...BATCH6_A, ...BATCH6_B, ...BATCH6_C, ...BATCH6_D, ...BATCH6_E, ...BATCH6_F, ...BATCH6_G, ...BATCH6_H],'Batch 6');
export const BATCH7_ELEMENTS=handDrawnElements(
  [...BATCH7_A, ...BATCH7_B, ...BATCH7_C, ...BATCH7_D, ...BATCH7_E, ...BATCH7_F, ...BATCH7_G, ...BATCH7_H],'Batch 7');
export const BATCH8_ELEMENTS=handDrawnElements(
  [...BATCH8_A, ...BATCH8_B, ...BATCH8_C, ...BATCH8_D, ...BATCH8_E, ...BATCH8_F, ...BATCH8_G, ...BATCH8_H],'Batch 8');
export const BATCH9_ELEMENTS=handDrawnElements(
  [...BATCH9_A, ...BATCH9_B, ...BATCH9_C, ...BATCH9_D, ...BATCH9_E, ...BATCH9_F, ...BATCH9_G, ...BATCH9_H],'Batch 9');
export const BATCH10_ELEMENTS=handDrawnElements(
  [...BATCH10_A, ...BATCH10_B, ...BATCH10_C, ...BATCH10_D, ...BATCH10_E, ...BATCH10_F, ...BATCH10_G, ...BATCH10_H],'Batch 10');
export const BATCH11_ELEMENTS=handDrawnElements(
  [...BATCH11_A, ...BATCH11_B, ...BATCH11_C, ...BATCH11_D, ...BATCH11_E, ...BATCH11_F, ...BATCH11_G, ...BATCH11_H],'Batch 11');
export const BASE_ELEMENTS=[...ORIGINAL_BASES,...BATCH1_ELEMENTS,...BATCH2_ELEMENTS,...BATCH3_ELEMENTS,...BATCH4_ELEMENTS,...BATCH5_ELEMENTS,...BATCH6_ELEMENTS,...BATCH7_ELEMENTS,...BATCH8_ELEMENTS,...BATCH9_ELEMENTS,...BATCH10_ELEMENTS,...BATCH11_ELEMENTS];
// v2.4: 107 originals + Batch 1 hand-drawn + remaining parametric = 5,000.
// Variants are generated from the ORIGINAL 107 only and sliced, so every
// surviving variant keeps its exact v2.0-v2.3 id (saved projects safe);
// the last variants in the old queue are the ones retired by Batch 1.
export const VARIANTS=buildVariants(ORIGINAL_BASES,4893)
  .slice(0,5000-BASE_ELEMENTS.length);
export const HAND_DRAWN_COUNT=BASE_ELEMENTS.length;
export const PARAMETRIC_COUNT=VARIANTS.length;
export const BATCH1_COUNT=BATCH1_ELEMENTS.length;
export const ELEMENTS=[...BASE_ELEMENTS,...VARIANTS];
export const byId = Object.fromEntries(ELEMENTS.map(e=>[e.id,e]));
// v2.2: category order copied exactly from Facade Studio Pro
// (Windows, Doors, Gates & Compound, Balconies, Railings & Parapet,
// Cladding & Panels, Roof & Terrace, Structural & Projections, Extras),
// with PopFacade's own Signature last. Organisation only — no Facade
// element designs, names or artwork copied.
const CAT_ORDER=['Windows','Doors','Gates & Compound','Balconies','Railings & Parapet','Cladding & Panels','Roof & Terrace','Structural & Projections','Extras','Signature'];
export const CATEGORIES = CAT_ORDER.filter(c=>ELEMENTS.some(e=>e.cat===c));

export const BATCH2_COUNT=BATCH2_ELEMENTS.length;

export const BATCH3_COUNT=BATCH3_ELEMENTS.length;


export const BATCH4_COUNT=BATCH4_ELEMENTS.length;

export const BATCH5_COUNT=BATCH5_ELEMENTS.length;

export const BATCH6_COUNT=BATCH6_ELEMENTS.length;

export const BATCH7_COUNT=BATCH7_ELEMENTS.length;

export const BATCH8_COUNT=BATCH8_ELEMENTS.length;

export const BATCH9_COUNT=BATCH9_ELEMENTS.length;

export const BATCH10_COUNT=BATCH10_ELEMENTS.length;

export const BATCH11_COUNT=BATCH11_ELEMENTS.length;
export const LATEST_BATCH_LABEL='Batch 11';
export const LATEST_BATCH_COUNT=BATCH11_COUNT;
