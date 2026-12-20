const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const between=(a,b)=>{const x=h.indexOf(a),y=h.indexOf(b,x+1);assert(x>=0&&y>x,[a,b].join(' / '));return h.slice(x,y)};
const api=new Function([
 between('const rand=','/* ================= ZVUK'),
 between('const SKINS=','const _sc='),
 between('const HEROES=','/* ---------- NEPŘÁTELÉ'),
 between('const ETYPES=','const SAVE_KEY='),
 'const SAVE={maps:{},unl:[]};const WORLD=145;let colliders=[],BREAKS=[],selMap="sidliste",selTier=1,selHero="kotlar";const SET={cam:1};const terrainH=()=>0,inPool=()=>false;function buildWorld(){}function sfx(){};const window={};',
 between('function groundAt(','const W=m=>'),
 between('function collide(o,r,ay)','/* ---------- sdílené geometrie efektů'),
 between('const r2=','/* ================= ONLINE ŽEBŘÍČEK'),
 between('/* ================= SIMULACE','/* ================= SÍŤ (PeerJS)'),
 between('const heroUnlocked=', 'const mapUnlocked='),
 `function game(ids,pvp=false){
  newGame(ids.map((hero,i)=>({id:'p'+i,name:hero,hero,meta:{},skin:'normal'})),'sidliste',1,pvp);
  G.spawnAcc=-1e9;G.hordeT=G.objT=G.evtT=1e9;G.objs=[];
  for(const p of G.players){p.x=p.z=p.y=0;p.inv=0;p.crit=0;p.quoteT=1e9;}
  MODE=ids.length===1?'solo':'host';state='play';SIM_RUNNING=true;return G;
 }
 return {game,HEROES,WEAPONS,EVOS,ITEMS,heroUnlocked,SAVE,HERO_PRICE,rollChoices,applyChoice,updateWeapon,simUpdate,
  advanceMover,addZone,damagePlayer,giveItem,spawnEnemy,homeRepair,snap,QTYPES,ZKINDS,HERO_LORE,HERO_FEATS,START_HEROES,UNLOCK,SKINS,grantShield,hurtEnemy,gainXp,chestPrice,PERKS};`
].join('\n'))();

const near=(x,y)=>assert(Math.abs(x-y)<1e-6,`${x} != ${y}`);
function scene(ids,pvp=false){const g=api.game(ids,pvp);for(const p of g.players){p.weapons=[];p.specT=1e6;}g.bossIdx=3;return g;}
function cast(g,p){p.specT=0;api.simUpdate(.03);}
assert.equal(api.HEROES.length,22);
assert.equal(api.HEROES[0].id,'kotlar');assert.equal(api.HEROES[0].name,'Král laviček');
assert.equal(api.START_HEROES[0],'kotlar');
assert(!api.HEROES.some(h=>h.id==='lavicky'||h.name==='Sekuriťák'));assert(!api.UNLOCK.kotlar);assert(api.heroUnlocked('kotlar'));
assert(api.HEROES.every(h=>h.story&&h.special&&h.desc&&api.HERO_FEATS[h.id]&&api.WEAPONS[h.weapon]&&api.EVOS[h.weapon]));
assert.deepEqual(Object.keys(api.HERO_FEATS).sort(),api.HEROES.map(h=>h.id).sort());
assert(api.SKINS.mistr);
let g=api.game(['kotlar']),p=g.players[0],w=p.weapons[0];near(p.maxHp,125);near(p.armor,4);
const e=api.spawnEnemy('holub',3,0);e.speed=0;e.hp=e.maxHp=1000;w.cd=0;
api.updateWeapon(p,w,.01);assert(e.hp<1000&&e.kbx>0);
p.weapons=[];cast(g,p);const cart=g.proj.find(q=>q.type==='cart');assert(cart&&cart.vx>0);assert(api.snap().Q.some(q=>api.QTYPES[q[1]]==='cart'));
const hp=e.hp;for(let i=0;i<20;i++)api.simUpdate(.03);assert(e.hp<hp);assert(cart.hits.size>=1);
console.log('PASS starter stats, bag damage/knockback, cart collision and snapshot');
g=scene(['kotlar','adam']);[p]=g.players;cast(g,p);assert(g.proj.some(q=>q.type==='cart'));near(p.shield,0);near(g.players[1].shield,0);
g=scene(['babicka','adam','adam']);[p]=g.players;g.players[1].hp=50;g.players[2].hp=50;g.players[2].x=12;cast(g,p);assert(g.zones.some(z=>z.kind==='obed'));for(let i=0;i<40;i++)api.simUpdate(.03);assert(g.players[1].hp>55);near(g.players[2].hp,50);
g=scene(['babicka','adam'],true);[p]=g.players;g.players[1].hp=50;cast(g,p);for(let i=0;i<40;i++)api.simUpdate(.03);near(g.players[1].hp,50);
g=scene(['frantisek','adam']);[p]=g.players;cast(g,p);api.gainXp(g.players[1],5);near(g.players[1].xp,5.75);assert.equal(p.rerolls,3);cast(g,p);assert.equal(p.rerolls,3);
g=scene(['hasic','adam']);[p]=g.players;cast(g,p);assert(g.players.every(q=>q.waterCoverUntil>g.time));
g=scene(['trener','adam']);[p]=g.players;g.players[1].hp=50;cast(g,p);assert(g.players.every(q=>q.teamAtkUntil>g.time));assert(g.players[1].hp>50);
g=scene(['trener','adam'],true);[p]=g.players;cast(g,p);assert(p.teamAtkUntil>g.time&&!g.players[1].teamAtkUntil);
g=scene(['postarka','adam']);[p]=g.players;g.players[1].hp=50;cast(g,p);assert(g.players[1].hp>50||g.players[1].teamAtkUntil>g.time);
g=scene(['jidelna']);[p]=g.players;cast(g,p);assert.equal(g.pickups.filter(c=>c.kind==='parek').length,3);
console.log('PASS support range, self-only PvP heals/buffs, healing zone, free lunch, parcel, XP, reroll, water cover and team attack');
g=scene(['misa']);[p]=g.players;let t=api.spawnEnemy('holub',5,0);t.hp=t.maxHp=1000;t.speed=0;cast(g,p);assert(g.proj.some(q=>q.type==='skrin'));for(let i=0;i<25;i++)api.simUpdate(.03);assert(t.hp<1000);assert(g.zones.some(z=>z.kind==='skrin'&&z.block));
g=scene(['vrchni']);[p]=g.players;t=api.spawnEnemy('holub',5,0);t.hp=t.maxHp=10000;t.speed=0;for(let i=0;i<8;i++)api.hurtEnemy(t,1,0,0,0,p);near(p.serveStacks,5);
w={id:'tacek',lv:1,cd:0,t:0};api.updateWeapon(p,w,.01);assert(g.proj.some(q=>q.type==='tacek'));
g=scene(['adam']);[p]=g.players;t=api.spawnEnemy('holub',3,0);t.hp=t.maxHp=10000;t.speed=0;w={id:'kopy',lv:1,cd:0,t:0};for(let i=0;i<3;i++){w.cd=0;api.updateWeapon(p,w,.01);}near(p.combo,0);near(10000-t.hp,44);
g=scene(['ucitel']);[p]=g.players;t=api.spawnEnemy('holub',3,0);t.hp=t.maxHp=1000;t.speed=0;cast(g,p);assert(t.markUntil>g.time);const before=t.hp;api.hurtEnemy(t,100,0,0,0,p);near(before-t.hp,115);
g=scene(['urednice']);[p]=g.players;t=api.spawnEnemy('holub',3,0);t.hp=t.maxHp=1000;t.speed=0;cast(g,p);assert(t.stun>1.5);assert(t.slowT>=1.9);
g=scene(['ridic']);[p]=g.players;cast(g,p);assert.equal(g.proj.filter(q=>q.type==='bus').length,4);assert(g.proj.every(q=>q.wait>0));
g=scene(['prodavacka']);[p]=g.players;const base=api.chestPrice(p);cast(g,p);assert(api.chestPrice(p)<base);assert(p.goldBoostUntil>g.time);
g=scene(['filda']);[p]=g.players;for(let i=0;i<18;i++){t=api.spawnEnemy('holub',3,0);t.hp=1;api.hurtEnemy(t,5,0,0,0,p);}near(p.rageT,4);
g=scene(['rybar']);[p]=g.players;for(let i=0;i<6;i++){t=api.spawnEnemy('holub',10+i*.3,0);t.speed=0;}cast(g,p);assert(g.enemies.filter(e=>!e.def.static).every(e=>Math.hypot(e.x-p.x,e.z-p.z)>4));
g=scene(['jezkova']);[p]=g.players;p.weapons=[{id:'jezci',lv:1,cd:0,t:0}];t=api.spawnEnemy('holub',6,0);t.hp=t.maxHp=500;t.speed=0;cast(g,p);assert.equal(p.weapons[0].focus,t);
g=scene(['instalater']);[p]=g.players;p.moving=true;for(let i=0;i<30;i++)api.simUpdate(.1);near(p.press,1);
console.log('PASS cabinet blocker, trays, stack cap, every third strike, marks, stamp slow, bus routes, sale, overclock, bait, dachshund focus, pressure');
const saveFn=new Function('localStorage','PERKS','const SAVE_KEY="megaknedlik-save";'+between("function loadSave()","let SAVE=loadSave();")+"return loadSave();");
const read=x=>saveFn({getItem:()=>x==null?null:JSON.stringify(x)},api.PERKS);
const old={hxp:{kotlar:432},skins:{kotlar:['night']},kn:77,unl:['adam']};const saved=read(old);
assert.equal(saved.hxp.kotlar,432);assert.deepEqual(saved.skins.kotlar,['night']);assert(saved.unl.includes('adam'));assert.equal(saved.kn,77);
assert.equal(read(null).rosterVersion,141);
const p0=api.PERKS[0].id,p1=api.PERKS[1].id;
const dup={rosterVersion:14,hxp:{kotlar:500,lavicky:500,adam:12},hw:{kotlar:1,lavicky:2},perks:{kotlar:{[p0]:1},lavicky:{[p1]:1}},skins:{kotlar:['night'],lavicky:['retro','night']},skinSel:{kotlar:'night',lavicky:'retro'},feats:{lavicky:true},unl:['lavicky','adam','kotlar'],maps:{sidliste:2}};
const merged=read(dup);
assert.equal(merged.hxp.kotlar,1000);assert.equal(merged.hxp.adam,12);assert.equal(merged.hw.kotlar,3);assert.deepEqual(merged.perks.kotlar,{[p0]:1,[p1]:1});
assert.deepEqual(merged.skins.kotlar,['night','retro']);assert.equal(merged.skinSel.kotlar,'retro');assert(merged.feats.kotlar);
for(const field of ['hxp','hw','perks','skins','skinSel','feats'])assert(!Object.hasOwn(merged[field],'lavicky'));
assert(!merged.unl.includes('lavicky'));assert.equal(merged.maps.sidliste,2);assert.deepEqual(read(merged),merged);
assert(api.HERO_FEATS.kotlar.ok({m:'sidliste',sec:300}));assert(!api.HERO_FEATS.kotlar.ok({m:'skola',sec:300}));
console.log('PASS 21 characters, one starter, old and duplicate save migration, no double merge, personal feat');
