const fs=require('fs'),assert=require('node:assert/strict');
const h=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const between=(a,b)=>{const x=h.indexOf(a),y=h.indexOf(b,x+1);assert(x>=0&&y>x,[a,b].join(' / '));return h.slice(x,y)};
const parts=[
 between('const rand=','/* ================= ZVUK'),
 between('const SKINS=','const _sc='),
 between('const HEROES=','/* ---------- NEPŘÁTELÉ'),
 between('const ETYPES=','const SAVE_KEY='),
 'const SAVE={};const WORLD=145;let colliders=[],BREAKS=[],selMap="sidliste",selTier=1,selHero="kotlar";const SET={cam:1};const terrainH=()=>0,inPool=()=>false;function buildWorld(){}function sfx(){};const window={};',
 between('function groundAt(','const W=m=>'),
 between('function collide(o,r,ay)','/* ---------- sdílené geometrie efektů'),
 between('const r2=','/* ================= ONLINE ŽEBŘÍČEK'),
 between('/* ================= SIMULACE','/* ================= SÍŤ (PeerJS)'),
 `function roofGame(c,type,playerZ=0){
  colliders=[c];newGame([{id:'p0',name:'test',hero:'kotlar',meta:{},skin:'normal'}],'sidliste',1,false);
  const p=G.players[0];p.x=c.x;p.z=playerZ;p.y=c.top;p.ay=c.top;p.onGround=true;p.weapons=[];p.specT=1e9;p.quoteT=1e9;p.armor=0;p.hp=1000;p.maxHp=1000;
  G.spawnAcc=-1e9;G.hordeT=G.objT=G.evtT=1e9;G.objs=[];
  const e=spawnEnemy(type,c.x,c.z+c.hd+3);e.speed=5;e.atkT=0;
  let elevated=false;for(let i=0;i<300;i++){simUpdate(1/30);if(e.y>=c.top-.1)elevated=true;if(p.hp<1000&&elevated)break;}
  return {e,p,elevated,damage:1000-p.hp,snap:snap()};
 }
 function walkTest(){colliders=[];newGame([{id:'p0',name:'test',hero:'kotlar',meta:{},skin:'normal'}],'sidliste',1,false);const p=G.players[0];p.x=p.z=0;state='play';return p;}
 return {roofGame,walkTest,enemyCanHit,enemyPlatformMove,platformFor,collide,keys,touch,moveLocal,resetInput,setCols:c=>colliders=c};`
];
const api=new Function(parts.join('\n'))();
for(const [name,c] of [['auto',{x:0,z:0,hw:1.9,hd:.9,top:1.62}],['garáž',{x:0,z:0,hw:14,hd:3,top:2.8}],['věž',{x:0,z:0,hw:1.5,hd:1.5,top:6.1}]])for(const type of ['holub','revizor','obriHolub','puberta']){
 const a=api.roofGame(c,type);assert(a.elevated,[name,type,'never climbed',a.e.x,a.e.z,a.e.y]);assert(a.damage>0,[name,type,'no damage']);
 assert(a.snap.E.some(q=>q[0]===a.e.id&&q[6]>0));console.log('PASS',name,type,'climbed and hit',a.damage);
}
let p=api.walkTest();
api.touch.on=true;api.touch.x=.08;api.touch.y=.07;
for(let i=0;i<60;i++)api.moveLocal(1/30);
assert.equal(p.x,0);assert.equal(p.z,0);assert.equal(p.moving,false);
api.touch.x=.65;api.moveLocal(1/30);assert(p.moving);
api.keys.w=true;p.slideT=.3;api.resetInput();const x=p.x,z=p.z;for(let i=0;i<60;i++)api.moveLocal(1/30);
assert.equal(p.x,x);assert.equal(p.z,z);assert.equal(p.slideT<=0,true);assert.equal(p.moving,false);
console.log('PASS dead zone, input/slide reset, release');
api.setCols([{x:0,z:0,hw:3,hd:3}]);const solid={x:0,z:0,r:.5,def:{},stun:0,fear:0};api.enemyPlatformMove(solid,{_platform:null},.05);assert(Math.abs(solid.x)>=3.4||Math.abs(solid.z)>=3.4);assert(!solid.y);
api.setCols([]);assert(!api.enemyCanHit({x:0,z:0,y:0,def:{reach:1}},{x:0,z:0,y:1.5}));assert(api.enemyCanHit({x:0,z:0,y:2.8,def:{reach:1}},{x:0,z:0,y:2.8}));
console.log('PASS ordinary solid walls and jump avoidance preserved');
