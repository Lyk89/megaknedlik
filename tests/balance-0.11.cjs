const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const between=(a,b)=>{const x=h.indexOf(a),y=h.indexOf(b,x+1);assert(x>=0&&y>x,[a,b].join(' / '));return h.slice(x,y)};
const api=new Function([
 between('const rand=','/* ================= ZVUK'),
 between('const SKINS=','const _sc='),
 between('const HEROES=','/* ---------- NEPŘÁTELÉ'),
 between('const ETYPES=','const SAVE_KEY='),
 'const SAVE={};const WORLD=145;let colliders=[],BREAKS=[],selMap="sidliste",selTier=1,selHero="kotlar";const SET={cam:1};const terrainH=()=>0,inPool=()=>false;function buildWorld(){}function sfx(){};const window={};',
 between('function groundAt(','const W=m=>'),
 between('function collide(o,r,ay)','/* ---------- sdílené geometrie efektů'),
 between('const r2=','/* ================= ONLINE ŽEBŘÍČEK'),
 between('/* ================= SIMULACE','/* ================= SÍŤ (PeerJS)'),
 `function game(hero='trener',pvp=false){
  colliders=[];newGame([{id:'p0',name:'test',hero,meta:{},skin:'normal'},...(pvp?[{id:'p1',name:'test 2',hero:'kotlar',meta:{},skin:'normal'}]:[])],'sidliste',1,pvp);
  G.spawnAcc=-1e9;G.hordeT=G.objT=G.evtT=1e9;G.objs=[];
  for(const p of G.players){p.x=p.z=p.y=0;p.weapons=[];p.specT=p.quoteT=1e9;p.inv=0;p.crit=0;p.hp=p.maxHp;p.armor=0;}
  MODE=pvp?'host':'solo';state='play';return G;
 }
 return {game,newPlayer,STATS,RAR,rollStats,applyStats,hurtEnemy,spawnEnemy,simUpdate,moveLocal,navigateEnemy,enemyPlatformMove,acceptRemoteInput,advanceRemotePlayers,clearRemoteInput,pvpCanHit,updateWeapon,snap,keys,setCols:c=>colliders=c,MODE:()=>MODE};
 `
].join('\n'))();
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,`${a} != ${b}`);
assert.equal(api.newPlayer('a','a','libso',0,{},'normal').maxHp,120);
assert.equal(api.newPlayer('a','a','vrchni',0,{},'normal').armor,1);
// Lifesteal: scaled rarity, overkill, static, dead, cap and unlimited enemy count does not bypass healing cap.
let G=api.game(),P=G.players[0];P.hp=50;api.applyStats(P,[['vysavani',1]]);near(P.lifesteal,.01);
api.applyStats(P,[['vysavani',3.5]]);near(P.lifesteal,.045);
api.applyStats(P,[['vysavani',100]]);near(P.lifesteal,.1);
P.leechBudget=4;let e=api.spawnEnemy('holub',20,20);e.hp=5;api.hurtEnemy(e,100,0,0,0,P);near(P.hp,50.5);
e=api.spawnEnemy('holub',20,20);e.hp=1000;api.hurtEnemy(e,100,0,0,0,P);near(P.hp,54);
const hp=P.hp;api.hurtEnemy(e,100,0,0,0,P);near(P.hp,hp);
api.simUpdate(.25);near(P.leechBudget,1);api.hurtEnemy(e,100,0,0,0,P);near(P.hp,55);
P.leechBudget=4;P.hp=99.5;api.hurtEnemy(e,10,0,0,0,P);near(P.hp,100);
assert.equal(api.snap().P[0][28],10);
// Haste expires after three seconds, including the movement loop.
G=api.game();P=G.players[0];P.hasteT=3;
for(let i=0;i<60;i++){api.moveLocal(1/30);api.simUpdate(1/30);}
near(P.hasteT,1);
for(let i=0;i<30;i++){api.moveLocal(1/30);api.simUpdate(1/30);}
near(P.hasteT,0);
// Cooldown affects fixed-tick aura and contact hits.
G=api.game();P=G.players[0];P.cdMult=.5;let w={id:'ponozky',lv:1,cd:0,t:0};api.updateWeapon(P,w,.01);near(w.cd,.25);
w={id:'jezci',lv:1,cd:0,t:0};e=api.spawnEnemy('holub',2,0);e.hp=100;api.updateWeapon(P,w,.01);assert.equal(w.dogs.length,2);for(let i=0;i<40;i++)api.updateWeapon(P,w,1/30);assert(e.hp<100,'dachshund bites nearby enemy');
w={id:'kopy',lv:1,cd:0,t:0};e=api.spawnEnemy('holub',3.95,0);e.hp=100;api.updateWeapon(P,w,.01);assert(e.hp<100,'extended kick reaches target');
// Real wall: enemies from all four approaches reach the opposite side.
for(const [x,z,tx,tz] of [[-8,0,8,0],[8,0,-8,0],[0,-8,0,8],[0,8,0,-8]]){
 G=api.game();P=G.players[0];P.x=tx;P.z=tz;P.hp=P.maxHp=1000;
 api.setCols([{x:0,z:0,hw:3,hd:3}]);e=api.spawnEnemy('holub',x,z);e.speed=5;
 for(let i=0;i<360;i++){api.simUpdate(1/30);if(P.hp<1000)break;}
 assert(P.hp<1000,JSON.stringify({name:'nav around wall',x,z,ex:e.x,ez:e.z,nav:e.nav}));
}
// PvP walls & roof, no leech cards; valid same-level hits and no position from client.
G=api.game('kotlar',true);P=G.players[0];const T=G.players[1];P.x=-6;T.x=6;
api.setCols([{x:0,z:0,hw:3,hd:3}]);assert(!api.pvpCanHit(P,T));api.setCols([]);assert(api.pvpCanHit(P,T));T.y=2.8;assert(!api.pvpCanHit(P,T));T.y=0;
for(let i=0;i<100;i++)assert(!api.rollStats(3).some(c=>c[0]==='vysavani'));
const input={mx:999,mz:999,x:144,y:999,z:144,l:1,j:1,s:1};
assert(api.acceptRemoteInput(T,input));near(Math.hypot(T.netInput.mx,T.netInput.mz),1);near(T.x,6);near(T.y,0);
assert(!api.acceptRemoteInput(T,{mx:Infinity,mz:0}));assert(!api.acceptRemoteInput(T,{x:999,y:999,z:999}));
api.advanceRemotePlayers(1/30);assert(T.x<7&&T.y<1&&T.jumps===1);assert(!T.netInput.j);assert(T.slideCd>0);
for(let i=0;i<6;i++){api.acceptRemoteInput(T,{mx:1,mz:0,j:1,s:1});api.advanceRemotePlayers(1/30);api.simUpdate(1/30);}
assert(T.jumps<=2);assert(T.y<5);
G.time+=.5;api.advanceRemotePlayers(1/30);assert(!T.netInput&&!T.moving);
// A projectile must not consume its pierce on the shooter's own proxy.
G=api.game('kotlar',true);P=G.players[0];const target=G.players[1];P.x=-3;target.x=3;P.weapons=[{id:'poznamka',lv:1,cd:0,t:0}];
api.setCols([{x:0,z:0,hw:1,hd:2}]);for(let i=0;i<60;i++)api.simUpdate(1/30);near(target.hp,target.maxHp);
api.setCols([]);for(let i=0;i<90;i++)api.simUpdate(1/30);assert(target.hp<target.maxHp,'unobstructed PvP target is damaged');near(P.hp,P.maxHp);
console.log('PASS hero buffs, leech scaling/overkill/budget/HP/snapshot, energy timer, attack speed, wall navigation, PvP height/LOS, authoritative remote input');
