const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const sound=h.slice(h.indexOf('const NOTE='),h.indexOf('function beep('));
let sources=0,stops=0,timer=0;
const param=()=>({value:0,setValueAtTime(v,t){assert(Number.isFinite(v)&&Number.isFinite(t));this.value=v;},
 exponentialRampToValueAtTime(v,t){assert(Number.isFinite(v)&&v>0&&Number.isFinite(t));this.value=v;}});
const node=()=>({gain:param(),frequency:param(),detune:param(),Q:param(),connect(){},disconnect(){},
 start(t){assert(Number.isFinite(t)&&t>=ac.currentTime-1e-8);this.t=t;sources++;},
 stop(t){assert(Number.isFinite(t)&&t>this.t);stops++;}});
const ac={currentTime:0,state:'running',sampleRate:44100,createGain:node,createOscillator:node,
 createBufferSource:node,createWaveShaper:node,createBiquadFilter:node,
 createBuffer:(c,n)=>({getChannelData:()=>new Float32Array(n)})};
const SET={music:.5};
const api=new Function('AC','musBus','setInterval','muted','SET',
 sound+';return {MUSIC,CAROLS,musicMode,setMusic,musicTick,mus,mute:v=>{muted=v}};')(ac,node(),(fn,n)=>{assert.equal(n,65);timer++;},false,SET);
assert.equal(timer,1);
assert.deepEqual(api.CAROLS.map(s=>s.name),['Půjdem spolu do Betléma','Nesem vám noviny','Pásli ovce valaši','Narodil se Kristus Pán','Štědrej večer nastal']);
let playlistSeconds=0;
for(const s of api.CAROLS){
 assert.equal(s.grid.length%(s.beats*4),0);
 for(let i=0;i<s.grid.length;i++){
  const g=s.grid[i];assert.equal(g.b,i%(s.beats*4));assert(Number.isInteger(g.root));
  if(g.note!==undefined){
   assert(Number.isInteger(g.note)&&g.note>=54&&g.note<=81);
   assert(Number.isInteger(g.length)&&g.length>0&&g.b+g.length<=s.beats*4);
   for(let j=1;j<g.length;j++)assert.equal(s.grid[i+j].note,undefined);
  }
 }
 playlistSeconds+=s.grid.length*60/s.bpm/4;
}
assert(playlistSeconds>80&&playlistSeconds<120);
for(const boss of [false,true])for(const pvp of [false,true]){
 assert.equal(api.musicMode('vanoce',boss,pvp),'vanoce');
 assert.equal(api.musicMode('sidliste',boss,pvp),boss?'boss':pvp?'pvp':'sidliste');
}
const step=()=>{ac.currentTime+=.065;api.musicTick();};
for(const mode of Object.keys(api.MUSIC).filter(m=>m!=='vanoce')){
 api.setMusic(mode,true);const n=sources;
 for(let i=0;i<130;i++)step();assert(sources>n+50,mode);
}
api.setMusic('vanoce',true);
const seen=new Set(),order=[];let old=-1,changed=0;
for(let i=0;i<Math.ceil((playlistSeconds*2+2)/.065);i++){
 const {song,step:pos,next}=api.mus;
 // Replicate per-frame mode updates during a boss and PvP fight.
 api.setMusic(api.musicMode('vanoce',i%400>200,i%777>500),true,i%400>200||i%777>500);
 assert.deepEqual([api.mus.song,api.mus.step,api.mus.next],[song,pos,next]);
 if(api.mus.intense)changed++;
 step();seen.add(api.mus.song);if(old!==api.mus.song){order.push(api.mus.song);old=api.mus.song;}
}
assert.deepEqual([...seen],[0,1,2,3,4]);assert.deepEqual(order,[0,1,2,3,4,0,1,2,3,4,0]);assert(changed>0);
for(const reason of ['mute','volume','context','menu']){
 const n=sources,pos=api.mus.step;
 if(reason==='mute')api.mute(true);if(reason==='volume')SET.music=0;if(reason==='context')ac.state='suspended';if(reason==='menu')api.setMusic('sidliste',false);
 for(let i=0;i<50;i++)step();assert.equal(sources,n,reason);
 if(reason!=='menu')assert.equal(api.mus.step,pos,reason);
 api.mute(false);SET.music=.5;ac.state='running';
}
api.setMusic('vanoce',true);assert.equal(api.mus.step,0);assert.equal(api.mus.song,0);
const before=sources;for(let i=0;i<50;i++)step();assert(sources>before);
assert.equal(sources,stops);
assert(h.includes("setMusic(musicMode(curMap?curMap.id:'sidliste',!!S.B,!!S.pv),true,!!(S.B||S.pv))"));
console.log('PASS 5 full carols, '+playlistSeconds.toFixed(1)+' seconds/loop, 2 complete loops including boss/PvP, 8 original music modes, mute/volume/suspend/menu/restart; '+sources+' finite scheduled sources with matching stops.');
