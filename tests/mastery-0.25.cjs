const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
function part(a,b){
  const i=html.indexOf(a),j=html.indexOf(b,i+1);assert(i>=0&&j>i,a);return html.slice(i,j);
}
const ui={},$=id=>ui[id]??={classList:{add(){},remove(){},toggle(){}}};
const api=new Function('$',[
  part('const rand=','/* ================= ZVUK'),
  part('const SKINS=','const _sc='),
  part('const HEROES=','/* ---------- NEPŘÁTELÉ'),
  part('const ETYPES=','let SAVE=loadSave();'),
  `let disk='{"hxp":{"rybar":12000,"kotlar":999},"perks":{"rybar":{"sila":2}},"kn":77}';
   const localStorage={getItem:()=>disk,setItem:(k,v)=>disk=v},SAVE=loadSave(),WORLD=145,colliders=[],BREAKS=[];
   let selHero='rybar',selMap='sidliste',selTier=1,SET={cam:1},window={};
   const terrainH=()=>0,inPool=()=>false;
   function sfx(){}function toast(){}function cloudSaveSoon(){}function buildWorld(){}`,
  part('function writeSave()', 'const tierUnlocked='),
  part('function groundAt(','const W=m=>'),
  part('function collide(o,r,ay)','/* ---------- sdílené geometrie efektů'),
  part('const r2=','/* ================= ONLINE ŽEBŘÍČEK'),
  part('/* ================= SIMULACE','/* ================= SÍŤ (PeerJS)'),
  'const myName=()=>"Pepa",SOC={},heroDub={end(){}};function setMusic(){}function resetInput(){}function publishSocial(){}function broadcast(){}',
  part('let lastOver=null;','function renderSummary(').split('function fmtN(')[0],
  `return {HEROES,MASTERY,MOD_TEXT,SAVE,writeSave,loadSave,masteryRank,masteryXP,masteryBuild,masteryFor,
    heroLevel,skinOwned,myMeta,mySkin,snap,spawnEnemy,updateWeapon,simUpdate,
    finish(){G.time=10;SIM_RUNNING=false;finishGame(false);},
    arena(winner){G.time=10;G.pvpWinner=winner;SIM_RUNNING=false;finishGame(true);return lastAllSt;},
    hit(p,e,id){curOwner=p;curSrc=id;hurtEnemy(e,100,0,0,0,p);},
    run(hero,mod='base',alt=false,pvp=false,xp=12000){
      const meta={_hxp:xp,_master:{mod,alt,title:true}};
      newGame([{id:'p0',name:'A',hero,meta,skin:'koruna'},{id:'p1',name:'B',hero:'kotlar',meta:{}}],'sidliste',1,pvp);
      MODE='host';state='play';SIM_RUNNING=true;
      G.spawnAcc=-1e9;G.hordeT=G.objT=G.evtT=1e9;G.objs=[];G.bossIdx=100;
      for(const p of G.players){p.x=p.z=0;p.crit=0;p.simImmortal=true;p.inv=0;p.quoteT=999;p.hp=p.maxHp/2;}
      G.players[1].weapons=[];G.players[1].specT=999;return G;
    }};`
].join('\n'))($);
const {SAVE,MASTERY,masteryRank,masteryXP,masteryBuild,run}=api;
for(let n=1;n<=30;n++){
  assert.equal(masteryRank(masteryXP(n)-1),n-1);
  assert.equal(masteryRank(masteryXP(n)),n);
}
assert.equal(masteryRank(1e8),30);assert.equal(api.heroLevel('rybar'),10);
assert.equal(api.myMeta()._master.mod,'base');assert.deepEqual(api.myMeta()._perk,{sila:2});
assert.equal(api.skinOwned('kotlar','vltava'),false);
SAVE.mastery.rybar={mod:'current',alt:true,title:false};SAVE.skinSel.rybar='koruna';api.writeSave();
assert.equal(api.mySkin(),'koruna');assert.equal(api.myMeta()._master.title,false);
assert.deepEqual(api.loadSave().mastery,SAVE.mastery);assert.equal(api.loadSave().kn,77);
assert.equal(api.masteryFor('kotlar').alt,false);
run('kotlar');api.finish();assert.equal(api.loadSave().hxp.kotlar,1000);
assert.equal(api.skinOwned('kotlar','vltava'),true);assert.match(ui.overkn.innerHTML,/Vzhled Vltava/);
assert.equal(new Set(Object.values(MASTERY).map(m=>m[0])).size,22);
assert.equal(new Set(Object.values(MASTERY).map(m=>m[5])).size,22);
function enemy(x,z=0){
  const e=api.spawnEnemy('holub',x,z);e.speed=0;e.hp=e.maxHp=1e5;return e;
}
const step=n=>{for(let j=0;j<n;j++)api.simUpdate(1/30)};
for(const {id,weapon} of api.HEROES){
  const m=MASTERY[id];assert(m&&m[1]!==m[3],id);
  for(const key of [m[1],m[3]]){
    assert(api.MOD_TEXT[key]);
    const raw={mod:key,alt:true,title:true};
    assert.equal(masteryBuild(id,3999,raw).mod,'base');
    assert.equal(masteryBuild(id,4000,raw).mod,key);
    assert.equal(masteryBuild(id,5999,raw).alt,false);
    assert.equal(masteryBuild(id,6000,raw).alt,true);
    assert.equal(masteryBuild(id,7999,raw).title,false);
    assert.equal(masteryBuild(id,8000,raw).title,true);
    assert.equal(masteryBuild(id,12000,{mod:'unknown'}).mod,'base');
    const pv=run(id,key,true,true).players[0];
    assert.deepEqual([pv.mod,pv.alt,pv.title,pv.skin],['base',false,true,'koruna']);
    const locked=run(id,key,true,false,0).players[0];
    assert.deepEqual([locked.mod,locked.alt,locked.title,locked.skin],['base',false,false,'normal']);
    const g=run(id,key,true),[p,ally]=g.players;
    assert.equal(p.specT,m[6]);assert.equal(p.wSlots,2);assert.equal(p.weapons[0].id,weapon);
    const targets=[enemy(2),enemy(3,1),enemy(4,-1),enemy(6)];
    const [e]=targets;e.elite=true;
    api.hit(p,e,'other');assert.equal(e.hp,99900);
    e.markUntil=0;api.hit(p,e,weapon);assert.equal(99900-e.hp,({fast:90,heavy:130,hunt:135})[key]||100,id);
    if(key==='mark')assert(e.markUntil>0);
    if(key==='frost')assert.equal(e.slowHits.get(.3),2);
    if(key==='cover')assert.equal(p.shield,6);
    step(2);p.specT=0;step(1);
    assert.equal(p.specT,m[6],id);
    assert(g.ev.some(v=>v.k==='say'&&v.t===m[5]+'!'),id);
    const row=api.snap().P[0];assert.deepEqual(row.slice(40),[1,1,key,30]);
    if(id==='kotlar')assert.equal(ally.shield,18);
    if(id==='ucitel')assert(ally.reportUntil>5&&ally.teamAtkUntil>5);
    if(id==='rybar')assert(g.zones.some(z=>z.kind==='net'&&z.src==='special'));
    if(id==='ridic')assert.equal(g.proj.filter(q=>q.type==='bus'&&q.src==='special').length,3);
    if(id==='postarka')assert.equal(g.proj.filter(q=>q.type==='balik'&&q.src==='special').length,4);
    step(100);
    assert(Number.isFinite(p.hp)&&targets.every(q=>Number.isFinite(q.hp)),id);
    assert.equal(p.weapons.length,1);
  }
}
for(const mod of ['base','trap','current']){
  const g=run('rybar',mod),p=g.players[0];p.specT=999;
  const t=enemy(8),a=enemy(9,1),b=enemy(9,-1);
  const w=p.weapons[0];w.cd=0;api.updateWeapon(p,w,0);
  const q=g.proj[0];q.target=t;step(20);
  if(mod==='base')assert(t.x<7);
  else assert(t.x>7.5);
  assert.equal(g.zones.some(z=>z.kind==='net'),mod==='trap');
  if(mod==='current')assert(a.hp<a.maxHp&&b.hp<b.maxHp);
}
// The common end-of-match flag must not pay every player the winner's bonus.
run('kotlar','base',false,true);const stats=api.arena('p1');
assert.equal(stats.p0.w,0);assert.equal(stats.p1.w,1);
assert(stats.p0.s<stats.p1.s);
assert.equal(SAVE.hxp.kotlar,1001);
run('kotlar','base',false,true);api.arena('p0');
assert.equal(SAVE.hxp.kotlar,1052);
console.log('OK: 30 ranks, legacy XP, 44 loadouts, 22 alternate skills, host snapshots, PvP and fishing.');
