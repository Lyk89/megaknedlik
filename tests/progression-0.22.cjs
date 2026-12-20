const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function part(a,b){
  const x=html.indexOf(a),y=html.indexOf(b,x+1);
  assert(x>=0&&y>x,a);
  return html.slice(x,y);
}
// Use the actual shop event handler and the host simulation, with no browser or network.
const ui={};
const $=id=>ui[id]??={addEventListener(k,fn){this[k]=fn;}};
const api=new Function('$',[
  part('const rand=','/* ================= ZVUK'),
  part('const SKINS=','const _sc='),
  part('const HEROES=','/* ---------- NEPŘÁTELÉ'),
  part('const ETYPES=','let SAVE=loadSave();'),
  `let disk='{}';const localStorage={getItem:()=>disk,setItem:(k,v)=>disk=v},SAVE=loadSave();
   const WORLD=145,colliders=[],BREAKS=[],selMap='sidliste',selTier=1,selHero='kotlar',SET={cam:1},window={};
   const terrainH=()=>0,inPool=()=>false;
   function sfx(){}function renderMenu(){}function toast(){}function cloudSaveSoon(){}function buildWorld(){}`,
  part('function writeSave()', 'const mapUnlocked='),
  part('function groundAt(','const W=m=>'),
  part('function collide(o,r,ay)','/* ---------- sdílené geometrie efektů'),
  part('const r2=','/* ================= ONLINE ŽEBŘÍČEK'),
  part('/* ================= SIMULACE','/* ================= SÍŤ (PeerJS)'),
  part('function remainingShopCost()', "$('shopBtn').onclick="),
  `return {HEROES,WEAPONS,SHOP,SAVE,loadSave,writeSave,mySkin,remainingShopCost,buyGranat,renderShop,runKnedliky,
    rollChoices,rerollChoices,banChoice,applyChoice,updateWeapon,snap,spawnEnemy,
    start(spec,pvp=false){
      newGame(spec.map(([hero,slotZ],i)=>({id:'p'+i,hero,name:hero,meta:{slotZ}})),'sidliste',1,pvp);
      SIM_RUNNING=true;return G.players;
    }};`
].join('\n'))($);
const {SAVE,SHOP,runKnedliky}=api;
assert.equal(api.HEROES.length,22);
const use=(p,kind,id)=>{p.choices=[{kind,id,r:0}];api.applyChoice(p,0);};
for(const hero of api.HEROES){
  for(const [rank,cap] of [[undefined,2],[-1,2],[1,3],[2,4],[99,4]]){
    const [p]=api.start([[hero.id,rank]]);
    assert.equal(p.wSlots,cap);assert.equal(p.pSlots,3);
    assert.deepEqual(p.weapons.map(w=>w.id),[hero.weapon]);
    const pool=Object.keys(api.WEAPONS).filter(id=>id!==hero.weapon&&id!=='zvonecek');
    for(let i=1;i<=cap;i++)use(p,'w',pool[i-1]);
    assert.equal(p.weapons.length,cap);
    use(p,'w',hero.weapon);
    assert.equal(p.weapons[0].lv,2);
    for(const c of api.rollChoices(p))if(c.kind==='w')assert(p.weapons.some(w=>w.id===c.id));
  }
  if(hero.id==='jezisek')continue;
  const [p]=api.start([[hero.id,2]]);
  for(const type of ['level','chest']){
    p.choiceType=type;
    for(let i=0;i<100;i++){
      p.rerolls=p.bans=1;
      p.choices=api.rollChoices(p);
      const check=()=>assert(!p.choices.some(c=>c.id==='zvonecek'),hero.id);
      check();api.rerollChoices(p);check();api.banChoice(p,0);check();
    }
  }
  use(p,'w','zvonecek');
  assert.equal(p.weapons.length,1);
  // Even an inconsistent inventory must not activate or evolve the restricted weapon.
  const bad={id:'zvonecek',lv:6,cd:0,evo:false};
  p.weapons.push(bad);p.passives.magnet=1;
  use(p,'e','zvonecek');assert(!bad.evo);
  assert(!api.rollChoices(p).some(c=>c.id==='zvonecek'));
  const enemy=api.spawnEnemy('holub',1,0),hp=enemy.hp;
  api.updateWeapon(p,bad,.1);assert.equal(enemy.hp,hp);
}
for(const pvp of [false,true]){
  const [p,q]=api.start([['jezisek',1],['kotlar',2]],pvp);
  assert.deepEqual(api.snap().P.map(x=>x[23]),[3,4]);
  for(let i=1;i<6;i++)use(p,'w','zvonecek');
  p.passives.magnet=1;p.choiceType='level';p.choices=api.rollChoices(p);
  assert.equal(p.choices[0].kind,'e');assert.equal(p.choices[0].id,'zvonecek');
  api.applyChoice(p,0);assert(p.weapons[0].evo);assert.equal(p.weapons.length,1);
  const target=api.spawnEnemy('holub',p.x+1,p.z),hp=target.hp;
  q.x=p.x+1;q.z=p.z;q.hp=40;p.weapons[0].cd=0;
  api.updateWeapon(p,p.weapons[0],.1);
  assert(target.hp<hp);assert(pvp?q.hp===40:q.hp>40);
}
console.log('PASS 22 heroes, 2–4 slots, exclusive bell, rerolls, evolution and party/PvP snapshots');
assert.equal(api.remainingShopCost(),15955);
for(const item of Object.values(SHOP))for(let l=1;l<item.max;l++)assert(item.cost(l)>item.cost(l-1));
const click=b=>ui.shopList.click({target:{closest:s=>s.includes('granat')?b.dataset.granat&&b:b}});
const slot={dataset:{k:'slotZ'}};
SAVE.kn=599;click(slot);assert.equal(SAVE.kn,599);
SAVE.kn=5138;click(slot);assert.equal(SAVE.kn,4538);assert.equal(SAVE.up.slotZ,1);
click(slot);click(slot);assert.equal(SAVE.kn,2738);assert.equal(SAVE.up.slotZ,2);
assert.equal(api.loadSave().up.slotZ,2);assert.match(ui.shopProgress.textContent,/4 \/ 4/);
SAVE.kn=5138;assert(!api.buyGranat('kotlar'));
for(const [id,it] of Object.entries(SHOP))SAVE.up[id]=it.max;
api.writeSave();assert.equal(api.loadSave().kn,5138);assert.equal(api.remainingShopCost(),0);
const gem={dataset:{granat:'kotlar'}};
click(gem);assert.equal(SAVE.kn,5138);click(gem);assert.equal(api.loadSave().kn,2138);
assert.equal(api.mySkin(),'granat');assert.deepEqual(api.loadSave().skins.kotlar,['granat']);
SAVE.kn=5138;click(gem);assert.equal(SAVE.kn,5138);assert(!api.buyGranat('jezisek'));
assert.equal(runKnedliky(0,0,false,1,0),0);
assert.equal(runKnedliky(6000,0,false,1,0),32);
assert.equal(runKnedliky(9600,0,false,2,0),48);
assert.equal(runKnedliky(15000,0,false,3,0),70);
assert.equal(runKnedliky(6000,3,true,1,0),76);
assert.equal(runKnedliky(6000,3,true,1,5),114);
assert.equal(runKnedliky(6000,3,true,1,50),114);
console.log('PASS shop transactions, saved balance, cosmetic confirmation and tier rewards');
