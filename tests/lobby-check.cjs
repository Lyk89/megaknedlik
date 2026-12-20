const fs=require('fs'), assert=require('node:assert/strict'),{EventEmitter}=require('events');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const src=html.slice(html.indexOf("const PEER_PREFIX="),html.indexOf("/* ================= VYKRESLOVÁNÍ"));
const ui=html.slice(html.indexOf("function partyCanStart()"),html.indexOf("\nlet choiceRR="));
const peers=new Map(), channels=new Set();let serial=0;
const tick=()=>new Promise(r=>setTimeout(r,12));
class Conn extends EventEmitter { constructor(){super();this.open=false;} send(d){if(this.open&&this.other.open)setImmediate(()=>{if(this.other.open)this.other.emit('data',structuredClone(d));});}close(){if(!this.open)return;this.open=false;this.other.open=false;setImmediate(()=>{this.emit('close');this.other.emit('close');});}}
class Peer extends EventEmitter{
 constructor(id){super();this.id=id||'anon'+(++serial);this.cs=[];setImmediate(()=>{if(peers.has(this.id))this.emit('error',{type:'unavailable-id'});else{peers.set(this.id,this);this.emit('open',this.id);}});}
 connect(id){const c=new Conn(),d=new Conn();c.other=d;d.other=c;this.cs.push(c);setImmediate(()=>{const other=peers.get(id);if(!other){this.emit('error',{type:'peer-unavailable'});return;}other.cs.push(d);other.emit('connection',d);c.open=d.open=true;c.emit('open');d.emit('open');});return c;}
 destroy(){peers.delete(this.id);this.cs.forEach(c=>c.close());}
}
function sync(){for(const c of channels)setImmediate(()=>{if(channels.has(c))c.handler('presence','sync',{});});}
class Channel{
 constructor(key){this.key=key;this.handlers=[];this.data=null;}
 on(type,filter,fn){this.handlers.push({type,event:filter.event,fn});return this;}
 handler(type,event,payload){for(const x of this.handlers)if(x.type===type&&x.event===event)x.fn(payload);}
 subscribe(fn){channels.add(this);setImmediate(()=>fn('SUBSCRIBED'));return this;}
 track(data){this.data=structuredClone(data);sync();return Promise.resolve('ok');}
 presenceState(){return Object.fromEntries([...channels].filter(c=>c.data).map(c=>[c.key,[c.data]]))}
 async send({event,payload}){for(const c of channels)if(c!==this)setImmediate(()=>c.handler('broadcast',event,{payload:structuredClone(payload)}));return 'ok';}
}
const supabase={createClient:()=>({channel:(_n,o)=>new Channel(o.config.presence.key),removeChannel:c=>{channels.delete(c);sync();}})};
function page(name,hero='kotlar'){
 const els=new Map(), logs=[];
 const $=id=>{if(!els.has(id)){const c=new Set();els.set(id,{id,innerHTML:'',textContent:'',disabled:false,children:[],scrollHeight:0,scrollTop:0,clientHeight:100,classList:{toggle:(n,v)=>v?c.add(n):c.delete(n),add:n=>c.add(n),remove:n=>c.delete(n),contains:n=>c.has(n)}});}return els.get(id);};
 const prefix=`
 let MODE='solo',state='menu',myId='p0',G=null,LP=null,selHero=HERO,selMap='sidliste',selTier=1,uiChoice=false;
 const SCORE_API={url:'https://mock',key:'mock'},HERO_BY_ID={kotlar:{id:'kotlar',name:'Král laviček'},adam:{id:'adam',name:'Adam'}},HEROES=Object.values(HERO_BY_ID),SKINS={normal:1},PORT={kotlar:'p',adam:'a'},MAPS=[{id:'sidliste',name:'Sídliště',icon:'🏢',desc:'test'},{id:'chaty',name:'Chaty',icon:'🏕️',desc:'test'}],MAP_BY_ID=Object.fromEntries(MAPS.map(m=>[m.id,m])),TIERS=[{name:'1'},{name:'2'},{name:'3'}],WORLD=145;
 const HUB_LIMIT=24,r2=v=>Math.round(v*100)/100;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),cleanName=x=>String(x||'Hráč').slice(0,16),esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const myName=()=>NAME,myMeta=()=>({}),mySkin=()=> 'normal',mapUnlocked=()=>true,tierUnlocked=()=>true,heroClassHtml=()=>'<span>Tank</span>';
 const initHub=()=>{},hubPanel=()=>{},buildWorld=()=>{},clearView=()=>{},hideAll=()=>{},setMusic=()=>{},enterPlay=()=>{},toast=m=>logs.push(m),emit=()=>{},PL=id=>G?.players.find(p=>p.id===id),newPlayer=(id,name,hero)=>({id,name,hero}),newGame=(l,map,tier,pvp)=>{G={players:l,map:MAP_BY_ID[map],tier,pvp};},toMenu=()=>{state='menu';MODE='solo';};
 const window={supabase};
 `;
 const api=new Function('NAME','HERO','$','logs','Peer','supabase',prefix+src+ui+`
 return {hub,sendHubPose,receiveHubPose,enterPublicLobby,hostGame,joinGame,setReady,changePartySettings,startHostGame,partyCanStart,returnPublicLobby,leaveNet,sendSocialChat,invitePlayer,renderLobby,
 get SOC(){return SOC},get mode(){return MODE},get state(){return state},get room(){return roomCode},get lobby(){return lobby},get pvp(){return selPvp},get G(){return G},get myId(){return myId},
 changeMap:()=>changePartySettings(()=>{selMap='chaty';selTier=2;}),pvpMode:()=>changePartySettings(()=>{selPvp=true;}),el:$,logs};
 `)(name,hero,$,logs,Peer,supabase);
 return api;
}
(async()=>{
 const A=page('Alice'),B=page('Bob','adam'),C=page('Cyril');
 A.enterPublicLobby();B.enterPublicLobby();C.enterPublicLobby();await tick();await tick();
 assert.equal(A.SOC.players.length,3);assert.equal(B.SOC.players.length,3);
 A.hub.x=6.5;A.hub.z=-7;A.hub.y=1.2;A.hub.face=1.57;A.hub.moving=true;A.sendHubPose(.25);await tick();
 assert.equal(B.SOC.poses.get(A.SOC.id).x,6.5);assert.equal(C.SOC.poses.get(A.SOC.id).z,-7);
 B.receiveHubPose({id:A.SOC.id,x:999,z:0,y:0,face:0});assert.equal(B.SOC.poses.get(A.SOC.id).x,6.5);
 B.receiveHubPose({id:'unknown',x:0,z:0,y:0,face:0});assert(!B.SOC.poses.has('unknown'));
 A.hub.x=7;A.sendHubPose(.25);await tick();assert.equal(B.SOC.poses.get(A.SOC.id).x,7);
 assert(A.el('onlinePlayers').innerHTML.includes('Bob'));await A.sendSocialChat('<img src=x onerror=alert(1)>');await tick();
 assert.equal(B.SOC.messages.length,1);assert(B.el('chatLog').innerHTML.includes('&lt;img'));
 A.hostGame(true);await tick();await tick();assert(A.room);assert(B.el('publicGroups').innerHTML.includes(A.room));
 A.invitePlayer(B.SOC.id);await tick();assert.equal(B.SOC.invite.room,A.room);
 B.joinGame(A.room,true);await tick();await tick();assert.equal(A.lobby.length,2);assert.equal(B.lobby.length,2);
 A.setReady();B.setReady();await tick();await tick();assert(A.partyCanStart());
 A.changeMap();await tick();assert.equal(A.partyCanStart(),false);assert(B.lobby.every(p=>!p.ready));
 A.pvpMode();await tick();A.setReady();B.setReady();await tick();await tick();assert(A.partyCanStart());
 A.startHostGame();await tick();await tick();assert.equal(A.state,'play');assert.equal(B.state,'play');assert.equal(A.G.pvp,true);
 assert.equal(C.state,'lobby');assert(!C.el('publicGroups').innerHTML.includes(A.room));assert(C.SOC.players.some(p=>p.playing&&p.name==='Alice'));assert(!C.SOC.poses.has(A.SOC.id));
 C.hostGame(true);await tick();assert.equal(C.state,'lobby');
 A.returnPublicLobby();await tick();await tick();assert.equal(B.state,'lobby');assert.equal(B.mode,'solo');assert.equal(B.SOC.players.length,3);
 assert.equal(C.mode,'host');A.leaveNet();B.leaveNet();C.leaveNet();
 // Private peer group poses work even without the public realtime service.
 const D=page('Dana'),E=page('Eva','adam');D.hostGame(false);await tick();E.joinGame(D.room,false);await tick();await tick();
 assert.equal(D.lobby.length,2);E.hub.x=9;E.hub.z=3;E.sendHubPose(.25);await tick();await tick();
 assert.equal(D.lobby.find(p=>p.name==='Eva').pose.x,9);
 D.hub.x=-8;D.sendHubPose(.25);await tick();assert.equal(E.lobby.find(p=>p.name==='Dana').pose.x,-8);
 E.leaveNet();D.leaveNet();
 console.log('PASS: 3 clients in one lobby; presence, escaped chat, invite, joining, ready, map reset, PvP start, independent second party, host disconnect and return to shared lobby.');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});
