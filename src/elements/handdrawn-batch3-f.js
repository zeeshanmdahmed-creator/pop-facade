// PopFacade hand-drawn Batch 3F — 30 Structural & Projections + 30 Extras.
// Individually authored literal geometry per element; no reused base
// artwork. Extras cover lighting, signage, canopies and vents only.
export const BATCH3_F=[
// ───────────── STRUCTURAL & PROJECTIONS (30) ─────────────
{id:'outrigger-truss-crown',name:'Outrigger Truss Crown',cat:'Structural & Projections',w:11,h:5,depth:30,c1:'#333338',c2:'#c9a86a',dyn:[{key:'detail',label:'Node bolt ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['D',.04,.18,.92,.72,'gd'],['R',.03,.10,.94,.09,1],['R',.03,.84,.94,.09,1],
 ['R',.07,.10,.07,.83,1],['R',.86,.10,.07,.83,1],['R',.465,.10,.07,.83,'1l'],
 ['L',.14,.84,.465,.19,2,.09],['L',.535,.19,.86,.84,2,.09],['L',.14,.19,.465,.84,'m',.06],['L',.535,.84,.86,.19,'m',.06],
 ['C',.50,.50,.045,'b'],['T',.16,.92,.68,.05,2]]},
{id:'paired-channel-column-bay',name:'Paired Channel Column Bay',cat:'Structural & Projections',w:8,h:10,depth:26,c1:'#46525e',c2:'#b56545',dyn:[{key:'detail',label:'Spacer plate ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['D',.16,.08,.68,.84,'gd'],['G',.34,.16,.32,.68],
 ['R',.12,.05,.13,.90,1],['R',.75,.05,.13,.90,1],['R',.25,.05,.05,.90,'1l'],['R',.70,.05,.05,.90,'1l'],
 ['R',.12,.24,.76,.06,2],['R',.12,.68,.76,.06,2],['B',.06,.02,.88,.07,'k'],
 ['B',.06,.94,.88,.05,'s'],['T',.30,.88,.40,.04,'b']]},
{id:'stepped-capital-pilaster',name:'Stepped Capital Pilaster',cat:'Structural & Projections',w:4.5,h:10,depth:24,c1:'#f2ecdd',c2:'#7a2e35',dyn:[{key:'detail',label:'Flute ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['B',.16,.03,.68,.07,1],['B',.23,.10,.54,.07,'1l'],['B',.30,.17,.40,.07,1],
 ['R',.32,.24,.36,.58,1],['L',.42,.28,.42,.78,'1d',.05],['L',.50,.28,.50,.78,'1d',.05],['L',.58,.28,.58,.78,'1d',.05],
 ['R',.28,.82,.44,.05,2],['B',.20,.87,.60,.08,'s'],['T',.36,.90,.28,.04,2]]},
{id:'raking-shore-buttress',name:'Raking Shore Buttress',cat:'Structural & Projections',w:8,h:9,depth:36,c1:'#c9b393',c2:'#333338',dyn:[{key:'detail',label:'Shore band ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['R',.62,.04,.30,.92,1],['H',.66,.10,.22,.80,'brick','1m'],
 ['P',[[.08,.96],[.64,.18],[.78,.18],[.34,.96]],'s'],['P',[[.08,.96],[.34,.96],[.34,.84],[.16,.84]],'1d'],
 ['L',.22,.78,.68,.30,2,.07],['L',.30,.88,.72,.42,'b',.05],
 ['R',.58,.12,.38,.08,2],['B',.04,.94,.92,.05,'k'],['C',.70,.16,.04,'b'],['T',.16,.90,.30,.04,2]]},
{id:'plus-plan-masonry-pier',name:'Plus-Plan Masonry Pier',cat:'Structural & Projections',w:5.5,h:10,depth:38,c1:'#e8dfca',c2:'#24406e',dyn:[{key:'detail',label:'Course ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['P',[[.38,.97],[.38,.06],[.62,.06],[.62,.97]],1],['P',[[.14,.97],[.14,.30],[.38,.22],[.38,.97]],'1d'],
 ['P',[[.62,.22],[.86,.30],[.86,.97],[.62,.97]],'1m'],['B',.10,.02,.80,.08,2],
 ['L',.14,.48,.86,.48,'1d',.045],['L',.14,.68,.86,.68,'1d',.045],['L',.38,.30,.62,.30,'b',.05],
 ['D',.44,.36,.12,.24,'gd'],['B',.08,.94,.84,.05,'s'],['T',.32,.87,.36,.045,2]]},
{id:'tee-plan-steel-pier',name:'Tee-Plan Steel Pier',cat:'Structural & Projections',w:6,h:10,depth:34,c1:'#3d4a52',c2:'#c9a86a',dyn:[{key:'detail',label:'Weld ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['R',.10,.05,.80,.12,1],['R',.42,.17,.16,.74,1],['R',.10,.17,.12,.74,'1l'],['R',.78,.17,.12,.74,'1l'],
 ['L',.50,.20,.50,.88,2,.06],['R',.16,.34,.68,.045,2],['R',.16,.62,.68,.045,2],
 ['C',.22,.11,.035,'b'],['C',.78,.11,.035,'b'],['B',.06,.91,.88,.06,'k'],['T',.28,.84,.44,.04,2]]},
{id:'ell-plan-corner-column',name:'L-Plan Corner Column',cat:'Structural & Projections',w:6,h:10,depth:32,c1:'#efe6d2',c2:'#b56545',dyn:[{key:'detail',label:'Corner ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['P',[[.16,.97],[.16,.05],[.48,.05],[.48,.97]],1],['P',[[.48,.05],[.84,.18],[.84,.97],[.48,.97]],'1d'],
 ['R',.22,.16,.20,.10,2],['R',.22,.40,.20,.10,'2l'],['R',.22,.64,.20,.10,2],
 ['L',.66,.24,.66,.90,'1l',.06],['B',.10,.02,.80,.07,'s'],['B',.10,.94,.80,.05,'k'],
 ['W',.32,.84,.06],['T',.54,.86,.24,.045,'b']]},
{id:'battered-stone-retaining-pier',name:'Battered Stone Retaining Pier',cat:'Structural & Projections',w:7,h:8,depth:40,c1:'#b8a888',c2:'#333338',dyn:[{key:'detail',label:'Stone joint ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['P',[[.08,.96],[.28,.08],[.72,.08],[.92,.96]],1],['H',.24,.18,.52,.68,'stone','1m'],
 ['P',[[.28,.08],[.72,.08],[.76,.18],[.24,.18]],'w'],['L',.18,.42,.82,.42,'1d',.05],['L',.14,.68,.86,.68,'1d',.05],
 ['D',.44,.30,.12,.20,'gd'],['R',.40,.56,.20,.05,2],['B',.04,.94,.92,.05,'k'],
 ['C',.50,.40,.035,'b'],['T',.30,.84,.40,.05,2]]},
{id:'rusticated-block-pier-stack',name:'Rusticated Block Pier Stack',cat:'Structural & Projections',w:5,h:10,depth:28,c1:'#d9c8a8',c2:'#7a2e35',dyn:[{key:'detail',label:'Block ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.14,.02,.72,.09,2],['R',.18,.13,.64,.15,1],['R',.18,.31,.64,.15,'1l'],['R',.18,.49,.64,.15,1],
 ['R',.18,.67,.64,.15,'1l'],['L',.50,.13,.50,.28,'1d',.05],['L',.38,.49,.38,.64,'1d',.05],['L',.62,.67,.62,.82,'1d',.05],
 ['B',.12,.84,.76,.09,'s'],['R',.30,.40,.40,.04,'b'],['T',.30,.90,.40,.04,2]]},
{id:'segmental-arch-bridge-beam',name:'Segmental Arch Bridge Beam',cat:'Structural & Projections',w:11,h:6,depth:30,c1:'#b56545',c2:'#f2ecdd',dyn:[{key:'detail',label:'Voussoir ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['R',.03,.10,.94,.14,2],['P',[[.06,.88],[.06,.30],[.28,.24],[.50,.20],[.72,.24],[.94,.30],[.94,.88],[.78,.88],[.72,.52],[.50,.44],[.28,.52],[.22,.88]],1],
 ['H',.10,.32,.80,.18,'brick',1],['R',.04,.84,.18,.12,'s'],['R',.78,.84,.18,.12,'s'],
 ['L',.22,.88,.34,.50,'1d',.05],['L',.78,.88,.66,.50,'1d',.05],['C',.50,.32,.045,'b'],
 ['D',.34,.58,.32,.30,'gd'],['T',.28,.14,.44,.05,1]]},
{id:'jack-arch-brick-beam-band',name:'Jack Arch Brick Beam Band',cat:'Structural & Projections',w:10,h:4,depth:22,c1:'#a85f3f',c2:'#333338',dyn:[{key:'detail',label:'Brick joint ticks',min:0,max:12,step:1,def:10}],states:['Standard','Lit'],parts:[
 ['B',.03,.14,.94,.16,'s'],['P',[[.06,.62],[.10,.32],[.90,.32],[.94,.62]],1],
 ['S',.10,.34,.80,.24,16,'v',1],['R',.03,.62,.94,.08,2],['D',.14,.72,.72,.22,'gd'],
 ['G',.20,.75,.60,.16],['L',.50,.75,.50,.91,2,.06],['C',.12,.22,.035,'b'],['C',.88,.22,.035,'b'],
 ['T',.18,.66,.64,.04,'b']]},
{id:'lintel-on-corbel-brackets',name:'Lintel on Corbel Brackets',cat:'Structural & Projections',w:9,h:7,depth:34,c1:'#efe8d8',c2:'#8a5a33',dyn:[{key:'detail',label:'Corbel ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.04,.06,.92,.16,1],['R',.04,.22,.92,.05,2],
 ['P',[[.10,.27],[.26,.27],[.26,.40],[.18,.52],[.10,.52]],'s'],['P',[[.74,.27],[.90,.27],[.90,.52],[.82,.52],[.74,.40]],'s'],
 ['D',.30,.34,.40,.58,'gd'],['G',.35,.40,.30,.46],['R',.08,.52,.16,.42,1],['R',.76,.52,.16,.42,1],
 ['L',.50,.40,.50,.86,2,.06],['B',.04,.92,.92,.06,'k'],['T',.32,.90,.36,.04,'b']]},
{id:'cantilevered-awning-truss',name:'Cantilevered Awning Truss',cat:'Structural & Projections',w:10,h:5,depth:44,c1:'#333338',c2:'#c9a86a',dyn:[{key:'detail',label:'Truss joint ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['R',.04,.10,.10,.84,1],['P',[[.14,.18],[.96,.34],[.96,.44],[.14,.34]],'2l'],
 ['L',.14,.34,.96,.44,1,.08],['L',.14,.82,.96,.44,1,.07],['L',.34,.74,.34,.38,1,.055],
 ['L',.56,.64,.56,.40,1,.055],['L',.78,.54,.78,.42,1,.055],['L',.14,.82,.34,.38,2,.05],['L',.34,.74,.56,.40,2,.05],
 ['C',.09,.20,.04,'b'],['W',.66,.58,.07],['T',.24,.88,.52,.05,2]]},
{id:'post-tensioned-slab-edge-nose',name:'Post-Tensioned Slab Edge Nose',cat:'Structural & Projections',w:11,h:3.5,depth:36,c1:'#e8e2d4',c2:'#24406e',dyn:[{key:'detail',label:'Anchor pocket ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['P',[[.02,.30],[.98,.30],[.94,.58],[.06,.58]],1],['B',.02,.14,.96,.18,'1l'],
 ['R',.06,.58,.88,.10,'1d'],['C',.18,.44,.04,2],['C',.38,.44,.04,2],['C',.58,.44,.04,2],['C',.78,.44,.04,2],
 ['L',.08,.74,.92,.74,'b',.06],['D',.12,.80,.76,.16,'gd'],['T',.20,.84,.60,.06,'b']]},
{id:'precast-tee-beam-row',name:'Precast Tee Beam Row',cat:'Structural & Projections',w:11,h:4.5,depth:32,c1:'#ddd5c2',c2:'#b56545',dyn:[{key:'detail',label:'Stem ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.02,.10,.96,.18,1],['R',.02,.28,.96,.06,2],
 ['P',[[.12,.34],[.22,.34],[.19,.78],[.15,.78]],'1d'],['P',[[.36,.34],[.46,.34],[.43,.78],[.39,.78]],'1d'],
 ['P',[[.60,.34],[.70,.34],[.67,.78],[.63,.78]],'1d'],['P',[[.84,.34],[.94,.34],[.91,.78],[.87,.78]],'1d'],
 ['R',.08,.78,.88,.08,'s'],['D',.24,.44,.10,.28,'gd'],['D',.72,.44,.10,.28,'gd'],['T',.24,.90,.52,.05,2]]},
{id:'hollow-core-plank-soffit',name:'Hollow-Core Plank Soffit',cat:'Structural & Projections',w:11,h:4,depth:28,c1:'#e6ddca',c2:'#46525e',dyn:[{key:'detail',label:'Core ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['B',.02,.16,.96,.34,1],['R',.02,.50,.96,.10,'1d'],
 ['E',.14,.33,.055,.09,'gd'],['E',.30,.33,.055,.09,'gd'],['E',.46,.33,.055,.09,'gd'],
 ['E',.62,.33,.055,.09,'gd'],['E',.78,.33,.055,.09,'gd'],['E',.90,.33,.045,.09,'gd'],
 ['L',.06,.68,.94,.68,2,.06],['D',.14,.76,.72,.18,'gd'],['T',.24,.80,.52,.06,'b']]},
{id:'folded-plate-beam-valley',name:'Folded Plate Beam Valley',cat:'Structural & Projections',w:10,h:6,depth:38,c1:'#d9c8a8',c2:'#7a2e35',dyn:[{key:'detail',label:'Fold ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['P',[[.04,.18],[.30,.18],[.42,.62],[.16,.62]],'1l'],['P',[[.30,.18],[.58,.18],[.50,.62],[.42,.62]],'1d'],
 ['P',[[.58,.18],[.84,.18],[.96,.62],[.50,.62]],1],['R',.04,.10,.92,.08,2],
 ['L',.42,.62,.50,.62,'b',.08],['R',.10,.62,.10,.30,1],['R',.80,.62,.10,.30,1],
 ['D',.28,.68,.44,.24,'gd'],['B',.04,.92,.92,.06,'s'],['T',.30,.88,.40,.04,2]]},
{id:'vierendeel-frame-bay',name:'Vierendeel Frame Bay',cat:'Structural & Projections',w:10,h:8,depth:24,c1:'#333338',c2:'#c9a86a',dyn:[{key:'detail',label:'Joint ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['D',.08,.10,.84,.80,'gd'],['G',.16,.18,.68,.64],
 ['R',.05,.06,.90,.10,1],['R',.05,.84,.90,.10,1],['R',.05,.06,.09,.88,1],['R',.86,.06,.09,.88,1],
 ['R',.325,.06,.08,.88,'1l'],['R',.595,.06,.08,.88,'1l'],['R',.05,.45,.90,.09,1],
 ['L',.14,.50,.86,.50,2,.05],['C',.50,.50,.04,'b'],['T',.24,.90,.52,.04,2]]},
{id:'pratt-truss-facade-bay',name:'Pratt Truss Facade Bay',cat:'Structural & Projections',w:11,h:7,depth:26,c1:'#3d4a52',c2:'#b56545',dyn:[{key:'detail',label:'Node ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['D',.06,.16,.88,.68,'gd'],['R',.04,.10,.92,.09,1],['R',.04,.82,.92,.09,1],
 ['R',.06,.10,.07,.81,1],['R',.87,.10,.07,.81,1],['R',.33,.10,.06,.81,'1l'],['R',.61,.10,.06,.81,'1l'],
 ['L',.13,.82,.33,.19,2,.07],['L',.39,.82,.61,.19,2,.07],['L',.67,.82,.87,.19,2,.07],
 ['C',.36,.50,.04,'b'],['C',.64,.50,.04,'b'],['T',.24,.92,.52,.045,2]]},
{id:'warren-truss-spandrel',name:'Warren Truss Spandrel',cat:'Structural & Projections',w:11,h:4.5,depth:26,c1:'#46525e',c2:'#c9a86a',dyn:[{key:'detail',label:'Diagonal ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['D',.05,.24,.90,.48,'gd'],['R',.03,.14,.94,.10,1],['R',.03,.72,.94,.10,1],
 ['L',.08,.72,.24,.24,2,.08],['L',.24,.24,.40,.72,2,.08],['L',.40,.72,.56,.24,2,.08],
 ['L',.56,.24,.72,.72,2,.08],['L',.72,.72,.88,.24,2,.08],
 ['C',.24,.24,.035,'b'],['C',.56,.24,.035,'b'],['C',.88,.24,.035,'b'],['T',.24,.86,.52,.06,2]]},
{id:'bowstring-truss-arch',name:'Bowstring Truss Arch',cat:'Structural & Projections',w:11,h:6,depth:28,c1:'#8a5a33',c2:'#333338',dyn:[{key:'detail',label:'Hanger ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['P',[[.06,.72],[.14,.38],[.34,.20],[.56,.14],[.78,.22],[.94,.44],[.94,.72],[.82,.72],[.76,.48],[.56,.34],[.34,.38],[.20,.56],[.18,.72]],1],
 ['R',.04,.72,.92,.09,2],['L',.30,.40,.30,.72,2,.055],['L',.50,.34,.50,.72,2,.055],['L',.70,.40,.70,.72,2,.055],
 ['L',.18,.56,.30,.72,'b',.05],['L',.82,.56,.70,.72,'b',.05],['R',.06,.81,.12,.15,'s'],['R',.82,.81,.12,.15,'s'],
 ['T',.30,.88,.40,.05,2]]},
{id:'tied-arch-tie-rod-bay',name:'Tied Arch Tie-Rod Bay',cat:'Structural & Projections',w:10,h:8,depth:30,c1:'#b56545',c2:'#333338',dyn:[{key:'detail',label:'Tie rod ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['A',.14,.08,.72,.76,1],['A',.24,.20,.52,.64,'gd'],['G',.32,.32,.36,.46],
 ['R',.08,.78,.84,.07,2],['L',.14,.82,.86,.82,'b',.07],['L',.30,.30,.30,.78,2,.05],['L',.70,.30,.70,.78,2,.05],
 ['C',.14,.82,.045,'b'],['C',.86,.82,.045,'b'],['B',.06,.90,.88,.06,'s'],['T',.32,.92,.36,.04,2]]},
{id:'king-post-truss-gable',name:'King Post Truss Gable',cat:'Structural & Projections',w:10,h:7,depth:30,c1:'#8a5a33',c2:'#f2ecdd',dyn:[{key:'detail',label:'Peg ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['P',[[.06,.78],[.50,.10],[.94,.78]],'2l'],['L',.06,.78,.50,.10,1,.12],['L',.50,.10,.94,.78,1,.12],
 ['R',.04,.76,.92,.09,1],['R',.465,.24,.07,.52,1],['L',.50,.52,.26,.76,'1d',.08],['L',.50,.52,.74,.76,'1d',.08],
 ['D',.34,.58,.32,.18,'gd'],['C',.50,.28,.045,'b'],['B',.10,.88,.80,.07,'s'],['T',.32,.91,.36,.04,1]]},
{id:'queen-post-truss-frame',name:'Queen Post Truss Frame',cat:'Structural & Projections',w:11,h:7,depth:30,c1:'#7a4a2b',c2:'#efe6d2',dyn:[{key:'detail',label:'Straining ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['P',[[.04,.80],[.50,.12],[.96,.80]],2],['L',.04,.80,.50,.12,1,.11],['L',.50,.12,.96,.80,1,.11],
 ['R',.03,.78,.94,.09,1],['R',.30,.36,.07,.42,1],['R',.63,.36,.07,.42,1],['R',.30,.36,.40,.08,'1l'],
 ['L',.335,.44,.16,.78,'b',.06],['L',.665,.44,.84,.78,'b',.06],['G',.42,.52,.16,.26],
 ['B',.12,.90,.76,.06,'s'],['T',.34,.92,.32,.04,1]]},
{id:'scissor-truss-ceiling-bay',name:'Scissor Truss Ceiling Bay',cat:'Structural & Projections',w:11,h:6,depth:28,c1:'#5a4632',c2:'#c9a86a',dyn:[{key:'detail',label:'Crossing ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['P',[[.05,.82],[.50,.12],[.95,.82]],'#efe6d2'],['L',.05,.82,.50,.12,1,.11],['L',.50,.12,.95,.82,1,.11],
 ['L',.08,.82,.62,.34,1,.09],['L',.92,.82,.38,.34,1,.09],['R',.04,.80,.92,.08,'1d'],
 ['L',.30,.60,.30,.80,2,.055],['L',.70,.60,.70,.80,2,.055],['C',.50,.50,.05,'b'],
 ['D',.40,.66,.20,.14,'gd'],['T',.32,.90,.36,.05,2]]},
{id:'laminated-timber-arch-rib',name:'Laminated Timber Arch Rib',cat:'Structural & Projections',w:9,h:9,depth:32,c1:'#b07a45',c2:'#333338',dyn:[{key:'detail',label:'Lamination ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['P',[[.10,.96],[.16,.42],[.34,.16],[.58,.08],[.80,.22],[.90,.52],[.90,.96],[.74,.96],[.72,.56],[.58,.34],[.40,.36],[.28,.58],[.26,.96]],1],
 ['L',.20,.62,.30,.34,'1d',.05],['L',.42,.22,.62,.20,'1d',.05],['L',.78,.36,.80,.70,'1d',.05],
 ['G',.40,.48,.24,.38],['L',.52,.48,.52,.86,2,.06],['R',.06,.92,.20,.06,2],['R',.74,.92,.20,.06,2],
 ['C',.16,.94,.04,'b'],['C',.84,.94,.04,'b'],['T',.36,.90,.28,.045,2]]},
{id:'glulam-portal-frame-bay',name:'Glulam Portal Frame Bay',cat:'Structural & Projections',w:10,h:8,depth:34,c1:'#a8743f',c2:'#24406e',dyn:[{key:'detail',label:'Grain ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['D',.18,.24,.64,.68,'gd'],['G',.28,.34,.44,.50],
 ['R',.08,.18,.12,.76,1],['R',.80,.18,.12,.76,1],['P',[[.06,.20],[.50,.06],[.94,.20],[.94,.30],[.50,.17],[.06,.30]],'1l'],
 ['L',.20,.30,.34,.18,'b',.07],['L',.80,.30,.66,.18,'b',.07],['R',.08,.86,.84,.06,2],
 ['C',.14,.24,.04,'k'],['C',.86,.24,.04,'k'],['T',.32,.92,.36,.045,2]]},
{id:'steel-moment-haunch-joint',name:'Steel Moment Haunch Joint',cat:'Structural & Projections',w:8,h:8,depth:28,c1:'#333338',c2:'#c9a86a',dyn:[{key:'detail',label:'Bolt ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['R',.08,.06,.16,.88,1],['R',.08,.06,.84,.15,1],['P',[[.24,.21],[.72,.21],[.24,.68]],'1l'],
 ['L',.24,.68,.72,.21,2,.07],['R',.08,.42,.16,.06,2],['R',.44,.06,.06,.15,2],
 ['C',.16,.14,.04,'b'],['C',.16,.52,.04,'b'],['C',.62,.14,.04,'b'],['C',.84,.14,.04,'b'],
 ['B',.04,.92,.34,.06,'s'],['T',.48,.88,.36,.05,2]]},
{id:'base-plate-anchor-column',name:'Base Plate Anchor Column',cat:'Structural & Projections',w:6,h:9,depth:30,c1:'#46525e',c2:'#b56545',dyn:[{key:'detail',label:'Anchor ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['R',.36,.04,.28,.68,1],['R',.36,.04,.08,.68,'1l'],['R',.56,.04,.08,.68,'1d'],
 ['P',[[.36,.58],[.50,.72],[.50,.84],[.36,.84]],2],['P',[[.64,.58],[.50,.72],[.50,.84],[.64,.84]],'2l'],
 ['B',.14,.84,.72,.07,'k'],['B',.08,.91,.84,.06,'s'],
 ['C',.22,.875,.04,'b'],['C',.78,.875,.04,'b'],['L',.50,.10,.50,.66,'b',.05],['T',.32,.94,.36,.04,2]]},
{id:'gusset-plate-brace-joint',name:'Gusset Plate Brace Joint',cat:'Structural & Projections',w:8,h:8,depth:26,c1:'#3d4a52',c2:'#c9a86a',dyn:[{key:'detail',label:'Gusset bolt ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['D',.06,.06,.88,.88,'gd'],['R',.06,.06,.12,.88,1],['R',.06,.82,.88,.12,1],
 ['P',[[.18,.82],[.18,.34],[.66,.82]],'1l'],['L',.18,.34,.90,.10,2,.10],['L',.42,.82,.90,.34,'m',.08],
 ['C',.28,.72,.04,'b'],['C',.44,.72,.04,'b'],['C',.28,.52,.04,'b'],['C',.72,.28,.04,'b'],
 ['R',.70,.06,.20,.10,1],['T',.30,.88,.44,.05,2]]},
// ───────────── EXTRAS (30) ─────────────
{id:'riser-slot-step-lights',name:'Riser Slot Step Lights',cat:'Extras',w:8,h:5,depth:12,c1:'#d9c8a8',c2:'#333338',dyn:[{key:'detail',label:'Slot ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.06,.72,.88,.20,1],['B',.14,.50,.80,.22,'1l'],['B',.24,.28,.70,.22,1],['B',.36,.06,.58,.22,'1l'],
 ['R',.18,.80,.56,.045,'b'],['R',.28,.58,.50,.045,'b'],['R',.38,.36,.42,.045,'b'],['R',.48,.14,.34,.045,'b'],
 ['W',.46,.82,.07],['W',.54,.60,.07],['T',.24,.93,.52,.04,2]]},
{id:'handrail-led-strip-run',name:'Handrail LED Strip Run',cat:'Extras',w:10,h:5,depth:14,c1:'#333338',c2:'#c9a86a',dyn:[{key:'detail',label:'Baluster ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['P',[[.04,.86],[.96,.30],[.96,.40],[.04,.96]],'s'],['L',.06,.58,.94,.10,1,.10],['L',.06,.66,.94,.18,2,.06],
 ['L',.20,.50,.20,.82,1,.055],['L',.40,.38,.40,.70,1,.055],['L',.60,.27,.60,.58,1,.055],['L',.80,.16,.80,.46,1,.055],
 ['W',.30,.48,.08],['W',.62,.30,.08],['C',.08,.60,.04,'b'],['T',.28,.90,.44,.05,2]]},
{id:'soffit-downlight-grid-panel',name:'Soffit Downlight Grid Panel',cat:'Extras',w:10,h:4,depth:16,c1:'#f2ecdd',c2:'#333338',dyn:[{key:'detail',label:'Downlight ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['B',.03,.14,.94,.34,1],['R',.03,.48,.94,.08,'1d'],
 ['C',.16,.31,.055,2],['C',.36,.31,.055,2],['C',.56,.31,.055,2],['C',.76,.31,.055,2],['C',.90,.31,.045,2],
 ['W',.16,.68,.09],['W',.46,.68,.09],['W',.76,.68,.09],['L',.08,.84,.92,.84,'b',.05],['T',.28,.88,.44,.06,2]]},
{id:'eyeball-spotlight-pair',name:'Eyeball Spotlight Pair',cat:'Extras',w:7,h:5,depth:18,c1:'#2b2b30',c2:'#c9a86a',dyn:[{key:'detail',label:'Beam ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['B',.08,.08,.84,.16,1],['R',.20,.24,.16,.20,1],['R',.64,.24,.16,.20,1],
 ['C',.28,.50,.11,2],['C',.72,.50,.11,2],['C',.28,.50,.055,'w'],['C',.72,.50,.055,'w'],
 ['P',[[.20,.60],[.36,.60],[.46,.94],[.10,.94]],'#ffe2ae'],['P',[[.64,.60],[.80,.60],[.90,.94],[.54,.94]],'#ffe2ae'],
 ['W',.28,.82,.08],['T',.34,.92,.32,.05,2]]},
{id:'track-spotlight-rail-canopy',name:'Track Spotlight Rail Canopy',cat:'Extras',w:10,h:5,depth:20,c1:'#333338',c2:'#b56545',dyn:[{key:'detail',label:'Spot head ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['P',[[.04,.16],[.96,.08],[.96,.24],[.04,.32]],2],['R',.10,.34,.80,.07,1],
 ['R',.18,.41,.10,.18,1],['R',.45,.41,.10,.18,1],['R',.72,.41,.10,.18,1],
 ['C',.23,.64,.06,'b'],['C',.50,.64,.06,'b'],['C',.77,.64,.06,'b'],
 ['W',.23,.82,.09],['W',.50,.82,.09],['W',.77,.82,.09],['T',.30,.92,.40,.05,2]]},
{id:'picture-light-brass-bar',name:'Picture Light Brass Bar',cat:'Extras',w:7,h:7,depth:16,c1:'#c9a86a',c2:'#24406e',dyn:[{key:'detail',label:'Glow ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['R',.16,.26,.68,.58,2],['R',.23,.33,.54,.44,'c'],['P',[[.30,.76],[.50,.44],[.70,.76]],'#b56545'],
 ['C',.50,.40,.07,'b'],['R',.12,.12,.76,.09,1],['L',.24,.21,.24,.28,1,.06],['L',.76,.21,.76,.28,1,.06],
 ['W',.50,.18,.10],['R',.16,.84,.68,.05,1],['T',.30,.90,.40,.05,1]]},
{id:'blade-sign-double-face-disc',name:'Blade Sign Double-Face Disc',cat:'Extras',w:6,h:8,depth:18,c1:'#7a2e35',c2:'#c9a86a',dyn:[{key:'detail',label:'Rim ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['R',.06,.06,.10,.88,'k'],['L',.16,.16,.58,.16,'k',.08],['L',.16,.34,.44,.16,'k',.055],
 ['C',.62,.46,.30,1],['C',.62,.46,.22,'c'],['C',.62,.46,.12,2],['C',.62,.46,.05,1],
 ['W',.62,.46,.12],['R',.06,.88,.24,.06,2],['C',.11,.12,.04,'b'],['T',.38,.86,.44,.05,2]]},
{id:'hanging-sign-chain-bracket',name:'Hanging Sign Chain Bracket',cat:'Extras',w:7,h:8,depth:16,c1:'#24406e',c2:'#c9a86a',dyn:[{key:'detail',label:'Chain link ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['R',.08,.04,.10,.92,'k'],['L',.18,.12,.88,.12,'k',.08],['P',[[.18,.36],[.18,.14],[.52,.14]],'#333338'],
 ['L',.34,.14,.34,.38,2,.045],['L',.78,.14,.78,.38,2,.045],['C',.34,.24,.035,2],['C',.78,.24,.035,2],
 ['B',.22,.38,.68,.40,1],['R',.32,.50,.48,.07,'c'],['R',.40,.65,.32,.06,2],['T',.36,.84,.40,.05,2]]},
{id:'projecting-letter-cube-sign',name:'Projecting Letter Cube Sign',cat:'Extras',w:6,h:8,depth:30,c1:'#f2ecdd',c2:'#b56545',dyn:[{key:'detail',label:'Cube edge ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['R',.08,.05,.10,.90,'k'],['L',.18,.18,.44,.18,'k',.07],['L',.18,.72,.44,.72,'k',.07],
 ['B',.36,.16,.52,.56,1],['R',.48,.28,.28,.32,2],['L',.62,.28,.62,.60,'c',.08],['L',.48,.44,.76,.44,'c',.08],
 ['W',.62,.44,.10],['R',.08,.90,.28,.05,2],['C',.13,.12,.04,'b'],['T',.40,.82,.40,.05,2]]},
{id:'backlit-fascia-letter-band',name:'Backlit Fascia Letter Band',cat:'Extras',w:11,h:3.5,depth:14,c1:'#2b2b30',c2:'#c9a86a',dyn:[{key:'detail',label:'Letter ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['B',.02,.18,.96,.46,1],['R',.06,.24,.88,.34,'1l'],
 ['R',.12,.32,.07,.18,2],['R',.26,.32,.07,.18,'c'],['R',.40,.32,.07,.18,2],['R',.54,.32,.07,.18,'c'],
 ['R',.68,.32,.07,.18,2],['R',.82,.32,.07,.18,'c'],['W',.50,.41,.14],
 ['L',.06,.72,.94,.72,'b',.06],['T',.24,.80,.52,.08,2]]},
{id:'neon-outline-arch-sign',name:'Neon Outline Arch Sign',cat:'Extras',w:7,h:8,depth:12,c1:'#333338',c2:'#e88ca0',dyn:[{key:'detail',label:'Tube ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['B',.12,.06,.76,.82,1],['A',.24,.16,.52,.58,'gd'],['A',.30,.22,.40,.46,'#3d4a52'],
 ['L',.30,.68,.30,.34,2,.07],['L',.70,.68,.70,.34,2,.07],['L',.38,.46,.62,.46,'#ffe2ae',.07],
 ['C',.50,.34,.06,2],['W',.50,.50,.16],['R',.20,.82,.60,.05,2],['T',.32,.90,.36,.045,2]]},
{id:'brass-directory-board-panel',name:'Brass Directory Board Panel',cat:'Extras',w:6,h:9,depth:14,c1:'#8a6a35',c2:'#2b2b30',dyn:[{key:'detail',label:'Directory row ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['B',.14,.04,.72,.88,1],['R',.22,.12,.56,.72,'c'],['R',.28,.18,.44,.08,2],
 ['L',.30,.36,.70,.36,'1d',.05],['L',.30,.48,.62,.48,'1d',.05],['L',.30,.60,.68,.60,'1d',.05],['L',.30,.72,.56,.72,'1d',.05],
 ['C',.50,.22,.04,'b'],['W',.50,.10,.07],['B',.08,.92,.84,.05,'k'],['T',.32,.88,.36,.04,2]]},
{id:'address-pillar-light-cap',name:'Address Pillar Light Cap',cat:'Extras',w:4.5,h:9,depth:24,c1:'#c9b393',c2:'#333338',dyn:[{key:'detail',label:'Pillar ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['B',.18,.28,.64,.64,1],['H',.24,.36,.52,.48,'stone','1m'],['R',.30,.44,.40,.20,2],
 ['R',.38,.50,.24,.08,'c'],['P',[[.12,.28],[.88,.28],[.74,.12],[.26,.12]],'k'],
 ['R',.34,.16,.32,.10,'b'],['W',.50,.20,.12],['B',.10,.92,.80,.06,'s'],
 ['L',.24,.74,.76,.74,'1d',.05],['T',.34,.82,.32,.045,'b']]},
{id:'intercom-camera-post',name:'Intercom Camera Post',cat:'Extras',w:4,h:9,depth:18,c1:'#46525e',c2:'#c9a86a',dyn:[{key:'detail',label:'Keypad ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.30,.10,.40,.82,1],['R',.36,.16,.28,.18,'gd'],['C',.50,.25,.07,'k'],['C',.50,.25,.035,'g'],
 ['R',.38,.40,.24,.10,'c'],['C',.43,.58,.035,2],['C',.57,.58,.035,2],['C',.43,.68,.035,2],['C',.57,.68,.035,2],
 ['W',.50,.12,.07],['B',.16,.92,.68,.06,'s'],['T',.36,.82,.28,.045,2]]},
{id:'parcel-box-steel-cabinet',name:'Parcel Box Steel Cabinet',cat:'Extras',w:7,h:8,depth:28,c1:'#5a626b',c2:'#c9a86a',dyn:[{key:'detail',label:'Locker ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.10,.06,.80,.82,1],['R',.18,.14,.64,.16,'1l'],['R',.18,.36,.64,.20,'1m'],['R',.18,.62,.64,.18,'1l'],
 ['R',.34,.20,.32,.045,'k'],['C',.74,.46,.04,2],['C',.74,.71,.04,2],['L',.18,.33,.82,.33,'k',.05],
 ['W',.50,.10,.07],['B',.06,.88,.88,.07,'s'],['T',.30,.92,.40,.04,2]]},
{id:'meter-box-louvre-door',name:'Meter Box Louvre Door',cat:'Extras',w:6,h:8,depth:16,c1:'#8a8f94',c2:'#333338',dyn:[{key:'detail',label:'Louvre ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['B',.14,.06,.72,.82,'s'],['R',.22,.14,.56,.66,1],['S',.28,.22,.44,.40,7,'h',2],
 ['R',.34,.68,.32,.07,'c'],['C',.72,.70,.04,'b'],['L',.22,.14,.22,.80,2,.06],
 ['R',.14,.02,.72,.06,2],['W',.50,.10,.06],['B',.08,.88,.84,.06,'k'],['T',.32,.92,.36,.04,2]]},
{id:'condenser-fan-grille-cabinet',name:'Condenser Fan Grille Cabinet',cat:'Extras',w:8,h:7,depth:30,c1:'#d8d2c2',c2:'#46525e',dyn:[{key:'detail',label:'Grille ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['B',.08,.10,.84,.72,1],['C',.42,.46,.26,2],['C',.42,.46,.19,'1l'],['C',.42,.46,.07,2],
 ['L',.42,.46,.42,.24,'k',.06],['L',.42,.46,.60,.58,'k',.06],['L',.42,.46,.24,.58,'k',.06],
 ['S',.72,.20,.14,.52,6,'h',2],['R',.14,.84,.72,.06,'k'],['R',.20,.90,.12,.07,'m'],['R',.68,.90,.12,.07,'m'],
 ['T',.28,.86,.44,.04,2]]},
{id:'exhaust-fan-louvre-hood',name:'Exhaust Fan Louvre Hood',cat:'Extras',w:7,h:7,depth:26,c1:'#b8bcc0',c2:'#7a2e35',dyn:[{key:'detail',label:'Hood ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.16,.22,.68,.58,1],['P',[[.10,.24],[.90,.24],[.78,.08],[.22,.08]],2],
 ['C',.50,.51,.22,'gd'],['C',.50,.51,.07,'m'],['L',.50,.51,.50,.32,'k',.06],['L',.50,.51,.66,.62,'k',.06],['L',.50,.51,.34,.62,'k',.06],
 ['S',.24,.72,.52,.10,4,'h',2],['B',.10,.86,.80,.07,'s'],['T',.32,.90,.36,.04,2]]},
{id:'kitchen-duct-cowl-vent',name:'Kitchen Duct Cowl Vent',cat:'Extras',w:6,h:9,depth:28,c1:'#9aa0a6',c2:'#b56545',dyn:[{key:'detail',label:'Duct seam ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['R',.34,.34,.32,.58,1],['E',.50,.34,.30,.10,2],['P',[[.20,.34],[.80,.34],[.64,.14],[.36,.14]],'2l'],
 ['C',.50,.12,.09,'m'],['L',.42,.42,.42,.88,'1d',.05],['L',.58,.42,.58,.88,'1d',.05],
 ['R',.28,.54,.44,.06,2],['R',.28,.74,.44,.06,2],['B',.18,.90,.64,.07,'s'],['T',.36,.84,.28,.04,2]]},
{id:'bathroom-vent-flap-grille',name:'Bathroom Vent Flap Grille',cat:'Extras',w:6,h:6,depth:14,c1:'#f2ecdd',c2:'#46525e',dyn:[{key:'detail',label:'Flap ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['B',.12,.12,.76,.68,1],['R',.20,.20,.60,.52,'gd'],
 ['P',[[.24,.30],[.76,.24],[.76,.34],[.24,.40]],2],['P',[[.24,.48],[.76,.42],[.76,.52],[.24,.58]],'2l'],
 ['P',[[.24,.66],[.76,.60],[.76,.70],[.24,.76]],2],['C',.18,.18,.035,'b'],['C',.82,.18,.035,'b'],
 ['R',.28,.84,.44,.05,'s'],['W',.50,.90,.06],['T',.34,.88,.32,.04,2]]},
{id:'soffit-vent-strip-panel',name:'Soffit Vent Strip Panel',cat:'Extras',w:11,h:3.5,depth:14,c1:'#e8dfca',c2:'#333338',dyn:[{key:'detail',label:'Vent slot ticks',min:0,max:12,step:1,def:10}],states:['Standard','Lit'],parts:[
 ['B',.02,.20,.96,.36,1],['S',.08,.28,.84,.20,18,'v',2],['R',.02,.56,.96,.08,'1d'],
 ['L',.06,.72,.94,.72,'b',.05],['C',.10,.38,.035,'b'],['C',.90,.38,.035,'b'],
 ['D',.14,.78,.72,.16,'gd'],['W',.50,.84,.08],['T',.28,.84,.44,.06,2]]},
{id:'gable-vent-sunburst-grille',name:'Gable Vent Sunburst Grille',cat:'Extras',w:8,h:7,depth:16,c1:'#efe6d2',c2:'#8a5a33',dyn:[{key:'detail',label:'Ray ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['P',[[.06,.92],[.50,.08],[.94,.92]],1],['P',[[.20,.84],[.50,.28],[.80,.84]],'gd'],
 ['L',.50,.82,.50,.34,2,.06],['L',.50,.82,.30,.44,2,.055],['L',.50,.82,.70,.44,2,.055],
 ['L',.50,.82,.22,.66,2,.055],['L',.50,.82,.78,.66,2,.055],['E',.50,.84,.16,.06,2],
 ['R',.04,.90,.92,.07,'s'],['C',.50,.20,.04,'b'],['T',.34,.93,.32,.04,2]]},
{id:'foundation-vent-brick-grille',name:'Foundation Vent Brick Grille',cat:'Extras',w:9,h:4.5,depth:16,c1:'#a85f3f',c2:'#333338',dyn:[{key:'detail',label:'Grille ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['B',.04,.14,.92,.62,1],['H',.08,.20,.84,.50,'brick','1m'],['R',.28,.28,.44,.38,'gd'],
 ['S',.32,.32,.36,.30,6,'v','m'],['R',.24,.24,.52,.06,'s'],['R',.24,.66,.52,.06,'s'],
 ['C',.16,.46,.04,'b'],['C',.84,.46,.04,'b'],['B',.02,.80,.96,.10,'s'],['T',.30,.84,.40,.05,2]]},
{id:'dryer-vent-hood-flap',name:'Dryer Vent Hood Flap',cat:'Extras',w:5.5,h:6,depth:22,c1:'#d8d2c2',c2:'#7a2e35',dyn:[{key:'detail',label:'Flap ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
 ['B',.16,.18,.68,.58,1],['P',[[.10,.22],[.90,.22],[.76,.06],[.24,.06]],2],
 ['P',[[.26,.34],[.74,.34],[.68,.62],[.32,.62]],'gd'],['L',.32,.62,.68,.62,'b',.07],
 ['L',.40,.40,.38,.58,'m',.045],['L',.60,.40,.62,.58,'m',.045],['R',.28,.70,.44,.06,2],
 ['C',.22,.26,.035,'b'],['C',.78,.26,.035,'b'],['B',.12,.84,.76,.08,'s'],['T',.34,.88,.32,.04,2]]},
{id:'intake-louvre-rain-hood',name:'Intake Louvre Rain Hood',cat:'Extras',w:8,h:7,depth:30,c1:'#46525e',c2:'#c9a86a',dyn:[{key:'detail',label:'Blade ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['B',.14,.26,.72,.58,1],['P',[[.06,.30],[.94,.18],[.94,.30],[.06,.44]],2],
 ['S',.22,.38,.56,.38,6,'h','m'],['L',.14,.84,.86,.84,'b',.06],['R',.20,.88,.60,.06,'s'],
 ['C',.20,.32,.04,'b'],['C',.80,.24,.04,'b'],['W',.50,.92,.07],['T',.32,.90,.36,.04,2]]},
{id:'frameless-glass-door-canopy',name:'Frameless Glass Door Canopy',cat:'Extras',w:9,h:6,depth:38,c1:'#b9d2da',c2:'#333338',dyn:[{key:'detail',label:'Spider fitting ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
 ['D',.24,.34,.52,.62,'gd'],['G',.32,.42,.36,.54],['L',.50,.42,.50,.96,2,.06],
 ['P',[[.06,.34],[.94,.20],[.94,.30],[.06,.44]],'g'],['L',.06,.44,.94,.30,2,.07],
 ['L',.18,.40,.18,.14,2,.045],['L',.82,.27,.82,.08,2,.045],['C',.18,.38,.04,'b'],['C',.82,.26,.04,'b'],
 ['W',.50,.36,.09],['B',.16,.94,.68,.05,'s'],['T',.34,.90,.32,.04,2]]},
{id:'aluminium-composite-entry-canopy',name:'Aluminium Composite Entry Canopy',cat:'Extras',w:10,h:6,depth:40,c1:'#24406e',c2:'#c9a86a',dyn:[{key:'detail',label:'Panel seam ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
 ['D',.28,.40,.44,.56,'gd'],['G',.36,.48,.28,.48],
 ['P',[[.04,.36],[.96,.36],[.88,.18],[.12,.18]],1],['B',.04,.36,.92,.10,'1l'],
 ['L',.34,.20,.30,.36,2,.05],['L',.66,.20,.70,.36,2,.05],['R',.12,.46,.08,.50,1],['R',.80,.46,.08,.50,1],
 ['W',.30,.52,.08],['W',.70,.52,.08],['B',.20,.94,.60,.05,'s'],['T',.34,.88,.32,.04,2]]},
{id:'barrel-vault-polycarbonate-canopy',name:'Barrel Vault Polycarbonate Canopy',cat:'Extras',w:10,h:6,depth:38,c1:'#c7d6dc',c2:'#46525e',dyn:[{key:'detail',label:'Vault rib ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['D',.26,.44,.48,.52,'gd'],['G',.34,.52,.32,.44],['A',.06,.14,.88,.34,'g'],
 ['L',.22,.20,.22,.46,2,.055],['L',.50,.14,.50,.48,2,.055],['L',.78,.20,.78,.46,2,.055],
 ['R',.04,.44,.92,.07,2],['R',.10,.51,.08,.45,2],['R',.82,.51,.08,.45,2],
 ['W',.50,.40,.10],['B',.20,.94,.60,.05,'s'],['T',.34,.89,.32,.04,2]]},
{id:'retractable-fabric-awning-arms',name:'Retractable Fabric Awning Arms',cat:'Extras',w:10,h:6,depth:36,c1:'#7a2e35',c2:'#f2ecdd',dyn:[{key:'detail',label:'Stripe ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
 ['D',.22,.46,.56,.50,'gd'],['G',.30,.54,.40,.42],
 ['P',[[.06,.42],[.94,.42],[.84,.16],[.16,.16]],1],['P',[[.28,.16],[.40,.16],[.36,.42],[.22,.42]],2],
 ['P',[[.58,.16],[.70,.16],[.72,.42],[.60,.42]],2],['R',.04,.42,.92,.07,'1d'],
 ['L',.14,.49,.34,.72,'k',.055],['L',.86,.49,.66,.72,'k',.055],['C',.14,.46,.04,'b'],['C',.86,.46,.04,'b'],
 ['T',.34,.90,.32,.05,1]]},
{id:'motorised-louvre-canopy-panel',name:'Motorised Louvre Canopy Panel',cat:'Extras',w:10,h:6,depth:38,c1:'#333338',c2:'#c9a86a',dyn:[{key:'detail',label:'Louvre blade ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
 ['D',.26,.48,.48,.48,'gd'],['G',.34,.56,.32,.40],
 ['P',[[.06,.42],[.94,.30],[.94,.42],[.06,.54]],1],['S',.12,.34,.76,.12,9,'v',2],
 ['R',.08,.54,.08,.42,1],['R',.84,.46,.08,.50,1],['L',.12,.62,.34,.50,'b',.05],['L',.88,.54,.66,.46,'b',.05],
 ['W',.50,.52,.09],['B',.20,.94,.60,.05,'s'],['T',.34,.89,.32,.04,2]]},
];
