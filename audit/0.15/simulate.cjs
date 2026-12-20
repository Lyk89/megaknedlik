/* Reproducible 0.15 hero audit. node audit/0.15/simulate.cjs [hero|all] [normal=20] [immortal=8]; NORMAL_T=600 */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const h=fs.readFileSync(path.resolve(__dirname,'../../index.html'),'utf8');
const between=(a,b)=>{const x=h.indexOf(a),y=h.indexOf(b,x+a.length);assert(x>=0&&y>x,[a,b].join(' / '));return h.slice(x,y)};
const stub=`
const SAVE={};let selMap='sidliste',selTier=1,selHero='kotlar';const SET={cam:1},window={};
function sfx(){}function baseEnv(){}
class Dummy{constructor(){this.userData={};this.position=this.rotation=this.scale=this.repeat=this;this.attributes={position:{count:0}};}set(){}setScalar(){}rotateX(){}rotateY(){}rotateZ(){}translate(){}computeVertexNormals(){}add(){}remove(){}traverse(){}dispose(){}clone(){return new Dummy();}}
const THREE=new Proxy({},{get:()=>Dummy}),scene=new Dummy(),vcMat=new Dummy(),flatCircle=new Dummy();
const B=(s,p,c,x={})=>({s,p,c,...x}),buildModel=()=>new Dummy(),canvasTex=()=>new Dummy();
`;
// Fast collision broad-phase for simulation only. All candidates are kept in
// original collider order; if a collision moves the entity to a different cell,
// resume the original scan from the new cell. This changes no collision math.
const worldCode=between('let SR=Math.random;','/* ---------- sdílené geometrie efektů');
const optimizedWorld=worldCode.replace('function collide(o,r,ay){\n  for(const b of colliders){', `let collisionGrid=null;
function collisionCell(x,z){return Math.floor(x/8)*10007+Math.floor(z/8);}
function rebuildCollisionGrid(){
  collisionGrid=new Map();
  colliders.forEach((b,i)=>{
    const pad=4;
    for(let x=Math.floor((b.x-b.hw-pad)/8);x<=Math.floor((b.x+b.hw+pad)/8);x++)
      for(let z=Math.floor((b.z-b.hd-pad)/8);z<=Math.floor((b.z+b.hd+pad)/8);z++){
        const key=x*10007+z;let a=collisionGrid.get(key);if(!a)collisionGrid.set(key,a=[]);a.push(i);
      }
  });
}
function collide(o,r,ay){
  if(!collisionGrid)rebuildCollisionGrid();
  let idx=-1,cell=collisionCell(o.x,o.z),list=r>4?colliders.map((_,i)=>i):(collisionGrid.get(cell)||[]),j=0;
  while(j<list.length){
    const i=list[j++];if(i<=idx)continue;idx=i;const b=colliders[i];`)
.replace('  }\n  o.x=clamp(o.x,-WORLD,WORLD);o.z=clamp(o.z,-WORLD,WORLD);\n}', `    const next=collisionCell(o.x,o.z);
    if(next!==cell&&r<=4){cell=next;list=collisionGrid.get(cell)||[];j=0;}
  }
  o.x=clamp(o.x,-WORLD,WORLD);o.z=clamp(o.z,-WORLD,WORLD);
}`)
.replace('  SR=Math.random;\n  baseEnv(M);','  SR=Math.random;collisionGrid=null;\n  baseEnv(M);');
const pieces=[
 between('const rand=','/* ================= ZVUK'),
 between('const SKINS=','const _sc='),
 between('const HEROES=','/* ---------- NEPŘÁTELÉ'),
 between('const ETYPES=','const SAVE_KEY='),
 stub,
 (process.env.AUDIT_ORIGINAL_COLLISION==='1'||worldCode.includes('colGridFresh'))?worldCode:optimizedWorld,
 between('const r2=','/* ================= ONLINE ŽEBŘÍČEK'),
 between('/* ================= SIMULACE','/* ================= SÍŤ (PeerJS)').replace('const emit=ev=>{if(G)G.ev.push(ev);};','const emit=ev=>{};'),
 between('window.__cols=()=>colliders;','window.__game=')
];
const api=new Function(pieces.join('\n')+`
return {HEROES,HERO_CLASSES,UNLOCK,START_HEROES,HERO_PRICE,PETS,PERKS,SKINS,ETYPES,WEAPONS,PASSIVES,ITEMS,TIERS,CHALLENGES,RAR,STATS,EVOS,MAPS,SHOP,OBJS,EVENTS,newPlayer,simRun,needXp,chestPrice,buildWorld,worldData:()=>({colliders:colliders.length,ramps:RAMPS.length,breakables:BREAKS.length}),setGame:g=>G=g};
`)();
const statFields=['maxHp','hp','speed','armor','regen','magnet','dmgMult','cdMult','area','proj','crit','luck','xpMult','slowAura','goldMult','rad','back','spdCap','specT','rerolls','bans','wSlots','pSlots','extraLives','chestDisc','energy','thorns','allowance','lvlHeal','dodge','boom','projRes','foodMult'];
const snapshot=p=>Object.fromEntries(statFields.map(k=>[k,p[k]??(k==='foodMult'?1:0)]));
const json=(o)=>JSON.stringify(o);
const hero=process.argv[2]||'all',normal=+(process.argv[3]||20),immortal=+(process.argv[4]||8),normalOffset=+(process.argv[5]||0),immortalOffset=+(process.argv[6]||0);
if(hero==='catalog'){
 const fields=p=>snapshot(p);
 const heroRows=api.HEROES.map(h=>({...h,className:api.HERO_CLASSES[h.classId].label,weaponName:api.WEAPONS[h.weapon].name,unlock:api.UNLOCK[h.id]?.t||'Od začátku',stats:fields(api.newPlayer('p','audit',h.id,0,{},'normal'))}));
 const neutral=()=>{const p=api.newPlayer('p','audit','kotlar',0,{},'normal');p.armor=0;return p;};
 const deltas=(fn)=>{const p=neutral(),b=fields(p);api.setGame({diff:1});fn(p);const a=fields(p);return {changes:Object.fromEntries(Object.keys(a).filter(k=>a[k]!==b[k]).map(k=>[k,+(a[k]-b[k]).toFixed(8)])),diff:undefined};};
 const mapObj=(obj,fn)=>Object.fromEntries(Object.entries(obj).map(([id,v])=>[id,fn(v,id)]));
 const catalog={
  heroes:heroRows,weapons:api.WEAPONS,evolutions:api.EVOS,
  passives:mapObj(api.PASSIVES,v=>({...v,rarities:api.RAR.map(r=>({name:r.name,desc:v.desc(r.mult),...deltas(p=>v.apply(p,r.mult))}))})),
  items:mapObj(api.ITEMS,v=>({...v,rarity:api.RAR[v.r].name,...deltas(v.ap)})),
  stats:mapObj(api.STATS,v=>({...v,rarities:api.RAR.map(r=>({name:r.name,desc:v.label(r.mult),...deltas(p=>v.apply(p,r.mult))}))})),
  shop:mapObj(api.SHOP,v=>({...v,costs:Array.from({length:v.max},(_,i)=>v.cost(i)),total:Array.from({length:v.max},(_,i)=>v.cost(i)).reduce((a,b)=>a+b,0),...deltas(p=>v.ap(p,v.max))})),
  perks:api.PERKS,pets:api.PETS,skins:api.SKINS,rarities:api.RAR,maps:api.MAPS,tiers:api.TIERS,challenges:api.CHALLENGES,enemyTypes:api.ETYPES,objects:api.OBJS,events:api.EVENTS,
  counts:{heroes:api.HEROES.length,weapons:Object.keys(api.WEAPONS).length,passives:Object.keys(api.PASSIVES).length,items:Object.keys(api.ITEMS).length,stats:Object.keys(api.STATS).length,evolutions:Object.keys(api.EVOS).length,shop:Object.keys(api.SHOP).length,perks:api.PERKS.length,pets:Object.keys(api.PETS).length,skins:Object.keys(api.SKINS).length,maps:api.MAPS.length,enemies:Object.keys(api.ETYPES).length},
  heroPrice:api.HERO_PRICE,xpLevels:Array.from({length:20},(_,i)=>api.needXp(i+1))
 };
 console.log(JSON.stringify(catalog,null,2));
}else if(hero==='world'){
 api.buildWorld('sidliste',123);console.log(api.worldData());
}else{
 const heroes=hero==='all'?api.HEROES.map(x=>x.id):[hero];assert(heroes.every(id=>api.HEROES.some(h=>h.id===id)));
 for(const id of heroes)for(const mode of ['normal','immortal'])for(let i=0;i<(mode==='normal'?normal:immortal);i++){
  const index=i+(mode==='normal'?normalOffset:immortalOffset);
  const strategy=['balanced','defensive','aggressive','balanced'][index%4];
  const seed=(mode==='normal'?10101:20101)+index;
  const r=api.simRun(id,'sidliste',1,mode==='normal'?+(process.env.NORMAL_T||600):300,strategy,{seed,immortal:mode==='immortal',meta:{}});
  console.log(json({...r,mode,map:'sidliste',tier:1}));
 }
}
