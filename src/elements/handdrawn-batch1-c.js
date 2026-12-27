// PopFacade Batch 1C — hand-drawn gates, cladding, structural.
// Each definition individually authored: literal geometry, unique silhouette.
// No greenery anywhere: compound walls are stone / metal / concrete / brick.
export const BATCH1_C=[
{id:'cantilever-timber-driveway-gate',name:'Cantilever Timber Driveway Gate',cat:'Gates & Compound',w:15,h:7,depth:14,c1:'#b98a5e',c2:'#33383f',dyn:[{key:'detail',label:'Plank shadow gaps',min:0,max:12,step:1,def:6}],states:['Closed','Open'],parts:[
['B',0,.06,.07,.94,'s'],['B',.93,.06,.07,.94,'s'],['R',-.01,.02,.09,.07,'k'],['R',.92,.02,.09,.07,'k'],
['H',.09,.16,.82,.68,'wood',1],['R',.09,.16,.82,.05,2],['R',.09,.79,.82,.05,2],['L',.09,.84,.91,.16,2,.09],
['R',.86,.44,.035,.16,'b'],['C',.875,.52,.014,'b'],['T',.12,.22,.76,.56,'1d'],['R',.07,.9,.86,.035,2]]},
{id:'twin-leaf-steel-frame-gate',name:'Twin Leaf Steel Frame Gate',cat:'Gates & Compound',w:14,h:8,depth:10,c1:'#e6ddcb',c2:'#2f3842',dyn:[{key:'detail',label:'Frame rivets',min:0,max:12,step:1,def:8}],states:['Closed','Lit'],parts:[
['B',0,0,.06,1,1],['B',.94,0,.06,1,1],['R',-.015,-.02,.09,.06,'1d'],['R',.925,-.02,.09,.06,'1d'],
['D',.08,.1,.4,.8,'gd'],['D',.52,.1,.4,.8,'gd'],['S',.1,.13,.36,.74,7,'v',2],['S',.54,.13,.36,.74,7,'v',2],
['R',.485,.1,.03,.8,'b'],['C',.47,.52,.016,'b'],['C',.53,.52,.016,'b'],['T',.1,.86,.8,.05,'b']]},
{id:'arched-top-iron-swing-gate',name:'Arched Top Iron Swing Gate',cat:'Gates & Compound',w:12,h:9,depth:9,c1:'#d9c9a8',c2:'#23262b',dyn:[{key:'detail',label:'Spear finials',min:0,max:12,step:1,def:7}],states:['Closed','Open'],parts:[
['B',0,.08,.09,.92,1],['B',.91,.08,.09,.92,1],['C',.045,.06,.035,'b'],['C',.955,.06,.035,'b'],
['A',.11,.04,.78,.9,'gd'],['S',.16,.2,.68,.68,9,'v',2],['L',.11,.38,.89,.38,2,.07],['L',.11,.68,.89,.68,2,.07],
['C',.5,.3,.07,2],['C',.5,.3,.038,'b'],['R',.485,.55,.03,.2,'b'],['T',.18,.12,.64,.1,'b']]},
{id:'stone-pier-brass-inlay-gate',name:'Stone Pier Brass Inlay Gate',cat:'Gates & Compound',w:13,h:8,depth:18,c1:'#c9b393',c2:'#3c342a',dyn:[{key:'detail',label:'Brass inlay studs',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
['H',0,.04,.13,.96,'stone',1],['H',.87,.04,.13,.96,'stone',1],['R',-.02,0,.17,.07,'1d'],['R',.85,0,.17,.07,'1d'],
['R',.15,.14,.7,.72,2],['L',.15,.14,.85,.86,'b',.06],['L',.15,.86,.85,.14,'b',.06],['R',.15,.47,.7,.05,'b'],
['W',.065,.3,.045],['W',.935,.3,.045],['R',.045,.24,.04,.12,'k'],['T',.2,.2,.6,.08,'b']]},
{id:'perforated-bronze-swing-gate',name:'Perforated Bronze Swing Gate',cat:'Gates & Compound',w:12,h:7.5,depth:8,c1:'#a87c50',c2:'#2e2a26',dyn:[{key:'detail',label:'Perforation rows',min:0,max:12,step:1,def:6}],states:['Closed','Lit'],parts:[
['B',0,.05,.055,.95,2],['B',.945,.05,.055,.95,2],['H',.07,.1,.4,.8,'perforated',1],['H',.53,.1,.4,.8,'perforated',1],
['R',.07,.1,.86,.045,2],['R',.07,.855,.86,.045,2],['R',.485,.1,.03,.8,2],['P',[[.07,.9],[.47,.9],[.47,.78]],'1d'],
['P',[[.93,.9],[.53,.9],[.53,.78]],'1d'],['R',.455,.46,.09,.035,'b'],['T',.12,.16,.76,.68,'1d']]},
{id:'vertical-bar-estate-gate',name:'Vertical Bar Estate Gate',cat:'Gates & Compound',w:16,h:8,depth:12,c1:'#efe6d4',c2:'#1f2a3a',dyn:[{key:'detail',label:'Bar finials',min:0,max:12,step:1,def:10}],states:['Closed','Open'],parts:[
['B',0,0,.05,1,1],['B',.95,0,.05,1,1],['P',[[0,0],[.025,-.05],[.05,0]],'1d'],['P',[[.95,0],[.975,-.05],[1,0]],'1d'],
['S',.07,.14,.86,.72,13,'v',2],['L',.07,.2,.93,.2,2,.08],['L',.07,.8,.93,.8,2,.08],
['P',[[.36,.86],[.5,.14],[.64,.86]],'n'],['C',.5,.5,.055,'b'],['R',.49,.62,.02,.14,'b'],['T',.09,.08,.82,.08,'b']]},
{id:'solid-panel-pivot-gate',name:'Solid Panel Pivot Gate',cat:'Gates & Compound',w:11,h:8,depth:16,c1:'#8d9299',c2:'#26292e',dyn:[{key:'detail',label:'Panel seam ticks',min:0,max:12,step:1,def:4}],states:['Closed','Ajar'],parts:[
['B',.02,.04,.1,.96,'s'],['R',.12,.08,.76,.84,1],['R',.12,.08,.76,.1,'1l'],['R',.12,.82,.76,.1,'1d'],
['L',.31,.08,.31,.92,'1d',.05],['L',.5,.08,.5,.92,'1d',.05],['L',.69,.08,.69,.92,'1d',.05],
['C',.17,.5,.028,2],['R',.8,.38,.028,.26,'b'],['R',.88,.08,.05,.84,2],['T',.16,.14,.68,.06,2]]},
{id:'wicket-within-leaf-gate',name:'Wicket Within Leaf Gate',cat:'Gates & Compound',w:13,h:7,depth:9,c1:'#7a4a34',c2:'#2b2f36',dyn:[{key:'detail',label:'Hinge straps',min:0,max:12,step:1,def:4}],states:['Closed','Lit'],parts:[
['B',0,.03,.06,.97,'s'],['B',.94,.03,.06,.97,'s'],['H',.08,.1,.84,.8,'wood',1],['R',.08,.1,.84,.05,2],
['R',.08,.85,.84,.05,2],['O',.58,.22,.26,.68],['A',.6,.24,.22,.64,'1d'],['C',.795,.56,.015,'b'],
['L',.08,.3,.34,.3,2,.09],['L',.08,.72,.34,.72,2,.09],['R',.4,.44,.05,.14,'b'],['T',.12,.16,.4,.06,'b']]},
{id:'chevron-plank-driveway-gate',name:'Chevron Plank Driveway Gate',cat:'Gates & Compound',w:14,h:7,depth:10,c1:'#c39a6b',c2:'#40342a',dyn:[{key:'detail',label:'Chevron joints',min:0,max:12,step:1,def:6}],states:['Closed','Open'],parts:[
['B',0,.05,.06,.95,2],['B',.94,.05,.06,.95,2],['R',.08,.12,.84,.76,1],
['P',[[.08,.12],[.5,.5],[.5,.88],[.08,.88]],'1d'],['P',[[.92,.12],[.5,.5],[.5,.88],[.92,.88]],'1l'],
['L',.08,.3,.5,.62,'2',.05],['L',.92,.3,.5,.62,'2',.05],['L',.08,.56,.5,.84,'2',.05],['L',.92,.56,.5,.84,'2',.05],
['R',.485,.12,.03,.76,2],['R',.44,.46,.12,.035,'b'],['T',.12,.16,.76,.06,2]]},
{id:'stepped-gabion-compound-wall',name:'Stepped Gabion Compound Wall',cat:'Gates & Compound',w:15,h:7,depth:24,c1:'#9a8f7d',c2:'#3a3f46',dyn:[{key:'detail',label:'Cage tie wires',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['H',0,.34,.34,.66,'stone',1],['H',.34,.2,.33,.8,'stone','1m'],['H',.67,.08,.33,.92,'stone','1d'],
['R',0,.3,.34,.05,2],['R',.34,.16,.33,.05,2],['R',.67,.04,.33,.05,2],
['L',.17,.34,.17,1,2,.05],['L',.505,.2,.505,1,2,.05],['L',.835,.08,.835,1,2,.05],
['R',.44,.02,.12,.1,'k'],['W',.5,.07,.04],['T',.04,.42,.92,.5,2]]},
{id:'brick-jali-compound-wall',name:'Brick Jali Compound Wall',cat:'Gates & Compound',w:14,h:7.5,depth:14,c1:'#b56545',c2:'#e8dcc2',dyn:[{key:'detail',label:'Jali openings',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
['B',0,.06,.07,.94,1],['B',.93,.06,.07,.94,1],['R',-.01,.02,.09,.06,2],['R',.92,.02,.09,.06,2],
['H',.09,.14,.82,.62,'brick',1],['R',.09,.76,.82,.16,'1d'],['R',.07,.1,.86,.05,2],
['D',.2,.3,.1,.28,'gd'],['D',.45,.3,.1,.28,'gd'],['D',.7,.3,.1,.28,'gd'],['T',.12,.18,.76,.08,2],['R',.07,.92,.86,.04,2]]},
{id:'concrete-block-screen-wall',name:'Concrete Block Screen Wall',cat:'Gates & Compound',w:13,h:7,depth:12,c1:'#cfc9bb',c2:'#4a4d52',dyn:[{key:'detail',label:'Block shadow slots',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['H',0,.12,1,.76,'concrete',1],['R',0,.06,1,.07,2],['R',0,.88,1,.12,'1d'],
['D',.08,.26,.16,.2,'gd'],['D',.3,.26,.16,.2,'gd'],['D',.52,.26,.16,.2,'gd'],['D',.74,.26,.16,.2,'gd'],
['D',.19,.56,.16,.2,'gd'],['D',.41,.56,.16,.2,'gd'],['D',.63,.56,.16,.2,'gd'],['T',.05,.16,.9,.06,2]]},
{id:'metal-fin-compound-fence',name:'Metal Fin Compound Fence',cat:'Gates & Compound',w:15,h:7,depth:18,c1:'#5d6a76',c2:'#22262c',dyn:[{key:'detail',label:'Fin edge highlights',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
['R',0,.88,1,.12,'s'],['S',.03,.1,.94,.78,11,'v',1],['R',0,.06,1,.05,2],['R',0,.84,1,.045,2],
['P',[[.03,.88],[.12,.1],[.2,.88]],'1d'],['P',[[.8,.88],[.89,.1],[.97,.88]],'1l'],
['R',.46,.02,.08,.1,'k'],['W',.5,.07,.035],['L',.03,.5,.97,.5,2,.04],['T',.06,.14,.88,.66,'1l']]},
{id:'stone-clad-wall-stone-coping',name:'Stone Clad Wall Stone Coping',cat:'Gates & Compound',w:14,h:6.5,depth:20,c1:'#b7a586',c2:'#54483a',dyn:[{key:'detail',label:'Coping joints',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
['H',.02,.22,.96,.7,'stone',1],['B',0,.12,1,.11,'1l'],['R',0,.92,1,.08,'1d'],
['B',.44,.02,.12,.12,2],['R',.47,.05,.06,.06,'b'],['W',.5,.08,.05],
['L',.26,.22,.26,.92,'1d',.05],['L',.5,.22,.5,.92,'1d',.05],['L',.74,.22,.74,.92,'1d',.05],
['R',.08,.6,.84,.035,'1d'],['T',.05,.14,.9,.05,2]]},
{id:'recessed-gatehouse-niche',name:'Recessed Gatehouse Niche',cat:'Gates & Compound',w:10,h:9,depth:36,c1:'#e2d5ba',c2:'#6e4a35',dyn:[{key:'detail',label:'Niche shelf ticks',min:0,max:12,step:1,def:4}],states:['Standard','Lit'],parts:[
['B',0,0,1,1,1],['D',.18,.14,.64,.86,'gd'],['A',.26,.22,.48,.62,2],['G',.32,.3,.36,.34],
['R',.26,.68,.48,.05,'b'],['R',.3,.78,.4,.16,'1d'],['R',.08,.06,.84,.05,'1d'],
['W',.5,.18,.06],['R',.47,.1,.06,.1,'k'],['C',.68,.56,.016,'b'],['T',.22,.86,.56,.06,'b']]},
{id:'double-gate-arched-transom',name:'Double Gate Arched Transom',cat:'Gates & Compound',w:13,h:9,depth:11,c1:'#ded2ba',c2:'#31363d',dyn:[{key:'detail',label:'Transom spokes',min:0,max:12,step:1,def:7}],states:['Closed','Lit'],parts:[
['B',0,.1,.07,.9,1],['B',.93,.1,.07,.9,1],['A',.09,.03,.82,.42,'gd'],['S',.14,.14,.72,.26,9,'v',2],
['R',.09,.42,.82,.05,2],['H',.09,.47,.39,.45,'slat',2],['H',.52,.47,.39,.45,'slat',2],
['R',.485,.42,.03,.5,'b'],['C',.5,.24,.045,'b'],['R',.45,.66,.1,.03,'b'],['T',.14,.08,.72,.08,'b'],['R',.07,.92,.86,.04,2]]},
{id:'overhead-track-yard-gate',name:'Overhead Track Yard Gate',cat:'Gates & Compound',w:15,h:8,depth:13,c1:'#7d8894',c2:'#2a2e34',dyn:[{key:'detail',label:'Roller hangers',min:0,max:12,step:1,def:6}],states:['Closed','Open'],parts:[
['B',0,.12,.06,.88,'s'],['B',.94,.12,.06,.88,'s'],['R',-.02,.04,1.04,.07,2],['C',.2,.145,.028,'b'],['C',.5,.145,.028,'b'],['C',.8,.145,.028,'b'],
['H',.08,.2,.84,.66,'slat',1],['R',.08,.2,.84,.05,2],['R',.08,.81,.84,.05,2],['L',.08,.86,.92,.2,'1d',.06],
['R',.84,.48,.04,.18,'b'],['T',.1,.1,.8,.05,'b']]},
{id:'louvered-privacy-gate',name:'Louvered Privacy Gate',cat:'Gates & Compound',w:11,h:8,depth:10,c1:'#a9714b',c2:'#2f3339',dyn:[{key:'detail',label:'Louvre blade ticks',min:0,max:12,step:1,def:9}],states:['Closed','Lit'],parts:[
['B',0,.04,.07,.96,2],['B',.93,.04,.07,.96,2],['S',.09,.12,.38,.76,8,'h',1],['S',.53,.12,.38,.76,8,'h','1m'],
['R',.09,.12,.82,.05,2],['R',.09,.83,.82,.05,2],['R',.485,.12,.03,.76,2],
['R',.43,.45,.14,.035,'b'],['W',.035,.16,.035],['R',.018,.1,.035,.1,'k'],['T',.12,.16,.76,.68,'1d']]},
{id:'diagonal-crossbuck-gate',name:'Diagonal Crossbuck Gate',cat:'Gates & Compound',w:13,h:7,depth:9,c1:'#c8a06e',c2:'#4b3a2c',dyn:[{key:'detail',label:'Plank nail rows',min:0,max:12,step:1,def:6}],states:['Closed','Open'],parts:[
['B',0,.03,.06,.97,2],['B',.94,.03,.06,.97,2],['H',.08,.12,.84,.76,'wood',1],
['P',[[.08,.12],[.2,.12],[.92,.76],[.92,.88],[.8,.88],[.08,.24]],2],
['P',[[.92,.12],[.8,.12],[.08,.76],[.08,.88],[.2,.88],[.92,.24]],'2m'],
['R',.08,.12,.84,.05,2],['R',.08,.83,.84,.05,2],['C',.5,.5,.04,'b'],['R',.82,.44,.035,.14,'b'],['T',.12,.17,.76,.06,'b']]},
{id:'circular-medallion-gate',name:'Circular Medallion Gate',cat:'Gates & Compound',w:12,h:8,depth:10,c1:'#e9e0cc',c2:'#26303e',dyn:[{key:'detail',label:'Medallion rivets',min:0,max:12,step:1,def:8}],states:['Closed','Lit'],parts:[
['B',0,.05,.07,.95,1],['B',.93,.05,.07,.95,1],['R',.09,.14,.82,.74,2],['S',.12,.18,.76,.66,11,'v','2l'],
['C',.5,.5,.19,'b'],['C',.5,.5,.145,2],['C',.5,.5,.07,'b'],['L',.5,.31,.5,.69,'b',.05],['L',.31,.5,.69,.5,'b',.05],
['R',.09,.14,.82,.045,'b'],['R',.09,.835,.82,.045,'b'],['T',.35,.35,.3,.3,'b']]},
{id:'split-face-stone-ashlar',name:'Split Face Stone Ashlar',cat:'Cladding & Panels',w:10,h:9,depth:10,c1:'#b3a184',c2:'#5c5142',dyn:[{key:'detail',label:'Ashlar joint ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
['H',.03,.04,.94,.92,'stone',1],['R',.03,.04,.94,.05,'1l'],['L',.03,.28,.97,.28,2,.06],['L',.03,.52,.97,.52,2,.06],['L',.03,.76,.97,.76,2,.06],
['L',.36,.04,.36,.28,2,.05],['L',.68,.28,.68,.52,2,.05],['L',.3,.52,.3,.76,2,.05],['L',.62,.76,.62,.96,2,.05],
['P',[[.55,.52],[.97,.52],[.97,.76],[.68,.76]],'1d'],['T',.07,.08,.86,.06,2]]},
{id:'stacked-slate-ledger-panel',name:'Stacked Slate Ledger Panel',cat:'Cladding & Panels',w:8,h:10,depth:9,c1:'#5d6672',c2:'#2c3138',dyn:[{key:'detail',label:'Ledger shadow lines',min:0,max:12,step:1,def:10}],states:['Standard','Lit'],parts:[
['R',.06,.03,.88,.94,1],['S',.08,.06,.84,.88,12,'h','1d'],['R',.06,.03,.88,.05,'1l'],['R',.06,.92,.88,.05,2],
['L',.34,.06,.34,.94,2,.045],['L',.66,.06,.66,.94,2,.045],['P',[[.66,.5],[.94,.5],[.94,.72],[.66,.72]],'2m'],
['R',.42,.02,.16,.05,'b'],['W',.5,.045,.035],['T',.1,.1,.8,.8,'1l']]},
{id:'ribbed-terracotta-tile-field',name:'Ribbed Terracotta Tile Field',cat:'Cladding & Panels',w:9,h:10,depth:11,c1:'#b96a4a',c2:'#6e3d2c',dyn:[{key:'detail',label:'Rib highlights',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['R',.04,.03,.92,.94,1],['S',.06,.05,.88,.9,9,'v','1d'],['R',.04,.03,.92,.06,'1l'],['R',.04,.91,.92,.06,2],
['L',.04,.36,.96,.36,2,.055],['L',.04,.68,.96,.68,2,.055],['P',[[.52,.36],[.96,.36],[.96,.68],[.52,.68]],'1m'],
['R',.44,.44,.12,.12,'b'],['T',.09,.09,.82,.82,'1l']]},
{id:'glazed-ceramic-grid-panel',name:'Glazed Ceramic Grid Panel',cat:'Cladding & Panels',w:8,h:9,depth:6,c1:'#2e4a6e',c2:'#e9e2d2',dyn:[{key:'detail',label:'Glaze sparkle ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
['R',.05,.04,.9,.92,2],['R',.09,.08,.38,.4,1],['R',.53,.08,.38,.4,'1l'],['R',.09,.52,.38,.4,'1m'],['R',.53,.52,.38,.4,1],
['L',.09,.08,.47,.48,'w',.04],['L',.53,.52,.91,.92,'w',.04],['C',.5,.5,.045,'b'],['R',.05,.04,.9,.04,'b'],['T',.12,.12,.76,.76,'w']]},
{id:'timber-shingle-cladding',name:'Timber Shingle Cladding',cat:'Cladding & Panels',w:9,h:10,depth:8,c1:'#9c7350',c2:'#4a3828',dyn:[{key:'detail',label:'Shingle nail ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
['H',.04,.05,.92,.9,'wood',1],['S',.04,.08,.92,.84,7,'h','1d'],['R',.02,.02,.96,.06,2],['R',.04,.9,.92,.06,'1d'],
['L',.27,.08,.27,.92,2,.04],['L',.5,.08,.5,.92,2,.04],['L',.73,.08,.73,.92,2,.04],
['P',[[.5,.5],[.96,.5],[.96,.74],[.5,.74]],'1m'],['T',.08,.12,.84,.76,2]]},
{id:'zinc-standing-seam-panel',name:'Zinc Standing Seam Panel',cat:'Cladding & Panels',w:8,h:11,depth:7,c1:'#8d97a1',c2:'#3d454e',dyn:[{key:'detail',label:'Seam rivets',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
['R',.07,.02,.86,.96,1],['S',.09,.04,.82,.92,6,'v','1d'],['R',.07,.02,.86,.05,'1l'],['R',.07,.93,.86,.05,2],
['P',[[.07,.98],[.93,.98],[.93,.82],[.07,.9]],'1m'],['L',.07,.62,.93,.62,2,.05],
['R',.42,.3,.16,.2,'gd'],['G',.44,.32,.12,.16],['T',.12,.08,.76,.8,'1l']]},
{id:'aged-copper-shingle-panel',name:'Aged Copper Shingle Panel',cat:'Cladding & Panels',w:9,h:9,depth:7,c1:'#9a5f3d',c2:'#4e3226',dyn:[{key:'detail',label:'Shingle edge ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['R',.04,.04,.92,.92,1],['S',.04,.07,.92,.86,6,'h','1d'],['L',.27,.04,.27,.96,2,.045],['L',.5,.04,.5,.96,2,.045],['L',.73,.04,.73,.96,2,.045],
['P',[[.04,.04],[.5,.04],[.5,.36],[.04,.36]],'1l'],['P',[[.5,.64],[.96,.64],[.96,.96],[.5,.96]],'1m'],
['R',.04,.04,.92,.05,'b'],['C',.5,.5,.04,'b'],['T',.08,.1,.84,.8,'1l']]},
{id:'brick-soldier-course-band',name:'Brick Soldier Course Band',cat:'Cladding & Panels',w:11,h:8,depth:9,c1:'#a95c40',c2:'#e6dbc4',dyn:[{key:'detail',label:'Soldier brick ticks',min:0,max:12,step:1,def:10}],states:['Standard','Lit'],parts:[
['H',.03,.3,.94,.62,'brick',1],['S',.05,.08,.9,.2,11,'v','1m'],['R',.03,.28,.94,.045,2],['R',.03,.92,.94,.05,'1d'],
['R',.03,.55,.94,.04,2],['P',[[.62,.3],[.97,.3],[.97,.92],[.62,.92]],'1d'],['R',.44,.62,.12,.16,'gd'],
['W',.5,.7,.045],['T',.07,.12,.86,.12,2]]},
{id:'concrete-waffle-panel',name:'Concrete Waffle Panel',cat:'Cladding & Panels',w:9,h:9,depth:16,c1:'#c7c0ae',c2:'#57534a',dyn:[{key:'detail',label:'Waffle cell ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['B',.04,.04,.92,.92,1],['D',.12,.12,.2,.2,'1d'],['D',.4,.12,.2,.2,'1d'],['D',.68,.12,.2,.2,'1d'],
['D',.12,.4,.2,.2,'1d'],['D',.4,.4,.2,.2,2],['D',.68,.4,.2,.2,'1d'],
['D',.12,.68,.2,.2,'1d'],['D',.4,.68,.2,.2,'1d'],['D',.68,.68,.2,.2,'1d'],['W',.5,.5,.05],['T',.08,.08,.84,.05,2]]},
{id:'perforated-aluminium-wave',name:'Perforated Aluminium Wave',cat:'Cladding & Panels',w:10,h:10,depth:14,c1:'#aeb6bd',c2:'#39414a',dyn:[{key:'detail',label:'Wave perforations',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
['H',.05,.04,.9,.92,'perforated',1],['P',[[.05,.04],[.35,.04],[.2,.96],[.05,.96]],'1l'],
['P',[[.35,.04],[.62,.04],[.48,.96],[.2,.96]],'1m'],['P',[[.62,.04],[.95,.04],[.95,.96],[.76,.96]],'1d'],
['P',[[.48,.96],[.62,.04],[.76,.96]],'2m'],['R',.05,.04,.9,.05,2],['R',.05,.91,.9,.05,2],['T',.1,.12,.8,.76,2]]},
{id:'stone-basketweave-panel',name:'Stone Basketweave Panel',cat:'Cladding & Panels',w:9,h:9,depth:10,c1:'#c2b096',c2:'#6b5d49',dyn:[{key:'detail',label:'Weave joint ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['R',.04,.04,.92,.92,1],['R',.08,.08,.4,.2,'1l'],['R',.52,.08,.4,.2,'1d'],['R',.08,.32,.2,.4,'1d'],['R',.32,.32,.4,.2,'1l'],
['R',.76,.32,.16,.4,'1m'],['R',.08,.76,.4,.16,'1m'],['R',.52,.56,.4,.16,'1l'],['R',.52,.76,.4,.16,'1d'],
['O',.04,.04,.92,.92],['T',.08,.1,.84,.8,2]]},
{id:'angled-timber-rain-screen',name:'Angled Timber Rain Screen',cat:'Cladding & Panels',w:9,h:10,depth:15,c1:'#b08256',c2:'#33291f',dyn:[{key:'detail',label:'Batten end ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
['D',.05,.04,.9,.92,'gd'],['P',[[.1,.96],[.34,.04],[.46,.04],[.22,.96]],1],['P',[[.34,.96],[.58,.04],[.7,.04],[.46,.96]],'1l'],
['P',[[.58,.96],[.82,.04],[.94,.04],[.7,.96]],'1m'],['R',.05,.04,.9,.05,2],['R',.05,.91,.9,.05,2],
['L',.05,.5,.95,.5,2,.045],['R',.44,.44,.12,.12,'b'],['T',.1,.1,.8,.8,'1d']]},
{id:'marble-bookmatch-panel',name:'Marble Bookmatch Panel',cat:'Cladding & Panels',w:8,h:11,depth:6,c1:'#ece7db',c2:'#7d7668',dyn:[{key:'detail',label:'Vein ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
['R',.06,.02,.42,.96,1],['R',.52,.02,.42,.96,'1m'],['L',.5,.02,.5,.98,'b',.06],
['L',.1,.9,.42,.3,2,.04],['L',.9,.9,.58,.3,2,.04],['L',.12,.55,.4,.18,'2m',.035],['L',.88,.55,.6,.18,'2m',.035],
['R',.06,.02,.88,.045,'b'],['R',.06,.935,.88,.045,'b'],['T',.12,.1,.76,.8,2]]},
{id:'granite-polished-slab-field',name:'Granite Polished Slab Field',cat:'Cladding & Panels',w:10,h:9,depth:7,c1:'#4c5057',c2:'#c9c2b2',dyn:[{key:'detail',label:'Slab fixing dots',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['R',.03,.04,.94,.92,1],['L',.03,.5,.97,.5,2,.055],['L',.5,.04,.5,.96,2,.055],
['P',[[.03,.96],[.5,.04],[.72,.04],[.25,.96]],'1l'],['P',[[.62,.96],[.97,.3],[.97,.52],[.82,.96]],'2m'],
['C',.14,.15,.018,'b'],['C',.86,.15,.018,'b'],['C',.14,.85,.018,'b'],['C',.86,.85,.018,'b'],['T',.08,.08,.84,.84,'1l']]},
{id:'sandstone-carved-relief-panel',name:'Sandstone Carved Relief Panel',cat:'Cladding & Panels',w:9,h:10,depth:13,c1:'#d3b98c',c2:'#7c6544',dyn:[{key:'detail',label:'Carved petal ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['B',.05,.03,.9,.94,1],['O',.13,.11,.74,.78],['C',.5,.5,.24,'1d'],['C',.5,.5,.17,'1l'],['C',.5,.5,.08,2],
['E',.5,.3,.07,.12,'1m'],['E',.5,.7,.07,.12,'1m'],['E',.3,.5,.12,.07,'1m'],['E',.7,.5,.12,.07,'1m'],
['R',.05,.03,.9,.05,'1l'],['T',.16,.14,.68,.72,2]]},
{id:'terrazzo-chip-panel',name:'Terrazzo Chip Panel',cat:'Cladding & Panels',w:8,h:9,depth:6,c1:'#ddd2bd',c2:'#8a4f3d',dyn:[{key:'detail',label:'Chip scatter ticks',min:0,max:12,step:1,def:10}],states:['Standard','Lit'],parts:[
['R',.05,.04,.9,.92,1],['P',[[.14,.16],[.3,.12],[.34,.28],[.18,.32]],2],['P',[[.58,.1],[.76,.18],[.7,.34],[.54,.28]],'n'],
['P',[[.2,.52],[.38,.46],[.42,.64],[.24,.7]],'b'],['P',[[.62,.56],[.84,.5],[.88,.72],[.66,.78]],'1d'],
['C',.82,.88,.045,2],['C',.16,.86,.04,'n'],['R',.05,.04,.9,.045,2],['R',.05,.915,.9,.045,2],['T',.1,.1,.8,.8,2]]},
{id:'fibre-cement-board-panel',name:'Fibre Cement Board Panel',cat:'Cladding & Panels',w:10,h:9,depth:6,c1:'#b9b4a6',c2:'#4e4c46',dyn:[{key:'detail',label:'Board screw ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['R',.03,.05,.94,.9,1],['L',.03,.35,.97,.35,2,.05],['L',.03,.65,.97,.65,2,.05],['L',.36,.05,.36,.35,2,.045],
['L',.64,.35,.64,.65,2,.045],['L',.36,.65,.36,.95,2,.045],['P',[[.64,.35],[.97,.35],[.97,.65],[.64,.65]],'1m'],
['R',.03,.05,.94,.045,'1l'],['C',.1,.12,.014,2],['C',.9,.88,.014,2],['T',.07,.1,.86,.8,2]]},
{id:'metal-shingle-diamond-panel',name:'Metal Shingle Diamond Panel',cat:'Cladding & Panels',w:9,h:10,depth:8,c1:'#6e4a3a',c2:'#2e2622',dyn:[{key:'detail',label:'Diamond nail ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
['R',.04,.03,.92,.94,2],['P',[[.27,.06],[.48,.24],[.27,.42],[.06,.24]],1],['P',[[.73,.06],[.94,.24],[.73,.42],[.52,.24]],'1l'],
['P',[[.5,.28],[.71,.46],[.5,.64],[.29,.46]],'1m'],['P',[[.27,.5],[.48,.68],[.27,.86],[.06,.68]],'1d'],
['P',[[.73,.5],[.94,.68],[.73,.86],[.52,.68]],1],['P',[[.5,.72],[.64,.85],[.5,.97],[.36,.85]],'b'],['T',.1,.1,.8,.8,'1l']]},
{id:'brick-diamond-relief-wall',name:'Brick Diamond Relief Wall',cat:'Cladding & Panels',w:10,h:9,depth:14,c1:'#a85a3e',c2:'#e3d3b2',dyn:[{key:'detail',label:'Relief joint ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
['H',.03,.04,.94,.92,'brick',1],['P',[[.5,.1],[.78,.38],[.5,.66],[.22,.38]],'1d'],['P',[[.5,.2],[.68,.38],[.5,.56],[.32,.38]],'1l'],
['P',[[.5,.3],[.58,.38],[.5,.46],[.42,.38]],2],['R',.03,.74,.94,.05,2],['S',.06,.8,.88,.13,9,'v','1m'],
['R',.03,.04,.94,.045,2],['T',.08,.08,.84,.84,2]]},
{id:'scalloped-concrete-panel',name:'Scalloped Concrete Panel',cat:'Cladding & Panels',w:9,h:10,depth:12,c1:'#d6cfbc',c2:'#6a6355',dyn:[{key:'detail',label:'Scallop shadow ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['R',.05,.03,.9,.94,1],['E',.28,.22,.18,.14,'1d'],['E',.72,.22,.18,.14,'1l'],['E',.28,.5,.18,.14,'1l'],
['E',.72,.5,.18,.14,'1d'],['E',.28,.78,.18,.14,'1m'],['E',.72,.78,.18,.14,'1m'],
['L',.5,.03,.5,.97,2,.05],['R',.05,.03,.9,.05,'1l'],['R',.05,.92,.9,.05,2],['T',.1,.08,.8,.84,2]]},
{id:'hexagonal-tile-cladding',name:'Hexagonal Tile Cladding',cat:'Cladding & Panels',w:9,h:9,depth:6,c1:'#c98a5a',c2:'#35414e',dyn:[{key:'detail',label:'Hex grout ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
['R',.04,.04,.92,.92,2],['P',[[.28,.1],[.46,.2],[.46,.4],[.28,.5],[.1,.4],[.1,.2]],1],
['P',[[.72,.1],[.9,.2],[.9,.4],[.72,.5],[.54,.4],[.54,.2]],'1l'],
['P',[[.5,.42],[.68,.52],[.68,.72],[.5,.82],[.32,.72],[.32,.52]],'b'],
['P',[[.28,.62],[.42,.7],[.42,.88],[.28,.95],[.14,.88],[.14,.7]],'1m'],
['P',[[.78,.62],[.9,.7],[.9,.88],[.78,.95],[.66,.88],[.66,.7]],'1d'],['T',.09,.09,.82,.82,'w']]},
{id:'woven-metal-mesh-panel',name:'Woven Metal Mesh Panel',cat:'Cladding & Panels',w:9,h:10,depth:9,c1:'#9aa1a8',c2:'#2f353c',dyn:[{key:'detail',label:'Mesh weave ticks',min:0,max:12,step:1,def:10}],states:['Standard','Lit'],parts:[
['D',.06,.04,.88,.92,'gd'],['S',.08,.06,.84,.88,9,'v',1],['S',.08,.06,.84,.88,11,'h','1m'],
['R',.06,.04,.88,.05,2],['R',.06,.91,.88,.05,2],['R',.06,.04,.045,.92,2],['R',.895,.04,.045,.92,2],
['P',[[.06,.96],[.94,.2],[.94,.42],[.06,.96]],'1l'],['T',.11,.1,.78,.8,'1l']]},
{id:'corten-rust-plate-panel',name:'Corten Rust Plate Panel',cat:'Cladding & Panels',w:10,h:10,depth:8,c1:'#8f4f30',c2:'#3d2b22',dyn:[{key:'detail',label:'Plate bolt ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['R',.04,.03,.92,.94,1],['P',[[.04,.03],[.52,.03],[.4,.97],[.04,.97]],'1l'],['P',[[.72,.03],[.96,.03],[.96,.6],[.6,.97],[.4,.97]],'1d'],
['L',.04,.48,.96,.4,2,.05],['C',.13,.13,.02,'b'],['C',.87,.13,.02,'b'],['C',.13,.87,.02,'b'],['C',.87,.87,.02,'b'],
['R',.4,.42,.2,.16,'gd'],['W',.5,.5,.05],['T',.08,.08,.84,.84,'1d']]},
{id:'limestone-rusticated-panel',name:'Limestone Rusticated Panel',cat:'Cladding & Panels',w:10,h:9,depth:15,c1:'#d9c9a4',c2:'#77684e',dyn:[{key:'detail',label:'Rustication groove ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
['B',.04,.05,.92,.26,1],['B',.04,.37,.92,.26,'1m'],['B',.04,.69,.92,.26,'1d'],
['L',.36,.05,.36,.31,2,.05],['L',.68,.37,.68,.63,2,.05],['L',.36,.69,.36,.95,2,.05],
['R',.02,.01,.96,.05,'1l'],['R',.44,.44,.12,.12,'b'],['T',.08,.09,.84,.82,2]]},
{id:'tapered-concrete-column',name:'Tapered Concrete Column',cat:'Structural & Projections',w:5,h:11,depth:30,c1:'#d8d0bd',c2:'#5d574b',dyn:[{key:'detail',label:'Formwork tie ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
['B',.08,.02,.84,.09,1],['P',[[.22,.11],[.78,.11],[.66,.9],[.34,.9]],1],['P',[[.5,.11],[.78,.11],[.66,.9],[.5,.9]],'1d'],
['B',.18,.9,.64,.08,'1m'],['L',.27,.34,.73,.34,2,.045],['L',.3,.58,.7,.58,2,.045],['L',.33,.8,.67,.8,2,.045],
['R',.44,.16,.12,.1,'b'],['W',.5,.21,.04],['T',.3,.16,.4,.68,2]]},
{id:'v-shaped-column-pair',name:'V Shaped Column Pair',cat:'Structural & Projections',w:10,h:10,depth:34,c1:'#e4dbc6',c2:'#454b54',dyn:[{key:'detail',label:'Strut seam ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
['B',.02,.03,.96,.11,1],['P',[[.14,.14],[.3,.14],[.5,.82],[.4,.88]],1],['P',[[.86,.14],[.7,.14],[.5,.82],[.6,.88]],'1m'],
['P',[[.4,.88],[.6,.88],[.58,1],[.42,1]],'1d'],['B',.3,.94,.4,.06,2],['C',.5,.84,.045,'b'],
['L',.22,.2,.44,.78,2,.04],['L',.78,.2,.56,.78,2,.04],['T',.12,.18,.76,.6,2]]},
{id:'branching-steel-column',name:'Branching Steel Column',cat:'Structural & Projections',w:9,h:11,depth:28,c1:'#7e8894',c2:'#272c33',dyn:[{key:'detail',label:'Branch bolt ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
['B',.02,.02,.96,.08,2],['P',[[.44,.98],[.56,.98],[.54,.52],[.46,.52]],1],
['P',[[.46,.56],[.54,.5],[.24,.1],[.14,.1]],'1l'],['P',[[.54,.56],[.46,.5],[.76,.1],[.86,.1]],'1d'],
['P',[[.47,.52],[.53,.52],[.53,.1],[.47,.1]],'1m'],['B',.34,.94,.32,.06,2],['C',.5,.53,.05,'b'],
['R',.1,.06,.14,.07,'b'],['R',.76,.06,.14,.07,'b'],['T',.16,.14,.68,.7,'1l']]},
{id:'inclined-strut-column',name:'Inclined Strut Column',cat:'Structural & Projections',w:8,h:11,depth:32,c1:'#ddd2b8',c2:'#4c463c',dyn:[{key:'detail',label:'Strut joint ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
['B',.04,.02,.92,.1,1],['P',[[.62,.12],[.82,.12],[.34,.92],[.16,.92]],1],['P',[[.72,.12],[.82,.12],[.34,.92],[.26,.92]],'1d'],
['P',[[.16,.92],[.34,.92],[.4,1],[.08,1]],'1m'],['B',.02,.94,.46,.06,2],['C',.72,.18,.04,'b'],['C',.26,.86,.04,'b'],
['L',.66,.2,.28,.84,2,.04],['R',.08,.3,.2,.34,'gd'],['T',.3,.18,.44,.68,2]]},
{id:'haunched-beam-frame',name:'Haunched Beam Frame',cat:'Structural & Projections',w:12,h:9,depth:30,c1:'#d5cbb2',c2:'#55504a',dyn:[{key:'detail',label:'Beam tie ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
['B',.04,.18,.13,.82,1],['B',.83,.18,.13,.82,1],['P',[[.04,.04],[.96,.04],[.96,.18],[.72,.3],[.28,.3],[.04,.18]],'1m'],
['P',[[.17,.3],[.28,.3],[.17,.48]],'1d'],['P',[[.83,.3],[.72,.3],[.83,.48]],'1d'],['D',.2,.36,.6,.64,'gd'],
['G',.24,.4,.52,.5],['R',.04,.04,.92,.05,'1l'],['T',.1,.1,.8,.12,2],['R',.44,.12,.12,.08,'b']]},
{id:'cantilever-corner-beam',name:'Cantilever Corner Beam',cat:'Structural & Projections',w:11,h:8,depth:64,c1:'#e7ddc8',c2:'#3f454e',dyn:[{key:'detail',label:'Beam edge ticks',min:0,max:12,step:1,def:5}],states:['Standard','Lit'],parts:[
['B',.04,.14,.2,.86,1],['B',.04,.08,.92,.2,'1m'],['P',[[.24,.28],[.96,.28],[.96,.38],[.42,.46],[.24,.4]],'1d'],
['R',.88,.08,.08,.3,2],['G',.3,.52,.58,.4],['L',.59,.52,.59,.92,2,.05],['R',.24,.46,.72,.06,2],
['C',.92,.42,.035,'b'],['W',.92,.42,.05],['T',.1,.12,.8,.1,2]]},
{id:'deep-transfer-beam',name:'Deep Transfer Beam',cat:'Structural & Projections',w:12,h:9,depth:38,c1:'#cfc6ae',c2:'#4a4a48',dyn:[{key:'detail',label:'Transfer tie ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['B',.02,.06,.96,.34,1],['R',.02,.06,.96,.06,'1l'],['S',.06,.14,.88,.2,7,'v','1d'],
['B',.08,.4,.14,.6,'1m'],['B',.78,.4,.14,.6,'1m'],['D',.25,.44,.5,.56,'gd'],['G',.28,.48,.44,.44],
['P',[[.22,.4],[.4,.4],[.22,.62]],'1d'],['P',[[.78,.4],[.6,.4],[.78,.62]],'1d'],['T',.06,.1,.88,.26,2]]},
{id:'waffle-slab-soffit-bay',name:'Waffle Slab Soffit Bay',cat:'Structural & Projections',w:11,h:8,depth:52,c1:'#ddd5c0',c2:'#5a554b',dyn:[{key:'detail',label:'Soffit cell ticks',min:0,max:12,step:1,def:9}],states:['Standard','Lit'],parts:[
['B',.02,.04,.96,.3,1],['D',.08,.1,.16,.16,'1d'],['D',.3,.1,.16,.16,'1d'],['D',.52,.1,.16,.16,'1d'],['D',.74,.1,.16,.16,'1d'],
['B',.06,.34,.11,.66,'1m'],['B',.83,.34,.11,.66,'1m'],['D',.2,.4,.6,.6,'gd'],['G',.24,.44,.52,.48],
['R',.02,.3,.96,.05,2],['T',.06,.08,.88,.2,2]]},
{id:'ribbed-slab-edge-band',name:'Ribbed Slab Edge Band',cat:'Structural & Projections',w:12,h:7,depth:44,c1:'#e2d8c2',c2:'#6a5f4c',dyn:[{key:'detail',label:'Rib end ticks',min:0,max:12,step:1,def:10}],states:['Standard','Lit'],parts:[
['B',.01,.1,.98,.24,1],['S',.03,.34,.94,.22,11,'v','1d'],['R',.01,.1,.98,.05,'1l'],['R',.01,.54,.98,.05,2],
['B',.06,.59,.12,.41,'1m'],['B',.82,.59,.12,.41,'1m'],['G',.22,.64,.56,.32],['L',.5,.64,.5,.96,2,.045],
['R',.44,.02,.12,.08,'b'],['W',.5,.06,.04],['T',.05,.38,.9,.14,2]]},
{id:'mushroom-column-capital',name:'Mushroom Column Capital',cat:'Structural & Projections',w:8,h:11,depth:36,c1:'#ded3ba',c2:'#575046',dyn:[{key:'detail',label:'Capital ring ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
['B',.04,.02,.92,.09,1],['P',[[.14,.11],[.86,.11],[.62,.34],[.38,.34]],'1m'],['E',.5,.34,.24,.07,'1d'],
['P',[[.42,.36],[.58,.36],[.56,.92],[.44,.92]],1],['P',[[.5,.36],[.58,.36],[.56,.92],[.5,.92]],'1d'],
['B',.32,.92,.36,.08,'1m'],['L',.43,.58,.57,.58,2,.04],['L',.43,.78,.57,.78,2,.04],['C',.5,.22,.04,'b'],['T',.2,.14,.6,.16,2]]},
{id:'cruciform-column-cluster',name:'Cruciform Column Cluster',cat:'Structural & Projections',w:7,h:11,depth:34,c1:'#8b939c',c2:'#2c3138',dyn:[{key:'detail',label:'Flange bolt ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['B',.04,.02,.92,.08,2],['R',.42,.1,.16,.84,1],['R',.18,.1,.14,.84,'1d'],['R',.68,.1,.14,.84,'1l'],
['R',.18,.1,.64,.07,2],['R',.18,.87,.64,.07,2],['B',.12,.94,.76,.06,2],
['C',.25,.3,.022,'b'],['C',.75,.3,.022,'b'],['C',.25,.72,.022,'b'],['C',.75,.72,.022,'b'],['T',.22,.16,.56,.72,'1l']]},
{id:'stepped-masonry-buttress',name:'Stepped Masonry Buttress',cat:'Structural & Projections',w:7,h:11,depth:48,c1:'#b08a68',c2:'#5a4433',dyn:[{key:'detail',label:'Step joint ticks',min:0,max:12,step:1,def:6}],states:['Standard','Lit'],parts:[
['H',.56,.04,.4,.96,'brick',1],['P',[[.56,.2],[.34,.2],[.34,.44],[.56,.44]],'1m'],['P',[[.56,.44],[.18,.44],[.18,.72],[.56,.72]],'1d'],
['P',[[.56,.72],[.04,.72],[.04,1],[.56,1]],'1m'],['R',.3,.16,.3,.05,2],['R',.14,.4,.46,.05,2],['R',.02,.68,.58,.05,2],
['R',.68,.18,.16,.28,'gd'],['W',.76,.32,.045],['T',.08,.76,.44,.18,2]]},
{id:'flying-buttress-arch',name:'Flying Buttress Arch',cat:'Structural & Projections',w:11,h:11,depth:40,c1:'#dccdaa',c2:'#6d5c42',dyn:[{key:'detail',label:'Arch voussoir ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['B',.78,.06,.18,.94,1],['B',.06,.42,.14,.58,'1m'],['P',[[.12,.44],[.84,.12],[.84,.3],[.24,.56],[.12,.56]],'1l'],
['P',[[.24,.56],[.84,.3],[.84,.44],[.38,.68]],'1d'],['A',.68,.2,.16,.5,'gd'],['R',.04,.38,.18,.06,2],
['P',[[.06,.42],[.13,.3],[.2,.42]],'b'],['R',.74,.02,.26,.06,'1d'],['T',.18,.2,.6,.34,2],['C',.82,.14,.03,'b']]},
{id:'exposed-truss-bay',name:'Exposed Truss Bay',cat:'Structural & Projections',w:12,h:9,depth:26,c1:'#5c6672',c2:'#262b32',dyn:[{key:'detail',label:'Truss node ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['B',.03,.14,.09,.86,2],['B',.88,.14,.09,.86,2],['R',.03,.1,.94,.09,1],['R',.03,.52,.94,.08,1],
['L',.12,.52,.3,.19,1,.09],['L',.3,.52,.48,.19,1,.09],['L',.48,.52,.66,.19,1,.09],['L',.66,.52,.88,.19,1,.09],
['G',.14,.64,.72,.32],['C',.3,.35,.032,'b'],['C',.66,.35,.032,'b'],['T',.08,.14,.84,.4,'b']]},
{id:'rigid-steel-moment-frame',name:'Rigid Steel Moment Frame',cat:'Structural & Projections',w:11,h:10,depth:24,c1:'#49525c',c2:'#c9a86a',dyn:[{key:'detail',label:'Connection bolt ticks',min:0,max:12,step:1,def:8}],states:['Standard','Lit'],parts:[
['B',.05,.08,.12,.92,1],['B',.83,.08,.12,.92,1],['B',.05,.08,.9,.14,'1m'],['P',[[.17,.22],[.34,.22],[.17,.42]],'1d'],
['P',[[.83,.22],[.66,.22],[.83,.42]],'1d'],['D',.2,.3,.6,.7,'gd'],['G',.24,.34,.52,.58],['L',.5,.34,.5,.92,1,.05],
['C',.11,.15,.028,2],['C',.89,.15,.028,2],['T',.08,.11,.84,.08,2]]},
{id:'corbelled-brick-projection',name:'Corbelled Brick Projection',cat:'Structural & Projections',w:9,h:10,depth:42,c1:'#ac6244',c2:'#e2d2ae',dyn:[{key:'detail',label:'Corbel course ticks',min:0,max:12,step:1,def:7}],states:['Standard','Lit'],parts:[
['H',.3,.34,.64,.66,'brick',1],['B',.2,.26,.76,.09,'1m'],['B',.1,.17,.86,.09,'1d'],['B',.02,.07,.94,.1,1],
['R',.02,.03,.94,.05,2],['R',.44,.5,.28,.34,'gd'],['G',.47,.53,.22,.28],['S',.32,.88,.6,.09,6,'v','1d'],
['W',.58,.44,.04],['R',.54,.38,.08,.08,'k'],['T',.06,.1,.88,.2,2]]},
];
