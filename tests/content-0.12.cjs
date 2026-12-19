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
  advanceMover,addZone,damagePlayer,giveItem,spawnEnemy,homeRepair,snap,QTYPES,ZKINDS};`
].join('\n'))();
const near=(x,y)=>assert(Math.abs(x-y)<1e-6,`${x} != ${y}`);
const step=n=>{for(let i=0;i<n;i++)api.simUpdate(.05)};
const damage=(p,d)=>{p.inv=0;api.damagePlayer(p,d)};
const grant=(p,id,n=1)=>{for(let i=0;i<n;i++)api.giveItem(p,id)};
assert.deepEqual([api.HEROES.length,...[api.WEAPONS,api.EVOS,api.ITEMS].map(x=>Object.keys(x).length)],[21,32,32,23]);
assert.equal(api.HERO_PRICE,250);assert.equal(api.HEROES.find(h=>h.id==='jarda').classId,'support');
for(const t of [0,1,2,3]){api.SAVE.maps.sidliste=t;assert.equal(api.heroUnlocked('jarda'),t>=2)}
api.SAVE.maps.sidliste=0;api.SAVE.unl.push('jarda');assert(api.heroUnlocked('jarda'));
let g=api.game(['jarda']),p=g.players[0],w=p.weapons[0];
assert.deepEqual([w.id,p.hp,p.maxHp,p.armor,p.area,p.speed,p.specT],['pena',100*1.15,100*1.15,2,1.1,8,16]);
// Stationary enemy, only one cast, five ticks of real damage.
const e=api.spawnEnemy('holub',14.1,0);e.hp=e.maxHp=1000;e.speed=0;
w.cd=0;api.updateWeapon(p,w,.01);assert.equal(g.proj.length,0);
e.x=10;w.cd=0;api.updateWeapon(p,w,.01);
near(w.cd,2.8);near(g.proj[0].r,2.75);assert.equal(api.QTYPES[api.snap().Q[0][1]],'pena');
p.weapons=[];step(10);
assert.equal(api.ZKINDS[api.snap().Z[0][1]],'pena');near(g.zones[0].slow,.35);
step(54);near(e.hp,975);assert.equal(g.zones.length,0);
p.weapons=[w];w.lv=6;p.passives.porce=1;p.pending=1;p.choices=api.rollChoices(p);assert.equal(p.choices[0].kind,'e');
api.applyChoice(p,0);assert(w.evo);assert.deepEqual(p.evos,['pena']);w.cd=0;
api.updateWeapon(p,w,.01);near(g.proj[0].slow,.45);near(g.proj[0].dmg,29);near(g.proj[0].r,4.5*1.1*1.25);
console.log('PASS roster, unlock, chest catalog, 5 foam ticks, targeting, evolution, projectile and zone snapshots');
g=api.game(['jarda','trener','trener','trener']);let [j,a,b,c]=g.players;a.x=7;b.x=7.1;c.dead=true;c.x=-5;
step(319);near(j.shield,0);step(2);
assert.deepEqual(g.players.map(q=>q.shield),[18,12,0,0]);assert.equal(api.snap().P[1][29],12);
damage(a,7);near(a.hp,100);near(a.shield,5);near(a.shieldAbsorbed,7);
damage(a,10);near(a.hp,95);near(a.shield,0);near(a.dmgTaken,5);near(a.shieldAbsorbed,12);
api.homeRepair(j);api.homeRepair(j);near(a.shield,12);step(101);near(a.shield,0);
g=api.game(['jarda','trener'],true);[j,a]=g.players;api.homeRepair(j);near(j.shield,6);near(a.shield,0);
grant(j,'sklenicka');damage(j,21);near(j.hp,106.75);near(j.shieldAbsorbed,6);
console.log('PASS co-op shield range/death/overflow/refresh/expiry, PvP self only and glass reduction');
g=api.game(['trener']);p=g.players[0];grant(p,'sklenicka');damage(p,20);near(p.hp,90);
g.time=19.99;damage(p,20);near(p.hp,70);g.time=20;damage(p,20);near(p.hp,60);
grant(p,'sklenicka',7);near(p.glassCd,12);g.time=32;damage(p,20);near(p.hp,50);
g=api.game(['trener']);p=g.players[0];grant(p,'oplatka');damage(p,75);near(p.hp,25);damage(p,1);near(p.hp,36);
damage(p,20);near(p.hp,16);grant(p,'oplatka',5);near(p.waferHeal,24);
g.time=30;damage(p,4);near(p.hp,36);g.time=61;damage(p,1000);assert(p.dead);near(p.hp,0);
g=api.game(['trener']);p=g.players[0];grant(p,'reklamace');assert.deepEqual([p.rerolls,p.bans],[3,2]);
const speed=p.speed;grant(p,'hlinik');near(p.speed,speed*1.05);near(p.armor,1);grant(p,'hlinik',16);near(p.speed,p.spdCap);
g=api.game(['trener','jarda']);[a,j]=g.players;j.x=11;grant(a,'igelitka');g.time=15;grant(a,'igelitka');
near(a.magnet,3.5*1.15**2);near(a.bagAt,20);g.time=19.98;
g.pickups=['coin','gold','coin'].map((kind,i)=>({id:g.nid++,kind,x:i===2?-10.1:9,z:0,val:1,mag:false,ms:0}));
j.magnet=0;step(1);near(a.bagAt,g.time+20);assert.equal(g.pickups[0].bagOwner,a.id);
assert(!g.pickups[1].mag&&!g.pickups[2].mag);assert(g.pickups[0].x<9);
step(12);assert.equal(a.xp,1);assert.equal(j.xp,1);
console.log('PASS all five chest items, HP threshold, lethal hits, cooldowns, stack limits and co-op coin collection');

g=api.game(['jarda','trener'],true);[j,a]=g.players;a.x=4;
api.addZone(j,'pena',4,0,6,2.5,.5,0,.35,.8);
api.addZone(j,'pena',4,0,6,2.5,.5,0,.45,.8);
step(1);near(j.foamSlow,0);near(a.foamSlow,.45);
api.advanceMover(a,.05,1,0,true);near(a.x,4+a.speed*.05*.55);
a.x=14;step(1);near(a.foamSlow,0);
console.log('PASS PvP foam strongest slow, movement and release outside area');
