const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const take=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i+1);assert(i>=0&&j>i,[a,b]);return h.slice(i,j);};
const els=new Map();
const $=id=>{if(!els.has(id)){const c=new Set();els.set(id,{textContent:'',innerHTML:'',disabled:false,children:[],
 classList:{contains:x=>c.has(x),toggle:(x,v)=>v?c.add(x):c.delete(x),add:x=>c.add(x),remove:x=>c.delete(x)}});}return els.get(id);};
const a=new Function('$',`
const clamp=(v,l,r)=>Math.max(l,Math.min(r,v)),r2=v=>Math.round(v*100)/100;
let state='lobby',MODE='solo',myId='p0',selPvp=false,lobbyPvp=false,selMap='sidliste',selTier=1,lobbyMap='sidliste',lobbyTier=1,partyOnline=false,roomCode='',lobby=[];
const SOC={active:true,connected:false,players:[],poses:new Map()},keys={},touch={on:false,x:0,y:0};let yaw=0;const SET={cam:1},IS_TOUCH=false,colliders=[];
const MAPS=[{id:'sidliste',name:'Sídliště',icon:'🏢',desc:'ok'},{id:'chaty',name:'Chaty',icon:'🏕️',desc:'ok'},{id:'vanoce',name:'Vánoční trhy',icon:'🎄',event:true,desc:'ok'},{id:'skola',name:'Škola',icon:'🏫',unlock:'chaty',desc:'ok'}];
const MAP_BY_ID=Object.fromEntries(MAPS.map(m=>[m.id,m])),TIERS=[{name:'I'},{name:'II'},{name:'III'}],unlocked=new Set(['sidliste','chaty']);
const mapUnlocked=id=>unlocked.has(id),tierUnlocked=(id,t)=>t===1||id==='chaty'&&t===2;
const esc=String,hasParty=()=>!!roomCode,partyCanStart=()=>false,renderSocial=()=>{},hubPanel=()=>{},toast=()=>{},resetInput=()=>{for(const k in keys)keys[k]=false;},controlsBlocked=()=>hub.open;
const HEROES=[{id:'kotlar',name:'Král laviček'}],HERO_BY_ID={kotlar:HEROES[0]},PORT={},heroClassHtml=()=>'',selHero='kotlar',myName=()=> 'Test',mySkin=()=> 'normal';
function changePartySettings(fn){fn();renderLobby();}
`+take('const HUB_LIMIT=','function buildHub()')+take('const hub={','function hubPose(')+take('function collide(o,r,ay)','const insideAny=')+
`const WORLD=145;`+take('function openHub(mode)','function closeHubPanel()')+take('function hubInteract()','function updateHubAvatars(')+take('function renderLobby(){','let choiceRR=')+`
return {hub,HUB_MAP,HUB_STATIONS,keys,colliders,hubMovement,hubJump,hubInteract,hubActors,openHub,renderLobby,unlocked,SOC,el:$,
 setMap:id=>{selMap=id;renderLobby()},get map(){return selMap},setTier:t=>{selTier=t;renderLobby()},get tier(){return selTier},
 join:()=>{roomCode='ABCDE';MODE='host';},get pvp(){return selPvp}};
`)($);
assert.equal(a.HUB_MAP.id,'hub');assert.deepEqual(a.HUB_STATIONS.map(s=>s.id),['solo','coop','pvp','social']);
a.openHub('solo');assert(!a.el('soloStartBtn').classList.contains('hidden'));assert(!a.el('soloStartBtn').disabled);
assert(a.el('lobbyMaps').innerHTML.includes('data-map="chaty"'));
assert(a.el('lobbyMaps').innerHTML.match(/data-map="vanoce"[^>]+disabled/));assert(a.el('lobbyMaps').innerHTML.includes('Vánoční event'));
a.setMap('chaty');a.setTier(2);assert.equal(a.map,'chaty');assert.equal(a.tier,2);assert(!a.el('soloStartBtn').disabled);
a.setMap('skola');assert.equal(a.map,'sidliste');assert.equal(a.tier,1);
a.openHub('pvp');assert(a.pvp);assert(a.el('soloStartBtn').classList.contains('hidden'));
a.openHub('coop');assert(!a.pvp);
a.hub.open=false;a.keys.w=true;a.hubMovement(.05);assert(a.hub.z<12);a.hub.open=true;const z=a.hub.z;a.hubMovement(.05);assert.equal(a.hub.z,z);
a.hub.open=false;a.keys.w=false;a.hubJump();a.hubMovement(.05);assert(a.hub.y>0);
for(let i=0;i<30;i++)a.hubMovement(.05);assert.equal(a.hub.y,0);
a.hub.x=24;a.keys.d=true;a.hubMovement(.05);assert.equal(a.hub.x,24);a.keys.d=false;
a.hub.x=-15;a.hub.z=-12;a.hubMovement(.05);assert.equal(a.hub.near.id,'solo');a.hubInteract();assert.equal(a.hub.mode,'solo');assert(a.hub.open);
a.SOC.connected=true;a.SOC.id='me';a.SOC.players=[{id:'me',playing:false},{id:'bob',hero:'kotlar',playing:false,pose:{x:1,y:0,z:2,face:0}},{id:'playing',playing:true}];
assert.deepEqual(a.hubActors().map(p=>p.id),['me','bob']);a.SOC.poses.set('bob',{x:3,y:0,z:4,face:0});assert.equal(a.hubActors()[1].pose.x,3);
a.join();a.openHub('solo');assert.equal(a.hub.mode,'coop');assert(a.el('soloStartBtn').classList.contains('hidden'));
console.log('PASS separate hub, modes, offline solo selection, locked maps and tiers, movement, menu freeze, jump, boundary, station interaction and avatar filtering.');
