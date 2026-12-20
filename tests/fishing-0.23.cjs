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
 return {game,slowHit,colliders,updateWeapon,simUpdate,spawnEnemy,snap,ZKINDS};`
].join('\n'))();

const near=(x,y)=>assert(Math.abs(x-y)<1e-6,`${x} != ${y}`);
function scene(ids=['rybar'],pvp=false){
  const g=api.game(ids,pvp);
  for(const p of g.players){p.weapons=[];p.specT=999;p.simImmortal=!pvp;}
  g.bossIdx=100;
  return g;
}
function target(x,z=0,type='holub'){
  const e=api.spawnEnemy(type,x,z);
  e.hp=e.maxHp=1e5;e.speed=0;
  return e;
}
const rod=(evo=false)=>({id:'udice',lv:evo?6:1,cd:0,t:0,evo});
function fire(g,evo=false){api.updateWeapon(g.players[0],rod(evo),0);}
function step(n=1,fps=60){for(let j=0;j<n;j++)api.simUpdate(1/fps);}

// A ranged enemy stands still in this band. An exact overlap used to miss at 30 FPS.
for(const fps of [20,25,30,40,60,120])for(let i=80;i<110;i++){
  const g=scene(),e=api.spawnEnemy('zak',i/10,0);
  fire(g);step(Math.ceil(1.25*fps),fps);
  near(e.hp,e.maxHp-21);near(e.slow2,.45);
}
{
  const g=scene(),e=target(0);
  fire(g);step();near(e.hp,e.maxHp-21);near(e.x,0);assert.equal(g.proj.length,0);
}
{
  const g=scene(),old=target(9);
  fire(g);step();assert.equal(api.snap().Q[0][6],'p0');
  old.dead=true;const e=target(8);
  step(40);near(e.x,3.2);near(e.hp,e.maxHp-21);assert.equal(g.proj.length,0);
}
{
  const g=scene(['rybar','kotlar']),e=target(11);
  g.players[1].x=5;fire(g);step(45);near(e.x,8.2);
}
{
  const g=scene(),e=target(9);
  api.colliders.push({x:5,z:0,hw:.5,hd:4,top:4});
  fire(g);step(45);assert(e.x>5.5&&e.x<9);
  api.colliders.length=0;
}
{
  const g=scene(),p=g.players[0],boss=target(8,0,'obriHolub');
  p.specT=0;step();near(p.specT,1);assert(!g.ev.some(v=>v.k==='ring'));
  fire(g);step(40);near(boss.x,8);near(boss.slow2,.2);near(boss.stun,0);
}
{
  const g=scene(),p=g.players[0],e=target(0);
  p.face=Math.PI/2;p.specT=0;step();
  const ring=g.ev.find(v=>v.k==='ring');
  near(ring.x,6);near(ring.z,0);near(p.specT,10);assert(e.x>3.2&&e.stun>0);
}
{
  const g=scene(),e=target(9,0,'popelar');
  e.vx=-1;e.vz=0;e.speed=1;fire(g);step(26);
  const x=e.x;step();near((x-e.x)*60,.55);
}
{
  const g=scene(),e=target(9);
  api.slowHit(e,.5,.5);fire(g);step(21);near(e.slow2,.5);
  step(15);near(e.slow2,.45);
  step(140);near(e.slow2,0);near(e.slowT,0);
}
{
  const g=scene(['rybar','kotlar'],true),[p,q]=g.players;
  q.x=7;p.weapons=[rod()];p.specT=0;step(35);
  assert(q.hp<q.maxHp);near(q.x,7);near(g.prox.p1.slowT,0);near(q.foamSlow,0);
}
{
  const g=scene(),group=Array.from({length:6},(_,i)=>target(8+Math.cos(i*Math.PI/3),Math.sin(i*Math.PI/3)));
  fire(g,true);assert.equal(new Set(g.proj.map(q=>q.target)).size,4);
  step(25);assert.equal(group.filter(e=>e.hp<e.maxHp).length,4);
  assert(group.every(e=>e.stun>0&&e.x>6));
  const nets=()=>api.snap().Z.filter(row=>api.ZKINDS[row[1]]==='net');
  assert.equal(nets().length,1);step(80);assert.equal(nets().length,0);
  assert(group.every(e=>e.stun<=0));
}
for(const [hero,dmg] of [['misa',23],['uklizecka',4]]){
  const g=scene(['rybar',hero]),[p,q]=g.players;
  p.weapons=[{...rod(),cd:5}];q.landed=true;q.pushT=.001;
  target(1.8);step();assert.deepEqual(q.stat.dmg,{passive:dmg});
}
console.log('OK: 180 zásahů, přitažení, překážky, návnada, síť, zpomalení, PvP a statistiky.');
