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
 `function game(map,count=1,pvp=false){
   newGame(Array.from({length:count},(_,i)=>({id:'p'+i,name:'Bot',hero:'kotlar',meta:{},skin:'normal'})),map,1,pvp);
   G.spawnAcc=-1e9;G.truckT=G.hordeT=G.objT=G.evtT=1e9;G.objs=[];
   for(const p of G.players){
     p.x=p.z=p.y=0;p.inv=0;p.crit=0;p.quoteT=1e9;
     p.weapons=[];p.specT=999;p.simImmortal=true;p.dodge=0;
   }
   MODE=count===1?'solo':'host';state='play';SIM_RUNNING=true;return G;
 }
 return {game,ETYPES,EKEYS,QTYPES,MAPS,spawnEnemy,killEnemy,simUpdate,snap,bossAbility,updateHazards,dangerAt,colliders};`
].join('\n'))();
const {game,spawnEnemy,killEnemy,simUpdate,snap,bossAbility,updateHazards,dangerAt}=api;
const step=n=>{for(let i=0;i<n;i++)simUpdate(1/60)};
const maps={
 sidliste:['kolobezkar','hlavniExekutor','panDomaci'],chaty:['vosa','hlavniExekutor','predseda'],
 nadrazi:['kolobezkar','posunovac','vypravci'],vanoce:['stankar','certBoss','obriKapr'],
 trznice:['stankar','hlavniExekutor','inspektor'],skola:['kolobezkar','skolnik','telocvikar'],
 koupaliste:['vosa','bomba','plavcik']
};
assert.equal(api.MAPS.length,7);
assert.equal(Object.values(api.ETYPES).filter(t=>t.boss).length,15);
assert.equal(Object.values(api.ETYPES).filter(t=>!t.reaper&&!t.static).length,35);
for(const [id,[type,boss,last]] of Object.entries(maps)){
 const g=game(id),m=g.map,p=g.players[0];
 assert.deepEqual(m.bosses.map(q=>q.t),[120,300,480]);assert.equal(m.bosses[1].type,boss);assert.equal(m.bosses[2].type,last);
 for(const [until,w] of m.pool){
   assert.equal(Object.values(w).reduce((a,b)=>a+b),100);
   assert(Object.entries(w).every(([k,n])=>n>0&&api.ETYPES[k]));
   assert.equal(!!w[type],until>40);
 }
 for(const b of m.bosses){
   g.time=b.t-.01;step(1);
   const e=g.boss;assert.equal(e.type,b.type);assert.equal(snap().B[0],e.def.boss);
   killEnemy(e,p);assert.equal(g.win,b.type===last);assert.equal(p.kc[b.type],1);
 }
 assert.equal(g.bossKills,3);assert.equal(g.pickups.filter(q=>q.kind==='chest').length,3);
 const arena=game(id,2,true).map;
 assert(arena.pool.every(([,w])=>!w[type]));
 assert.equal(arena.bosses[1].type,({nadrazi:'predseda',skola:'predseda',koupaliste:'inspektor'})[id]||boss);
}
console.log('PASS 7 maps, weighted spawns, PvP, 21 boss encounters, loot and victory');
// Two players share one snapshot. The warning stays put when the target moves.
for(const [id,type,ab,count] of [['nadrazi','posunovac','tracks',3],['skola','skolnik','chalk',2],['koupaliste','bomba','splash',1]]){
 const g=game(id,2),[p,q]=g.players,e=spawnEnemy(type,0,-12);
 e.abT=0;step(1);
 const H=JSON.parse(JSON.stringify(snap())).H;
 assert.equal(H.length,count);assert(H.every(row=>row[9]===ab&&row[8]===1));
 assert.equal(api.EKEYS[snap().E[0][1]],type);
 const h=g.hazards.find(h=>dangerAt(h,0,0,p.rad));assert(h);
 q.x=3;q.z=3;
 if(ab==='splash'){q.z=-5.5;q.x=0;assert(!dangerAt(h,0,5,q.rad));}
 assert(!g.hazards.some(h=>dangerAt(h,q.x,q.z,q.rad)));
 updateHazards(h.dur-.05);assert(!p.dmgTaken);assert(snap().H[0][8]<.1);
 updateHazards(.06);assert(p.dmgTaken>0);assert(!q.dmgTaken);assert.equal(snap().H.length,0);
 e.hp=e.maxHp*.45;e.abI=0;e.abT=0;step(1);assert(e.p2);
 if(ab==='tracks')assert(g.hazards[0].r>h.r&&g.hazards[0].t<h.dur);
 if(ab==='splash')assert(g.hazards[0].r>h.r);
 if(ab==='chalk'){
   assert.equal(g.hazards.length,4);assert.equal(snap().H.length,2);
   updateHazards(1);assert.equal(snap().H.length,4);
   updateHazards(.45);assert.equal(snap().H.length,2);
   assert(dangerAt(g.hazards[0],3,3,q.rad));assert(!dangerAt(g.hazards[0],3,0,q.rad));
   updateHazards(1);assert(q.dmgTaken>0);
 }
 bossAbility(e,ab,p,0,1);killEnemy(e,p);
 assert.equal(snap().H.length,0);const taken=p.dmgTaken;p.inv=0;updateHazards(3);assert.equal(p.dmgTaken,taken);
}
console.log('PASS telegraphs, co-op hits and dodges, rage phases, cancelled strikes');
{
 const g=game('skola',2),[p,q]=g.players,e=spawnEnemy('skolnik',0,-12);
 api.colliders.push({x:0,z:0,hw:3,hd:3,top:3});p.y=3;
 bossAbility(e,'chalk',p,0,1);assert.equal(snap().H[0][3],3);updateHazards(1.5);
 assert(p.dmgTaken>0&&!q.dmgTaken);api.colliders.length=0;
}
{
 const g=game('sidliste'),p=g.players[0],e=spawnEnemy('kolobezkar',0,-6,true);
 e.atkT=0;step(1);assert.equal(e.z,-6);assert(snap().E[0][5]&2);assert(snap().E[0][5]&4);
 p.x=5;step(60);assert.equal(e.x,0);assert(e.z>0);assert(!p.dmgTaken);
 e.stun=1;step(1);assert.equal(e.ride,0);
}
{
 game('chaty');const e=spawnEnemy('vosa',0,-9);
 step(1);assert(Math.abs(e.x)>.03&&e.z>-9);
 e.x=0;e.z=-2;step(1);assert.equal(e.x,0);
}
{
 const g=game('trznice'),e=spawnEnemy('stankar',0,-10);e.atkT=0;step(1);
 assert.equal(g.eproj.length,3);assert(snap().Q.every(q=>api.QTYPES[q[1]]==='sausage'));
 assert(g.eproj[0].vx<0&&g.eproj[1].vx===0&&g.eproj[2].vx>0);
 step(78);assert(g.players[0].dmgTaken>0);
}
console.log('PASS rooftops, scooter steering and stun, wasp flanking, vendor projectiles');
