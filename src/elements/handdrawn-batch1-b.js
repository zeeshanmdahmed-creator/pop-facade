// PopFacade hand-drawn Batch 1B — 34 Balconies + 13 Railings & Parapet
// + 13 Roof & Terrace. Every definition individually authored: literal
// geometry, unique composition/silhouette, no loops, no recolours,
// no greenery of any kind. Rendered by handdrawn-engine.js.
export const BATCH1_B=[
// ───────────────────────── BALCONIES (34) ─────────────────────────
{id:'chamfered-corner-balcony',name:'Chamfered Corner Balcony',cat:'Balconies',w:11,h:6.5,depth:48,c1:'#f2ecdd',c2:'#8a5a33',dyn:[{key:'detail',label:'Rail ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['D',.08,.06,.84,.78,2],['G',.18,.16,.38,.62],['G',.60,.16,.24,.62],
 ['P',[[.04,.62],[.72,.62],[.96,.80],[.96,.94],[.04,.94]],1],
 ['L',.04,.62,.72,.62,'b',.09],['L',.72,.62,.96,.80,'b',.09],
 ['R',.04,.88,.92,.06,'2d'],['T',.10,.66,.56,.20,'k'],['W',.50,.12,.05]]},
{id:'drum-front-balcony',name:'Drum Front Balcony',cat:'Balconies',w:10,h:6,depth:54,c1:'#efe3cf',c2:'#7a2e35',dyn:[{key:'detail',label:'Drum ribs',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['D',.14,.04,.72,.70,'2d'],['A',.30,.12,.40,.58,'gd'],
 ['E',.50,.78,.46,.17,1],['R',.04,.74,.92,.10,1],['E',.50,.84,.46,.13,'1d'],
 ['L',.04,.74,.96,.74,'b',.08],['T',.12,.76,.76,.10,'2d'],
 ['C',.50,.30,.045,'b'],['R',.10,.90,.80,.05,'k']]},
{id:'stepped-plinth-balcony',name:'Stepped Plinth Balcony',cat:'Balconies',w:12,h:7,depth:44,c1:'#e8dcc4',c2:'#24406e',dyn:[{key:'detail',label:'Step ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['B',.02,.02,.96,.16,1],['D',.10,.20,.80,.52,2],['G',.20,.26,.60,.44],
 ['B',.00,.72,1,.10,'1l'],['B',.06,.82,.88,.09,1],['B',.13,.91,.74,.08,'1d'],
 ['G',.08,.52,.84,.20],['L',.08,.52,.92,.52,'m',.07],['T',.16,.54,.68,.16,'n'],
 ['W',.28,.24,.04],['W',.72,.24,.04]]},
{id:'twin-pier-balcony',name:'Twin Pier Balcony',cat:'Balconies',w:11,h:7.5,depth:50,c1:'#f4ead8',c2:'#a15c3b',dyn:[{key:'detail',label:'Pier grooves',min:0,max:12,step:1,def:4}],states:['Standard','Lit'],parts:[
 ['B',.03,.03,.15,.94,1],['B',.82,.03,.15,.94,1],['B',.03,.03,.94,.13,'1l'],
 ['D',.20,.18,.60,.58,2],['G',.27,.24,.46,.50],
 ['H',.03,.78,.94,.19,'stone','s'],['L',.03,.78,.97,.78,'b',.08],
 ['T',.05,.10,.11,.60,'2d'],['R',.84,.10,.11,.05,'b'],['W',.50,.20,.05]]},
{id:'architrave-balcony',name:'Architrave Balcony',cat:'Balconies',w:9,h:7,depth:42,c1:'#f6f1e6',c2:'#5d4a36',dyn:[{key:'detail',label:'Frieze ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['B',.04,.02,.92,.12,1],['R',.04,.14,.92,.06,'2l'],['T',.10,.035,.80,.09,'2d'],
 ['B',.06,.20,.10,.62,1],['B',.84,.20,.10,.62,1],['D',.18,.22,.64,.54,'2d'],
 ['G',.26,.28,.48,.46],['B',.02,.82,.96,.12,1],['G',.16,.58,.68,.24],
 ['L',.16,.58,.84,.58,'b',.07]]},
{id:'finned-side-balcony',name:'Finned Side Balcony',cat:'Balconies',w:10,h:6.5,depth:46,c1:'#ece2d0',c2:'#3c4450',dyn:[{key:'detail',label:'Fin ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['D',.22,.06,.70,.72,'2d'],['G',.32,.14,.50,.58],
 ['S',.02,.06,.16,.88,5,'v',2],['B',.02,.86,.96,.11,1],
 ['G',.20,.56,.72,.30],['L',.20,.56,.92,.56,'m',.07],
 ['T',.24,.60,.64,.22,'k'],['R',.86,.06,.10,.50,'2l'],['W',.57,.11,.045]]},
{id:'cantilever-slab-balcony',name:'Cantilever Slab Balcony',cat:'Balconies',w:13,h:5.5,depth:58,c1:'#f2ecdd',c2:'#8c6a4a',dyn:[{key:'detail',label:'Slab ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['D',.16,.04,.68,.66,2],['G',.24,.10,.52,.56],
 ['P',[[.02,.72],[.98,.72],[.90,.90],[.10,.90]],1],
 ['L',.02,.72,.98,.72,'k',.06],['G',.06,.40,.88,.32],
 ['L',.06,.40,.94,.40,'b',.08],['T',.12,.76,.76,.10,'2d'],
 ['P',[[.30,.90],[.44,.90],[.50,1],[.36,1]],'1d'],
 ['P',[[.58,.90],[.72,.90],[.66,1],[.52,1]],'1d']]},
{id:'bay-window-balcony',name:'Bay Window Balcony',cat:'Balconies',w:11,h:7,depth:52,c1:'#f0e6d2',c2:'#6e4a2f',dyn:[{key:'detail',label:'Bay ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['P',[[.18,.04],[.82,.04],[.96,.22],[.96,.78],[.82,.96],[.18,.96],[.04,.78],[.04,.22]],1],
 ['G',.28,.16,.44,.52],['P',[[.08,.26],[.24,.16],[.24,.68],[.08,.74]],'g'],
 ['P',[[.92,.26],[.76,.16],[.76,.68],[.92,.74]],'g'],
 ['R',.20,.74,.60,.14,2],['L',.20,.74,.80,.74,'b',.07],
 ['T',.26,.78,.48,.08,'c'],['R',.14,.90,.72,.05,'2d'],['W',.50,.11,.04]]},
{id:'recessed-arch-balcony',name:'Recessed Arch Balcony',cat:'Balconies',w:9,h:8,depth:56,c1:'#f4ead8',c2:'#9c4a32',dyn:[{key:'detail',label:'Arch ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.02,.02,.96,.96,1],['A',.16,.10,.68,.76,'2d'],['A',.24,.18,.52,.62,'gd'],
 ['L',.50,.18,.50,.80,'b',.06],['H',.16,.72,.68,.14,'brick','t'],
 ['T',.22,.75,.56,.09,'c'],['R',.02,.92,.96,.06,'1d'],
 ['C',.50,.13,.04,'b'],['W',.50,.30,.06]]},
{id:'slatted-screen-balcony',name:'Slatted Screen Balcony',cat:'Balconies',w:12,h:6.5,depth:44,c1:'#e9dfca',c2:'#7c5230',dyn:[{key:'detail',label:'Screen ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['D',.06,.05,.88,.68,'2d'],['G',.16,.12,.68,.54],
 ['S',.04,.48,.92,.38,11,'v',2],['B',.02,.86,.96,.10,1],
 ['L',.04,.48,.96,.48,'2d',.09],['T',.10,.52,.80,.30,'c'],
 ['R',.06,.05,.88,.05,'b'],['W',.30,.10,.04],['W',.70,.10,.04]]},
{id:'brass-rail-balcony',name:'Brass Rail Balcony',cat:'Balconies',w:10,h:6,depth:40,c1:'#f6f1e6',c2:'#24406e',dyn:[{key:'detail',label:'Baluster ticks',min:0,max:12,step:1,def:10}],states:['Standard','Lit'],parts:[
 ['D',.10,.05,.80,.70,2],['G',.20,.12,.60,.56],
 ['B',.03,.84,.94,.12,1],['L',.06,.52,.94,.52,'b',.11],
 ['L',.06,.66,.94,.66,'b',.05],['T',.09,.54,.82,.30,'b'],
 ['C',.06,.50,.028,'b'],['C',.94,.50,.028,'b'],['R',.03,.80,.94,.05,'1d']]},
{id:'stone-apron-balcony',name:'Stone Apron Balcony',cat:'Balconies',w:11,h:6.5,depth:47,c1:'#e7dcc6',c2:'#6b5844',dyn:[{key:'detail',label:'Apron ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['D',.12,.04,.76,.62,'2d'],['G',.22,.10,.56,.50],
 ['H',.04,.62,.92,.30,'stone','s'],['R',.02,.58,.96,.06,'c'],
 ['T',.12,.68,.76,.18,'2d'],['P',[[.08,.92],[.24,.92],[.18,1],[.12,1]],'1d'],
 ['P',[[.76,.92],[.92,.92],[.88,1],[.82,1]],'1d'],['W',.50,.09,.045]]},
{id:'floating-canopy-balcony',name:'Floating Canopy Balcony',cat:'Balconies',w:12,h:7,depth:50,c1:'#f2ecdd',c2:'#8a5a33',dyn:[{key:'detail',label:'Canopy ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['P',[[.02,.14],[.98,.02],[.98,.12],[.02,.24]],2],
 ['L',.10,.22,.10,.44,'k',.05],['L',.90,.12,.90,.44,'k',.05],
 ['D',.14,.26,.72,.50,'2d'],['G',.24,.32,.52,.40],
 ['B',.04,.78,.92,.13,1],['G',.08,.56,.84,.22],['L',.08,.56,.92,.56,'m',.07],
 ['T',.12,.60,.76,.15,'k'],['W',.50,.20,.05]]},
{id:'double-height-balcony',name:'Double Height Balcony',cat:'Balconies',w:9,h:8,depth:55,c1:'#efe6d4',c2:'#3d4a52',dyn:[{key:'detail',label:'Mullion ticks',min:0,max:12,step:1,def:4}],states:['Standard','Lit'],parts:[
 ['B',.04,.02,.12,.96,1],['B',.84,.02,.12,.96,1],
 ['D',.18,.04,.64,.80,'2d'],['G',.24,.08,.52,.38],['G',.24,.50,.52,.32],
 ['R',.18,.46,.64,.045,'b'],['B',.02,.84,.96,.12,'1l'],
 ['G',.16,.62,.68,.22],['T',.22,.66,.56,.14,'k'],['W',.50,.12,.04]]},
{id:'offset-box-balcony',name:'Offset Box Balcony',cat:'Balconies',w:12,h:6.5,depth:49,c1:'#f4ead8',c2:'#7a2e35',dyn:[{key:'detail',label:'Box ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['B',.02,.10,.58,.80,1],['D',.10,.18,.42,.52,'2d'],['G',.16,.24,.30,.40],
 ['B',.44,.34,.54,.56,'1l'],['G',.52,.42,.38,.30],
 ['R',.44,.72,.54,.10,2],['T',.50,.75,.42,.06,'c'],
 ['R',.02,.84,.58,.06,'2d'],['L',.60,.34,.60,.20,'b',.06],['W',.79,.38,.04]]},
{id:'ribbed-soffit-balcony',name:'Ribbed Soffit Balcony',cat:'Balconies',w:11,h:6,depth:45,c1:'#ece0c8',c2:'#6e4a2f',dyn:[{key:'detail',label:'Soffit ribs',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['B',.02,.02,.96,.18,1],['T',.08,.05,.84,.12,'2d'],
 ['D',.12,.22,.76,.50,'2d'],['G',.22,.28,.56,.40],
 ['B',.02,.80,.96,.14,'1l'],['S',.06,.56,.88,.24,9,'v','k'],
 ['L',.06,.56,.94,.56,'b',.07],['W',.26,.24,.04],['W',.74,.24,.04]]},
{id:'corner-pier-balcony',name:'Corner Pier Balcony',cat:'Balconies',w:10,h:7,depth:52,c1:'#f2ecdd',c2:'#a15c3b',dyn:[{key:'detail',label:'Rail ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.78,.02,.20,.96,2],['H',.78,.02,.20,.96,'brick','t'],
 ['D',.06,.08,.66,.62,'2d'],['G',.14,.14,.50,.50],
 ['B',.02,.82,.96,.13,1],['G',.06,.56,.70,.26],
 ['P',[[.76,.56],[.96,.66],[.96,.82],[.76,.82]],'g'],
 ['L',.06,.56,.76,.56,'b',.07],['T',.10,.60,.60,.18,'k'],['W',.88,.14,.04]]},
{id:'louvered-cheek-balcony',name:'Louvered Cheek Balcony',cat:'Balconies',w:10,h:6.5,depth:43,c1:'#f6f1e6',c2:'#8c6a4a',dyn:[{key:'detail',label:'Louvre ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['S',.02,.06,.18,.84,7,'h',2],['S',.80,.06,.18,.84,7,'h',2],
 ['D',.22,.06,.56,.66,'2d'],['G',.28,.12,.44,.54],
 ['B',.02,.84,.96,.12,1],['R',.20,.62,.60,.22,'1l'],
 ['T',.26,.66,.48,.14,'2d'],['L',.20,.62,.80,.62,'b',.07],['W',.50,.10,.04]]},
{id:'porthole-screen-balcony',name:'Porthole Screen Balcony',cat:'Balconies',w:11,h:6.5,depth:41,c1:'#e9dfca',c2:'#24406e',dyn:[{key:'detail',label:'Screen ticks',min:0,max:12,step:1,def:4}],states:['Standard','Lit'],parts:[
 ['D',.08,.05,.84,.64,'2d'],['G',.18,.11,.64,.52],
 ['R',.04,.52,.92,.38,1],['C',.22,.71,.075,'gd'],['C',.50,.71,.09,'gd'],
 ['C',.78,.71,.075,'gd'],['L',.04,.52,.96,.52,'b',.08],
 ['T',.08,.56,.84,.08,'2d'],['R',.04,.90,.92,.06,'1d']]},
{id:'canopy-wedge-balcony',name:'Canopy Wedge Balcony',cat:'Balconies',w:11,h:7,depth:48,c1:'#f0e6d2',c2:'#9c4a32',dyn:[{key:'detail',label:'Wedge ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['P',[[.02,.02],[.98,.16],[.98,.26],[.02,.12]],2],
 ['P',[[.02,.12],[.14,.12],[.14,.50],[.02,.42]],'2d'],
 ['D',.16,.18,.68,.52,'2d'],['G',.26,.24,.48,.42],
 ['B',.04,.82,.92,.12,1],['H',.08,.60,.84,.22,'perforated','t'],
 ['T',.14,.64,.72,.14,'c'],['W',.50,.20,.045]]},
{id:'brick-parapet-balcony',name:'Brick Parapet Balcony',cat:'Balconies',w:10,h:6,depth:44,c1:'#f4ead8',c2:'#a15c3b',dyn:[{key:'detail',label:'Course ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['D',.12,.04,.76,.58,'2d'],['G',.22,.10,.56,.46],
 ['H',.04,.60,.92,.30,'brick','t'],['R',.02,.56,.96,.06,'c'],
 ['T',.10,.66,.80,.18,'c'],['B',.02,.90,.96,.08,1],
 ['R',.12,.04,.76,.05,'b'],['W',.50,.08,.04]]},
{id:'marble-clad-balcony',name:'Marble Clad Balcony',cat:'Balconies',w:12,h:6.5,depth:46,c1:'#f6f1e6',c2:'#5d4a36',dyn:[{key:'detail',label:'Vein ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['B',.02,.04,.96,.88,'#efe9dc'],['D',.14,.12,.72,.52,'2d'],['G',.24,.18,.52,.42],
 ['L',.08,.70,.42,.92,'#c9b393',.04],['L',.38,.68,.70,.90,'#c9b393',.04],
 ['L',.66,.70,.92,.88,'#c9b393',.04],['R',.04,.64,.92,.05,'b'],
 ['T',.12,.72,.76,.16,'2d'],['W',.50,.14,.04]]},
{id:'diagonal-brace-balcony',name:'Diagonal Brace Balcony',cat:'Balconies',w:11,h:7,depth:53,c1:'#ece2d0',c2:'#3c4450',dyn:[{key:'detail',label:'Rail ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['D',.10,.04,.80,.62,'2d'],['G',.20,.10,.60,.50],
 ['B',.03,.78,.94,.12,1],['G',.07,.52,.86,.26],['L',.07,.52,.93,.52,'k',.07],
 ['P',[[.10,.90],[.22,.90],[.34,1],[.22,1]],'k'],
 ['P',[[.78,.90],[.90,.90],[.78,1],[.66,1]],'k'],
 ['T',.12,.56,.76,.18,'k'],['W',.50,.08,.04]]},
{id:'oval-rail-balcony',name:'Oval Rail Balcony',cat:'Balconies',w:10,h:6,depth:42,c1:'#f2ecdd',c2:'#8a5a33',dyn:[{key:'detail',label:'Oval ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['D',.12,.04,.76,.62,'2d'],['G',.22,.10,.56,.50],
 ['E',.50,.76,.44,.16,1],['E',.50,.72,.40,.12,'1l'],
 ['L',.10,.66,.90,.66,'b',.07],['T',.16,.68,.68,.12,'2d'],
 ['R',.14,.90,.72,.06,'2d'],['C',.50,.68,.035,'b'],['W',.50,.09,.04]]},
{id:'split-level-balcony',name:'Split Level Balcony',cat:'Balconies',w:13,h:7,depth:51,c1:'#efe3cf',c2:'#6e4a2f',dyn:[{key:'detail',label:'Level ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['D',.06,.06,.50,.54,'2d'],['G',.12,.12,.38,.42],
 ['D',.58,.22,.36,.44,'2d'],['G',.64,.28,.24,.32],
 ['B',.02,.66,.54,.12,1],['B',.52,.78,.46,.12,'1l'],
 ['G',.06,.46,.46,.20],['G',.56,.60,.38,.18],
 ['T',.10,.50,.38,.12,'k'],['L',.56,.60,.94,.60,'b',.07],['W',.31,.10,.04]]},
{id:'deep-reveal-balcony',name:'Deep Reveal Balcony',cat:'Balconies',w:9,h:7.5,depth:60,c1:'#e8dcc4',c2:'#5d4a36',dyn:[{key:'detail',label:'Reveal ticks',min:0,max:12,step:1,def:4}],states:['Standard','Lit'],parts:[
 ['B',.02,.02,.96,.96,1],['D',.14,.10,.72,.70,'2d'],
 ['G',.28,.22,.44,.48],['R',.14,.10,.72,.07,'1l'],
 ['H',.14,.68,.72,.12,'concrete','s'],['T',.20,.71,.60,.07,'2d'],
 ['L',.14,.80,.86,.80,'b',.07],['R',.02,.92,.96,.06,'1d'],['W',.50,.16,.05]]},
{id:'colonnade-balcony',name:'Colonnade Balcony',cat:'Balconies',w:13,h:7,depth:50,c1:'#f6f1e6',c2:'#8c6a4a',dyn:[{key:'detail',label:'Column ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['B',.02,.02,.96,.12,1],['D',.08,.16,.84,.54,'2d'],['G',.18,.22,.64,.42],
 ['C',.14,.20,.032,1],['C',.38,.20,.032,1],['C',.62,.20,.032,1],['C',.86,.20,.032,1],
 ['R',.11,.22,.06,.48,1],['R',.35,.22,.06,.48,1],['R',.59,.22,.06,.48,1],['R',.83,.22,.06,.48,1],
 ['B',.02,.82,.96,.12,'1l'],['T',.10,.86,.80,.06,'2d']]},
{id:'shadow-box-balcony',name:'Shadow Box Balcony',cat:'Balconies',w:10,h:7,depth:57,c1:'#3c4450',c2:'#c9a86a',dyn:[{key:'detail',label:'Shadow ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.03,.03,.94,.94,1],['D',.15,.13,.70,.64,'k'],['G',.27,.23,.46,.44],
 ['R',.15,.13,.70,.06,2],['R',.15,.71,.70,.06,2],
 ['G',.15,.58,.70,.13],['T',.21,.60,.58,.09,'b'],
 ['W',.50,.18,.055],['R',.03,.92,.94,.05,'#2b2b30']]},
{id:'terracotta-jaali-balcony',name:'Terracotta Jaali Balcony',cat:'Balconies',w:11,h:7,depth:45,c1:'#f0e6d2',c2:'#b56545',dyn:[{key:'detail',label:'Jaali ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['D',.10,.05,.80,.60,'2d'],['G',.20,.11,.60,.48],
 ['H',.05,.50,.90,.36,'perforated','t'],['R',.03,.46,.94,.06,'c'],
 ['T',.11,.56,.78,.24,'c'],['B',.03,.86,.94,.10,1],
 ['A',.42,.08,.16,.20,'b'],['W',.50,.12,.035]]},
{id:'frameless-corner-balcony',name:'Frameless Corner Balcony',cat:'Balconies',w:11,h:6,depth:48,c1:'#f2ecdd',c2:'#24406e',dyn:[{key:'detail',label:'Glass ticks',min:0,max:12,step:1,def:4}],states:['Standard','Lit'],parts:[
 ['D',.08,.05,.62,.64,'2d'],['G',.16,.11,.46,.52],
 ['P',[[.70,.11],[.94,.24],[.94,.70],[.70,.70]],'gd'],
 ['B',.03,.82,.94,.13,1],['G',.06,.54,.64,.28],
 ['P',[[.70,.54],[.94,.64],[.94,.82],[.70,.82]],'g'],
 ['L',.06,.54,.70,.54,'m',.06],['T',.12,.58,.52,.20,'n'],['W',.39,.09,.04]]},
{id:'sawtooth-balcony',name:'Sawtooth Balcony',cat:'Balconies',w:12,h:6.5,depth:47,c1:'#ece0c8',c2:'#7a2e35',dyn:[{key:'detail',label:'Tooth ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['D',.10,.06,.80,.56,'2d'],['G',.20,.12,.60,.44],
 ['P',[[.03,.68],[.16,.56],[.29,.68],[.42,.56],[.55,.68],[.68,.56],[.81,.68],[.97,.56],[.97,.92],[.03,.92]],1],
 ['L',.03,.68,.97,.56,'b',.05],['T',.10,.74,.80,.12,'2d'],
 ['R',.03,.88,.94,.06,'1d'],['W',.50,.10,.04]]},
{id:'lantern-balcony',name:'Lantern Balcony',cat:'Balconies',w:9,h:7.5,depth:49,c1:'#f4ead8',c2:'#8a5a33',dyn:[{key:'detail',label:'Lantern ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['P',[[.28,.02],[.72,.02],[.86,.14],[.14,.14]],2],
 ['B',.14,.14,.72,.70,'#f7e8c8'],['G',.24,.22,.52,.44],
 ['L',.50,.22,.50,.66,'2d',.06],['L',.24,.44,.76,.44,'2d',.05],
 ['R',.14,.70,.72,.14,1],['T',.20,.74,.60,.08,'2d'],
 ['P',[[.20,.84],[.80,.84],[.68,.97],[.32,.97]],'1d'],['W',.50,.32,.07]]},
{id:'ribbon-slab-balcony',name:'Ribbon Slab Balcony',cat:'Balconies',w:14,h:5.5,depth:44,c1:'#f6f1e6',c2:'#3d4a52',dyn:[{key:'detail',label:'Ribbon ticks',min:0,max:12,step:1,def:10}],states:['Standard','Lit'],parts:[
 ['R',.02,.08,.96,.10,1,.9,.03],['D',.10,.20,.80,.44,'2d'],['G',.16,.24,.68,.36],
 ['R',.02,.72,.96,.12,1,.95,.03],['G',.06,.48,.88,.24],
 ['L',.06,.48,.94,.48,'m',.06],['T',.10,.52,.80,.16,'k'],
 ['R',.02,.86,.96,.06,'2d'],['W',.30,.22,.035],['W',.70,.22,.035]]},
{id:'vaulted-soffit-balcony',name:'Vaulted Soffit Balcony',cat:'Balconies',w:10,h:7,depth:54,c1:'#efe6d4',c2:'#9c4a32',dyn:[{key:'detail',label:'Vault ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['A',.06,.04,.88,.52,1],['A',.16,.12,.68,.42,'2d'],['G',.28,.22,.44,.36],
 ['T',.20,.16,.60,.18,'c'],['B',.04,.82,.92,.13,1],
 ['H',.08,.60,.84,.22,'brick','t'],['L',.08,.60,.92,.60,'c',.07],
 ['W',.50,.20,.05],['R',.04,.92,.92,.05,'1d']]},
// ─────────────────── RAILINGS & PARAPET (13) ───────────────────
{id:'double-rail-parapet',name:'Double Rail Parapet',cat:'Railings & Parapet',w:12,h:3.2,depth:18,c1:'#f2ecdd',c2:'#3c4450',dyn:[{key:'detail',label:'Post ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['B',.02,.72,.96,.24,1],['L',.04,.14,.96,.14,'k',.10],['L',.04,.42,.96,.42,'k',.06],
 ['T',.07,.16,.86,.56,'k'],['R',.02,.68,.96,.06,'b'],
 ['C',.04,.12,.025,'b'],['C',.96,.12,.025,'b'],['W',.50,.30,.04]]},
{id:'arched-baluster-rail',name:'Arched Baluster Rail',cat:'Railings & Parapet',w:11,h:3.5,depth:20,c1:'#f4ead8',c2:'#8a5a33',dyn:[{key:'detail',label:'Arch ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.02,.06,.96,.14,1],['B',.02,.80,.96,.16,'1d'],
 ['A',.08,.24,.18,.56,'2d'],['A',.31,.24,.18,.56,'2d'],['A',.54,.24,.18,.56,'2d'],['A',.77,.24,.16,.56,'2d'],
 ['T',.08,.30,.84,.10,'b'],['L',.02,.20,.98,.20,'b',.06]]},
{id:'diagonal-cross-rail',name:'Diagonal Cross Rail',cat:'Railings & Parapet',w:12,h:3.4,depth:16,c1:'#ece2d0',c2:'#24406e',dyn:[{key:'detail',label:'Cross ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['R',.03,.08,.94,.08,'k'],['R',.03,.82,.94,.12,1],
 ['L',.06,.16,.32,.82,'n',.07],['L',.32,.16,.06,.82,'n',.07],
 ['L',.37,.16,.63,.82,'n',.07],['L',.63,.16,.37,.82,'n',.07],
 ['L',.68,.16,.94,.82,'n',.07],['L',.94,.16,.68,.82,'n',.07],
 ['T',.08,.20,.84,.12,'b']]},
{id:'solid-kerb-glass-rail',name:'Solid Kerb Glass Rail',cat:'Railings & Parapet',w:13,h:3.6,depth:22,c1:'#e9dfca',c2:'#6e4a2f',dyn:[{key:'detail',label:'Glass ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['G',.05,.10,.90,.48],['L',.05,.10,.95,.10,'m',.09],
 ['B',.02,.58,.96,.36,1],['R',.02,.58,.96,.07,'b'],
 ['T',.10,.70,.80,.16,'2d'],['R',.30,.14,.05,.40,'k'],['R',.65,.14,.05,.40,'k'],
 ['W',.50,.30,.04]]},
{id:'brass-top-rail',name:'Brass Top Rail',cat:'Railings & Parapet',w:10,h:3,depth:15,c1:'#f6f1e6',c2:'#5d4a36',dyn:[{key:'detail',label:'Spindle ticks',min:0,max:12,step:1,def:10}],states:['Standard','Lit'],parts:[
 ['L',.03,.16,.97,.16,'b',.13],['L',.03,.78,.97,.78,'2d',.06],
 ['T',.07,.20,.86,.56,'2d'],['B',.02,.84,.96,.13,1],
 ['C',.03,.14,.03,'b'],['C',.97,.14,.03,'b'],['R',.02,.80,.96,.05,'1d']]},
{id:'stepped-parapet-rail',name:'Stepped Parapet Rail',cat:'Railings & Parapet',w:12,h:3.8,depth:24,c1:'#efe3cf',c2:'#9c4a32',dyn:[{key:'detail',label:'Step ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['P',[[.02,.52],[.26,.52],[.26,.34],[.50,.34],[.50,.16],[.74,.16],[.74,.34],[.98,.34],[.98,.94],[.02,.94]],1],
 ['L',.02,.52,.26,.52,'b',.07],['L',.50,.16,.74,.16,'b',.07],
 ['H',.06,.62,.88,.26,'brick','t'],['T',.12,.66,.76,.16,'c'],
 ['R',.02,.90,.96,.06,'1d']]},
{id:'circle-motif-rail',name:'Circle Motif Rail',cat:'Railings & Parapet',w:11,h:3.4,depth:17,c1:'#f2ecdd',c2:'#7a2e35',dyn:[{key:'detail',label:'Motif ticks',min:0,max:12,step:1,def:4}],states:['Standard','Lit'],parts:[
 ['R',.03,.08,.94,.09,'k'],['B',.02,.82,.96,.14,1],
 ['C',.18,.48,.085,'2d'],['C',.40,.48,.085,2],['C',.62,.48,.085,'2d'],['C',.84,.48,.085,2],
 ['C',.18,.48,.04,'c'],['C',.62,.48,.04,'c'],
 ['T',.08,.20,.84,.10,'b'],['L',.03,.78,.97,.78,'k',.06]]},
{id:'horizontal-slat-rail',name:'Horizontal Slat Rail',cat:'Railings & Parapet',w:12,h:3.2,depth:19,c1:'#e8dcc4',c2:'#8a5a33',dyn:[{key:'detail',label:'Slat ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['S',.05,.12,.90,.62,5,'h',2],['R',.02,.06,.06,.88,'2d'],['R',.92,.06,.06,.88,'2d'],
 ['B',.02,.82,.96,.13,1],['L',.05,.12,.95,.12,'b',.07],
 ['T',.10,.16,.80,.12,'c'],['W',.50,.42,.04]]},
{id:'navy-frame-rail',name:'Navy Frame Rail',cat:'Railings & Parapet',w:10,h:3.5,depth:18,c1:'#f4ead8',c2:'#24406e',dyn:[{key:'detail',label:'Frame ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['O',.05,.10,.27,.68],['O',.37,.10,.26,.68],['O',.68,.10,.27,.68],
 ['R',.05,.10,.90,.07,2],['R',.05,.71,.90,.07,2],
 ['G',.08,.20,.21,.48],['G',.40,.20,.20,.48],['G',.71,.20,.21,.48],
 ['B',.02,.84,.96,.12,1],['T',.10,.86,.80,.07,'n']]},
{id:'brick-kerb-rail',name:'Brick Kerb Rail',cat:'Railings & Parapet',w:12,h:3.8,depth:26,c1:'#f0e6d2',c2:'#a15c3b',dyn:[{key:'detail',label:'Kerb ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['L',.04,.12,.96,.12,'k',.09],['T',.07,.15,.86,.34,'k'],
 ['H',.03,.50,.94,.38,'brick','t'],['R',.01,.46,.98,.07,'c'],
 ['R',.01,.88,.98,.08,'1d'],['C',.04,.10,.025,'b'],['C',.96,.10,.025,'b']]},
{id:'fin-post-rail',name:'Fin Post Rail',cat:'Railings & Parapet',w:13,h:3.6,depth:21,c1:'#ece0c8',c2:'#3d4a52',dyn:[{key:'detail',label:'Fin ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['G',.06,.22,.88,.52],['P',[[.08,.06],[.15,.06],[.12,.86],[.05,.86]],'k'],
 ['P',[[.36,.06],[.43,.06],[.40,.86],[.33,.86]],'k'],
 ['P',[[.64,.06],[.71,.06],[.68,.86],[.61,.86]],'k'],
 ['P',[[.90,.06],[.97,.06],[.94,.86],[.87,.86]],'k'],
 ['L',.05,.22,.95,.22,'m',.07],['B',.02,.86,.96,.11,1],['T',.10,.88,.80,.06,'k']]},
{id:'wave-top-rail',name:'Wave Top Rail',cat:'Railings & Parapet',w:12,h:3.4,depth:20,c1:'#f6f1e6',c2:'#8c6a4a',dyn:[{key:'detail',label:'Wave ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['P',[[.02,.34],[.18,.14],[.34,.34],[.50,.14],[.66,.34],[.82,.14],[.98,.34],[.98,.94],[.02,.94]],1],
 ['L',.02,.34,.18,.14,'b',.06],['L',.50,.14,.66,.34,'b',.06],['L',.82,.14,.98,.34,'b',.06],
 ['H',.06,.52,.88,.32,'concrete','s'],['T',.12,.58,.76,.18,'2d'],
 ['R',.02,.90,.96,.06,'1d']]},
{id:'recessed-panel-parapet',name:'Recessed Panel Parapet',cat:'Railings & Parapet',w:13,h:3.8,depth:28,c1:'#efe6d4',c2:'#6b5844',dyn:[{key:'detail',label:'Panel ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.02,.10,.96,.82,1],['D',.08,.26,.24,.50,'2d'],['D',.38,.26,.24,.50,'2d'],
 ['D',.68,.26,.24,.50,'2d'],['R',.01,.06,.98,.09,'c'],
 ['L',.01,.15,.99,.15,'b',.06],['T',.10,.32,.80,.12,'b'],
 ['R',.02,.86,.96,.08,'1d'],['W',.50,.16,.035]]},
// ───────────────────── ROOF & TERRACE (13) ─────────────────────
{id:'pitched-canopy-roof',name:'Pitched Canopy Roof',cat:'Roof & Terrace',w:13,h:5.5,depth:52,c1:'#f2ecdd',c2:'#9c4a32',dyn:[{key:'detail',label:'Tile ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['P',[[.02,.42],[.50,.06],[.98,.42],[.90,.52],[.50,.20],[.10,.52]],2],
 ['T',.16,.30,.68,.16,'c'],['L',.50,.06,.50,.20,'2d',.08],
 ['D',.16,.52,.68,.36,'2d'],['G',.26,.58,.48,.26],
 ['B',.04,.88,.92,.09,1],['C',.50,.13,.03,'b'],['W',.50,.56,.045]]},
{id:'barrel-vault-roof',name:'Barrel Vault Roof',cat:'Roof & Terrace',w:12,h:5,depth:50,c1:'#e9dfca',c2:'#7a2e35',dyn:[{key:'detail',label:'Vault ribs',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['A',.08,.10,.84,.62,2],['A',.18,.20,.64,.48,'2l'],
 ['T',.20,.24,.60,.30,'c'],['D',.18,.66,.64,.24,'2d'],['G',.28,.70,.44,.16],
 ['B',.03,.88,.94,.09,1],['L',.08,.72,.92,.72,'b',.07],['W',.50,.30,.05]]},
{id:'butterfly-roof',name:'Butterfly Roof',cat:'Roof & Terrace',w:13,h:4.5,depth:48,c1:'#f4ead8',c2:'#3c4450',dyn:[{key:'detail',label:'Panel ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['P',[[.02,.08],[.48,.44],[.48,.56],[.02,.24]],2],
 ['P',[[.98,.08],[.52,.44],[.52,.56],[.98,.24]],'2l'],
 ['R',.46,.44,.08,.30,'k'],['D',.14,.56,.72,.30,'2d'],['G',.24,.61,.52,.20],
 ['B',.04,.86,.92,.10,1],['T',.14,.16,.30,.18,'c'],['W',.50,.60,.04]]},
{id:'clerestory-roof-box',name:'Clerestory Roof Box',cat:'Roof & Terrace',w:11,h:5.5,depth:46,c1:'#f6f1e6',c2:'#8a5a33',dyn:[{key:'detail',label:'Clerestory ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['B',.18,.06,.64,.20,1],['G',.22,.28,.56,.18],
 ['T',.26,.30,.48,.14,'k'],['B',.10,.48,.80,.34,'1l'],
 ['D',.22,.56,.56,.22,'2d'],['G',.30,.60,.40,.16],
 ['B',.02,.84,.96,.12,'1d'],['L',.18,.06,.82,.06,'b',.07],['W',.50,.34,.04]]},
{id:'chimney-cluster-roof',name:'Chimney Cluster Roof',cat:'Roof & Terrace',w:12,h:6,depth:44,c1:'#ece2d0',c2:'#a15c3b',dyn:[{key:'detail',label:'Flue ticks',min:0,max:12,step:1,def:4}],states:['Standard','Lit'],parts:[
 ['P',[[.02,.58],[.98,.44],[.98,.58],[.02,.72]],'2d'],
 ['B',.14,.14,.14,.44,'t'],['R',.12,.08,.18,.08,'k'],
 ['B',.38,.24,.12,.36,'t'],['R',.36,.18,.16,.08,'k'],
 ['B',.66,.10,.16,.42,'t'],['R',.64,.04,.20,.08,'k'],
 ['D',.12,.68,.76,.20,'2d'],['B',.03,.88,.94,.09,1],['T',.16,.20,.10,.30,'c']]},
{id:'terrace-pavilion-roof',name:'Terrace Pavilion Roof',cat:'Roof & Terrace',w:13,h:6.5,depth:54,c1:'#f2ecdd',c2:'#6e4a2f',dyn:[{key:'detail',label:'Pavilion ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['P',[[.10,.20],[.50,.04],[.90,.20],[.82,.28],[.50,.14],[.18,.28]],2],
 ['R',.16,.28,.06,.54,1],['R',.78,.28,.06,.54,1],
 ['D',.26,.32,.48,.44,'2d'],['G',.32,.38,.36,.32],
 ['S',.84,.32,.12,.44,4,'v','2l'],['B',.04,.82,.92,.13,'1l'],
 ['T',.28,.36,.44,.10,'b'],['W',.50,.30,.05]]},
{id:'folded-eave-roof',name:'Folded Eave Roof',cat:'Roof & Terrace',w:13,h:5,depth:50,c1:'#efe3cf',c2:'#24406e',dyn:[{key:'detail',label:'Fold ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['P',[[.02,.30],[.26,.10],[.50,.30],[.74,.10],[.98,.30],[.98,.44],[.74,.26],[.50,.44],[.26,.26],[.02,.44]],2],
 ['T',.10,.22,.80,.14,'c'],['D',.14,.48,.72,.34,'2d'],['G',.24,.54,.52,.24],
 ['B',.04,.84,.92,.11,1],['L',.02,.44,.98,.44,'b',.06],['W',.50,.52,.04]]},
{id:'dormer-row-roof',name:'Dormer Row Roof',cat:'Roof & Terrace',w:13,h:6,depth:48,c1:'#f0e6d2',c2:'#7a2e35',dyn:[{key:'detail',label:'Dormer ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['P',[[.02,.62],[.50,.14],[.98,.62],[.98,.72],[.02,.72]],2],
 ['B',.14,.38,.18,.30,1],['P',[[.12,.38],[.23,.28],[.34,.38]],'2d'],['G',.18,.44,.10,.18],
 ['B',.41,.34,.18,.34,1],['P',[[.39,.34],[.50,.24],[.61,.34]],'2d'],['G',.45,.40,.10,.20],
 ['B',.68,.38,.18,.30,1],['P',[[.66,.38],[.77,.28],[.88,.38]],'2d'],['G',.72,.44,.10,.18],
 ['B',.03,.80,.94,.13,'1l'],['T',.10,.84,.80,.06,'2d']]},
{id:'parapet-cornice-roof',name:'Parapet Cornice Roof',cat:'Roof & Terrace',w:12,h:4.5,depth:42,c1:'#f6f1e6',c2:'#8c6a4a',dyn:[{key:'detail',label:'Cornice ticks',min:0,max:12,step:1,def:10}],states:['Standard','Lit'],parts:[
 ['B',.02,.14,.96,.16,1],['T',.08,.18,.84,.09,'2d'],
 ['R',.02,.30,.96,.06,'b'],['D',.12,.40,.76,.38,'2d'],['G',.22,.46,.56,.28],
 ['B',.02,.80,.96,.14,'1l'],['R',.06,.06,.16,.08,'2l'],['R',.78,.06,.16,.08,'2l'],
 ['W',.50,.44,.04]]},
{id:'beam-grid-terrace-roof',name:'Beam Grid Terrace Roof',cat:'Roof & Terrace',w:13,h:6,depth:52,c1:'#e9dfca',c2:'#7c5230',dyn:[{key:'detail',label:'Beam ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['S',.04,.08,.92,.20,9,'v',2],['R',.02,.28,.96,.07,'2d'],
 ['R',.08,.35,.07,.47,1],['R',.85,.35,.07,.47,1],
 ['D',.20,.40,.60,.38,'2d'],['G',.28,.46,.44,.28],
 ['B',.02,.82,.96,.13,'1l'],['T',.10,.11,.80,.14,'c'],['W',.50,.36,.045]]},
{id:'skylight-pyramid-roof',name:'Skylight Pyramid Roof',cat:'Roof & Terrace',w:11,h:6,depth:46,c1:'#f4ead8',c2:'#3d4a52',dyn:[{key:'detail',label:'Pyramid ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['P',[[.22,.52],[.50,.08],[.78,.52]],'g'],
 ['L',.50,.08,.50,.52,'k',.06],['L',.36,.30,.64,.30,'k',.05],
 ['R',.18,.52,.64,.09,'k'],['D',.14,.63,.72,.22,'2d'],['G',.24,.67,.52,.15],
 ['B',.03,.86,.94,.10,1],['T',.30,.38,.40,.10,'n'],['C',.50,.08,.028,'b']]},
{id:'tilted-panel-canopy',name:'Tilted Panel Canopy',cat:'Roof & Terrace',w:13,h:5.5,depth:50,c1:'#ece0c8',c2:'#24406e',dyn:[{key:'detail',label:'Panel ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['P',[[.06,.34],[.94,.10],[.94,.30],[.06,.54]],'n'],
 ['L',.28,.28,.28,.48,'#b9d2da',.05],['L',.50,.22,.50,.42,'#b9d2da',.05],
 ['L',.72,.16,.72,.36,'#b9d2da',.05],['T',.12,.36,.76,.12,'c'],
 ['R',.14,.54,.06,.30,'k'],['R',.80,.38,.06,.46,'k'],
 ['D',.24,.62,.52,.22,'2d'],['B',.03,.86,.94,.10,1]]},
{id:'lift-headroom-terrace',name:'Lift Headroom Terrace',cat:'Roof & Terrace',w:11,h:6.5,depth:48,c1:'#f2ecdd',c2:'#6b5844',dyn:[{key:'detail',label:'Headroom ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['B',.30,.06,.40,.62,1],['R',.28,.02,.44,.07,'2d'],
 ['D',.40,.20,.20,.40,'k'],['L',.50,.20,.50,.60,'b',.05],
 ['S',.74,.30,.20,.40,4,'v','2l'],['R',.06,.44,.20,.26,'1l'],
 ['B',.02,.78,.96,.15,'1d'],['T',.34,.10,.32,.08,'b'],
 ['W',.50,.16,.04],['L',.02,.78,.98,.78,'b',.06]]},
];
