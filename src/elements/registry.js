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
export const ELEMENTS = [portal,stepped,brow,tray,finRail,loggia,finScreen,folded,stone,corner,pivot,ribbon,pergola,planter,parapet]
  .map(m=>({...m.meta, draw:m.draw}));
export const byId = Object.fromEntries(ELEMENTS.map(e=>[e.id,e]));
export const CATEGORIES = [...new Set(ELEMENTS.map(e=>e.cat))];
