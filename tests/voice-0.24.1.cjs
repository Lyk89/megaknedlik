// Run with node tests/voice-0.24.1.cjs. No network or audio hardware required.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
function section(a,b){
  const start=html.indexOf(a),end=html.indexOf(b,start);
  assert(start>=0&&end>start);
  return html.slice(start,end);
}
const code=section('let AC=null','/* Originální instrumentální rock')+section('function sayView(pid,t)','/* částice');
const flush=()=>new Promise(resolve=>setImmediate(resolve));
let now=0,loads=0,tts=0,fail=true;
const played=[],listeners={},document={hidden:false,addEventListener:(key,cb)=>listeners[key]=cb};
const avatar=()=>({hero:'kotlar',bub:{style:{}}}),VP=new Map([['me',avatar()],['remote',avatar()]]);
class AudioContext{
  state='running';
  createGain(){return {gain:{},connect(){}}}
  decodeAudioData(bytes){assert(bytes.length>10000);return {duration:20.328}}
  createBufferSource(){
    return {connect(bus){this.bus=bus},disconnect(){this.off=true},stop(){this.stopped=true},
      start(when,offset,len){played.push(Object.assign(this,{offset,len}))}};
  }
}
const speechSynthesis={cancel(){},speak(){tts++}};
const env={window:{AudioContext,speechSynthesis},speechSynthesis,SpeechSynthesisUtterance:class{},
  VP,myId:'me',state:'play',document,performance:{now:()=>now},toast(){},
  fetch:async file=>{
    ++loads;
    if(fail)return {ok:false,status:404};
    return {ok:true,arrayBuffer:()=>fs.readFileSync(path.join(root,file))};
  }};
const {dub,lines,say,settings,mute,music}=vm.runInNewContext(code+
  '\n;({dub:heroDub,lines:HERO_LINES.kotlar,say:sayView,settings:SET,mute(v){muted=v;applyVolumes()},music:()=>musBus.gain.value})',env);
const last=()=>played.at(-1),isClip=id=>assert.equal(last().offset,lines[id][0]);
(async()=>{
  assert.equal(settings.dub,.8);
  await dub.play('kotlar','lobby');
  await dub.play('kotlar','start');
  assert.equal(loads,1);assert.equal(played.length,0); // Missing file backs off.
  fail=false;now=31000;
  const delayed=dub.play('kotlar','lobby');dub.reset();await delayed;
  assert.equal(played.length,0); // Leaving while loading cancels playback.
  let end=0;
  for(const [id,[from,to]] of Object.entries(lines)){
    const old=last();await dub.play('kotlar',id,true);
    if(old)assert(old.stopped);
    assert(from>=end&&to>from&&to<=last().buffer.duration);
    isClip(id);assert.equal(last().len,to-from);end=to;
  }
  assert.equal(played.length,9);assert.equal(loads,2);
  assert.equal(music(),.5*.17);last().onended();assert.equal(music(),.5*.35);
  settings.voice=true;
  say('remote',lines.special[2]);await flush();assert.equal(played.length,9);
  assert.equal(VP.get('remote').bub.textContent,lines.special[2]);
  VP.get('me').hero='adam';say('me','Ahoj');assert.equal(tts,1);
  VP.get('me').hero='kotlar';say('me',lines.special[2]);await flush();isClip('special');assert.equal(tts,1);
  last().onended();now+=10000;say('me',lines.special[2]);await flush();assert.equal(played.length,10);
  dub.reset();
  const me=[];me[1]='kotlar';me[6]=100;me[20]=0;
  async function frame(s={}){dub.update(me,s);await flush()}
  await frame();isClip('start');assert.equal(VP.get('me').bub.textContent,lines.start[2]);
  me[6]--;await frame();isClip('start');
  last().onended();now+=6000;me[6]--;await frame();isClip('hurt');
  last().onended();now+=6000;me[6]--;await frame();assert.equal(played.length,12);
  me[20]++;await frame();isClip('find');const find=last();
  await frame({B:['Boss',1]});isClip('boss');assert(find.stopped);
  const boss=last();await frame({B:['Boss',.5]});assert.equal(last(),boss);
  await frame({wn:1});isClip('win');assert(boss.stopped);
  const victory=last();dub.end('kotlar',true);await flush();assert.equal(last(),victory);
  dub.reset();assert(victory.stopped);
  await frame();me[11]=8;me[6]=0;await frame();assert(last().stopped);
  dub.reset();dub.end('kotlar',false);await flush();assert(last().stopped);
  await dub.play('kotlar','quip1',true);mute(true);assert(last().stopped);assert.equal(music(),0);
  const count=played.length;await dub.play('kotlar','quip2',true);
  mute(false);settings.dub=0;dub.sync();await dub.play('kotlar','quip2',true);
  assert.equal(played.length,count);
  settings.dub=.5;await dub.play('kotlar','lobby',true);assert.equal(last().bus.gain.value,.5*1.65);
  document.hidden=true;listeners.visibilitychange();assert(last().stopped);
  await dub.play('kotlar','start',true);assert.equal(played.length,count+1);
  assert.equal(loads,2);
  console.log('OK: 9 clips, cancellation, retry/cache, local hero, priorities, cooldowns, volume and visibility.');
})().catch(err=>{console.error(err);process.exitCode=1});
