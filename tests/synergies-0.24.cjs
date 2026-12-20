const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
function part(a,b){
  const x=html.indexOf(a),y=html.indexOf(b,x+1);
  assert(x>=0&&y>x,a);
  return html.slice(x,y);
}
// Exercise the real talent and card UI, save format and combat simulation.
const ui={};
const $=id=>ui[id]??={classList:{add(){},remove(){},toggle(){}},addEventListener(k,fn){this[k]=fn;}};
const api=new Function('$',[
  part('const rand=','/* ================= ZVUK'),
  part('const SKINS=','const _sc='),
  part('const HEROES=','/* ---------- NEPŘÁTELÉ'),
  part('const ETYPES=','let SAVE=loadSave();'),
  `let disk='{}';const localStorage={getItem:()=>disk,setItem:(k,v)=>disk=v},SAVE=loadSave();
   let WORLD=145,colliders=[],BREAKS=[],selMap='sidliste',selTier=1,selHero='kotlar',SET={cam:1},window={};
   const terrainH=()=>0,inPool=()=>false;
   function sfx(){}function renderMenu(){}function toast(){}function cloudSaveSoon(){}function buildWorld(){}`,
  part('function writeSave()', 'const tierUnlocked='),
  part('function groundAt(','const W=m=>'),
  part('function collide(o,r,ay)','/* ---------- sdílené geometrie efektů'),
  part('const r2=','/* ================= ONLINE ŽEBŘÍČEK'),
  part('/* ================= SIMULACE','/* ================= SÍŤ (PeerJS)'),
  part('let choiceRR=','function showChoices('),
  'const PORT={};function renderHeroes(){}',
  part("let perkHero=","$('perkClose').onclick"),
  'const myName=()=>"Pepa",SOC={},heroDub={end(){}};function setMusic(){}function resetInput(){}function publishSocial(){}function broadcast(){}',
  part("let lastOver=null;","function togglePause()"),
  part('function renderStats()', '/* ---- nastavení'),
  `return {HEROES,TALENTS,heroTalents,SYNERGIES,WEAPONS,ITEMS,SAVE,writeSave,loadSave,levelForXP,perkRanks,
    pairList,renderStats,cardHtml,activePairs,rollChoices,applyChoice,giveItem,simUpdate,spawnEnemy,updateWeapon,snap,
    render(id){perkHero=selHero=id;renderPerks();},
    meta:myMeta,finish(){SIM_RUNNING=false;G.time=400;finishGame(false);return lastAllSt;},
    hit(p,e,id){curOwner=p;curSrc=id;hurtEnemy(e,10,0,0,0,p);},
    start(hero,meta={},pvp=false){
      newGame([{id:'p0',name:hero,hero,meta},{id:'p1',name:'Pepa',hero:'rybar',meta:{}}],'sidliste',1,pvp);
      MODE='host';state='play';SIM_RUNNING=true;
      G.spawnAcc=-1e9;G.hordeT=G.objT=G.evtT=1e9;G.objs=[];G.bossIdx=100;
      for(const p of G.players){p.x=p.z=0;p.crit=0;p.simImmortal=true;p.specT=999;p.inv=0;}
      G.players[1].weapons=[];return G;
    }};`
].join('\n'))($);
const {SAVE,HEROES,WEAPONS,ITEMS,SYNERGIES}=api;
let seed=24122026;
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function choose(p,id,kind='w'){p.choices=[{kind,id,r:0}];api.applyChoice(p,0);}
function step(n=1){for(let i=0;i<n;i++)api.simUpdate(1/30);}
function target(x=2,z=0){
  const e=api.spawnEnemy('holub',x,z);e.speed=0;e.maxHp=1e6;e.hp=4e5;return e;
}
const click=id=>ui.perkList.click({target:{closest:()=>({dataset:{k:id}})}});
const names=new Set();
assert.equal(HEROES.length,22);
for(const {id,weapon} of HEROES){
  const defs=api.heroTalents(id);
  assert.equal(defs.length,5);SAVE.hxp[id]=4000;
  api.render(id);
  assert(ui.perkPairs.innerHTML.includes(WEAPONS[weapon].name),id);
  for(const [i,t] of defs.entries()){
    names.add(t.name);
    assert(ui.perkList.innerHTML.includes(t.name)&&ui.perkList.innerHTML.includes(t.desc));
    ui.perkReset.onclick();
    for(let n=0;n<t.max+1;n++)click(t.id);
    assert.equal(api.loadSave().perks[id][t.id],t.max);
    const g=api.start(id,JSON.parse(JSON.stringify(api.meta()))),p=g.players[0];
    const row=api.TALENTS[id][i],mods=typeof row[3]==='string'?{[row[3]]:row[4]}:row[3];
    for(const [key,value] of Object.entries(mods))assert.equal(p.talent[key],value*t.max,id+' '+key);
    assert.deepEqual(g.players[1].talent,{});
    assert.equal(p.weapons[0].lv,1);
    p.specT=0;p.weapons[0].cd=0;target();step(40);
    assert([p.x,p.z,p.hp,p.maxHp,p.specT,p.weapons[0].cd].every(Number.isFinite),t.name);
  }
  ui.perkReset.onclick();assert.equal(SAVE.hxp[id],4000);
}
assert.equal(names.size,110);
assert.deepEqual([0,39,40,159,160,3999,4000,9999].map(api.levelForXP),[0,0,1,1,2,9,10,10]);
assert.deepEqual(api.perkRanks({sila:99,vydrz:4,tempo:-1,mistr:2},640),{sila:3,vydrz:1});
assert.deepEqual(api.perkRanks({sila:3,mistr:2},0),{});
SAVE.perks.rybar={sila:3,vydrz:1,tempo:2,stesti:2,mistr:2};
api.writeSave();api.render('rybar');click('vydrz');
assert.deepEqual(api.loadSave().perks.rybar,SAVE.perks.rybar);
const fishing=api.start('rybar',api.meta()),pep=fishing.players[0];
assert.equal(pep.talent.line,4.5);assert.equal(pep.maxHp,130);
target(16);pep.weapons[0].cd=0;step();assert.equal(fishing.proj[0].type,'hook');
assert.equal(SYNERGIES.length,30);
assert.equal(new Set(SYNERGIES.map(s=>s.id)).size,30);
for(const id in WEAPONS)assert(SYNERGIES.some(s=>[s.a,s.b].includes(id)),id);
function build(s,pvp=false){
  const hero=s.a==='zvonecek'?'jezisek':'kotlar';
  const g=api.start(hero,{slotZ:2},pvp),[p,q]=g.players;
  if(!p.weapons.some(w=>w.id===s.a))choose(p,s.a);
  if(WEAPONS[s.b]&&!p.weapons.some(w=>w.id===s.b))choose(p,s.b);
  if(ITEMS[s.b])api.giveItem(p,s.b);
  if(s.b==='parek'){g.pickups.push({x:0,z:0,kind:'parek',ms:0});step();}
  return {g,p,q};
}
for(const s of SYNERGIES){
  const {g,p,q}=build(s);
  assert(p.found.includes(s.id),s.id);
  assert(!q.found.length);
  const me=JSON.parse(JSON.stringify(api.snap().P[0]));
  assert(api.activePairs(me).some(v=>v.id===s.id),s.name);
  assert.equal(g.ev.filter(v=>v.k==='synergy'&&v.id===s.id).length,1);
  const e=target(),other=target(3.2);
  g.pickups.push({x:7,z:0,kind:'coin',val:1,ms:0});
  p.hp=q.hp=50;
  for(const w of p.weapons)w.cd=5;
  api.hit(p,e,s.a);
  const checks={
    vylov:()=>p.stat.dmg.syn_vylov===20,
    voditko:()=>p.prey===e&&p.preyUntil===2,
    snidane:()=>p.stat.dmg.pivo===12&&me[39]===8,
    havarie:()=>other.kbx>0&&other.hp<4e5,
    kolaps:()=>g.proj.some(x=>x.type==='cart'&&x.src==='syn_kolaps'),
    desitka:()=>g.zones[0]?.kind==='pivo',
    usneseni:()=>other.markUntil===4,
    tridnice:()=>other.slowHits?.has(.3),
    peceni:()=>p.hp===53&&other.hp<4e5,
    pruvan:()=>other.slowHits?.has(.55),
    jiskra:()=>other.fear===1,
    restart:()=>p.weapons.find(w=>w.id==='mobil').cd===4.3,
    sokol:()=>g.proj[0]?.type==='ball',
    menicko:()=>q.shield===9,
    uklid:()=>other.stun===1,
    koleda:()=>q.hp===55,
    dobirka:()=>p.gold===2,
    hlidka:()=>p.shield===10,
    zoo:()=>e.markUntil===3&&p.lure===e,
    reznik:()=>p.stat.dmg.syn_reznik===26,
    kolona:()=>g.zones[0]?.kind==='smoke',
    skluz:()=>g.zones[0]?.slow===.6,
    hlad:()=>p.hp===54&&p.weapons.find(w=>w.id==='sekacek').cd===4.5,
    pult:()=>e.markUntil===3&&p.gold===1,
    tuning:()=>p.hasteT===2&&other.hp<4e5,
    sklep:()=>g.pickups[0].bagOwner===p.id,
    servis:()=>q.shield===8,
    vitaminy:()=>p.hp===53.75,
    trenink:()=>q.teamAtkUntil===2,
    panika:()=>p.specT===998&&other.kbx>0
  };
  assert(checks[s.id](),s.id);
  if(s.cd){
    const count=g.ev.length;
    api.hit(p,e,s.a);assert.equal(g.ev.length,count+1,s.id+' cooldown');
  }
  if(s.b==='parek'){
    step(245);assert(!api.activePairs(api.snap().P[0]).length);
    choose(p,'pivo','e');g.pickups.push({x:0,z:0,kind:'parek',ms:0});step();
    assert.equal(api.snap().P[0][39],8);assert.equal(p.found.filter(id=>id===s.id).length,1);
  }
  else{
    // Prove the actual weapon (including its evolution) reaches the same trigger.
    for(const evo of [false,true]){
      const {g,p}=build(s);
      for(const w of p.weapons)w.cd=w.id===s.a?0:99;
      if(evo)choose(p,s.a,'e');
      for(const r of [1.4,3.2,5])for(let i=0;i<8;i++)target(r*Math.sin(i*Math.PI/4),r*Math.cos(i*Math.PI/4));
      for(let f=0;f<120&&p.readyAt[s.id]==null;f++)step();
      assert(p.readyAt[s.id]!=null,s.id+' evo='+evo);
      assert(p.weapons.length<=p.wSlots);
    }
  }
  const arena=build(s,true);assert(!arena.p.links.length&&!arena.p.found.length,s.id+' PvP');
}
{
  const [p]=api.start('rybar').players;
  let c;
  for(let i=0;i<100&&!c;i++)c=api.rollChoices(p).find(x=>x.id==='hasak');
  assert(c.pairs.includes('vylov'));assert(api.cardHtml(c,0).includes('Výlov rybníka'));
  choose(p,'hasak');choose(p,'jezci');assert.equal(p.weapons.length,2);
  assert.deepEqual(p.found,['vylov']);
  SAVE.hxp.rybar=0;SAVE.perks.rybar={};
  api.hit(p,target(),'udice');
  const results=JSON.parse(JSON.stringify(api.finish()));
  assert.deepEqual(results.p0.sum.sy,['vylov']);assert.deepEqual(results.p1.sum.sy,[]);
  assert.deepEqual(api.loadSave().sy,['vylov']);assert.equal(api.loadSave().hxp.rybar,40);
  assert(ui.oversum.innerHTML.includes('Výlov rybníka'));
  api.render('rybar');click('sila');click('vydrz');assert.deepEqual(api.loadSave().perks.rybar,{sila:1});
  api.renderStats();assert(ui.statsBody.innerHTML.includes('✅ Výlov rybníka'));
}
// High-tier talents and simultaneous allied buffs must survive the next cast.
const trained={_hxp:4000,_perk:{sila:2,vydrz:2,tempo:2,stesti:2,mistr:2}};
for(const [hero,key,seconds] of [['frantisek','reportUntil',14],['trener','teamAtkUntil',8],['hasic','waterCoverUntil',6.6],['jarda','shieldUntil',8]]){
  const g=api.start(hero,trained),[p,q]=g.players;
  p.specT=0;step();assert(Math.abs(q[key]-g.time-seconds)<1e-6,hero);
  q[key]=100;p.specT=0;step();assert.equal(q[key],100,hero);
}
{
  const [p]=api.start('filda',trained).players;
  for(let i=0;i<10;i++){const e=target();e.hp=1;api.hit(p,e,'klavesnice');}
  assert.equal(p.rageT,4);assert.equal(p.ocReady,13);
}
{
  const g=api.start('instalater',trained),[p]=g.players;
  p.moving=true;p.slideT=.3;step();
  assert(Math.abs(p.press-(.35+1.5)*1.4/30)<1e-6);
}
{
  const g=api.start('jezisek',trained),[p,q]=g.players;
  q.x=10.5;q.hp=40;p.specT=0;step();assert(q.hp>40);assert.equal(q.shield,16);
  assert(!api.rollChoices(q).some(c=>c.id==='zvonecek'));
}
{
  const g=api.start('kotlar',trained),[p]=g.players;
  target(3);p.specT=0;p.weapons[0].cd=3;step(6);
  assert.equal(p.shield,12);assert(p.specT<8.6);
}
{
  const g=api.start('rybar',{slotZ:2}),[p]=g.players;
  choose(p,'hasak');choose(p,'jezci');choose(p,'hadice');
  assert.equal(p.links.length,3);assert.equal(p.weapons.length,4);
  const e=target(6);api.hit(p,e,'udice');
  assert.equal(p.stat.dmg.syn_vylov,20);assert.equal(p.prey,e);
  assert(!p.stat.dmg.syn_havarie,'a bonus strike must not recursively trigger a wave');
  api.hit(p,e,'hasak');assert(p.stat.dmg.syn_havarie>0);
}
console.log('OK: 110 talents, save and reset, 30 synergies, normal and evolved weapons, co-op and PvP.');
