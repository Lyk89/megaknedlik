// Run with node tests/voice-0.24.2.cjs. Exercise the real roster, event routing and voice files.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
function section(a,b){
  const i=html.indexOf(a),j=html.indexOf(b,i);
  assert(i>=0&&j>i,a);
  return html.slice(i,j);
}
const code=section('let AC=null','/* Originální instrumentální rock')+
  section('const HEROES=','const HERO_FEATS=')+section('function sayView(pid,t)','/* částice');
const VP=new Map(),plays=[],requests=[],flush=()=>new Promise(r=>setImmediate(r));
class AudioContext{
  state='running';
  createGain(){return {gain:{},connect(){}}}
  decodeAudioData(bytes){return {file:bytes.file,duration:21}}
  createBufferSource(){
    return {connect(){},disconnect(){},stop(){this.stopped=true},start(_,a,d){plays.push({file:this.buffer.file,a,d,node:this})}};
  }
}
let now=0;
const env={VP,window:{AudioContext},state:'play',myId:'local',performance:{now:()=>now},document:{addEventListener(){}},
  fetch:async file=>{
    requests.push(file);
    const bytes=fs.readFileSync(path.join(root,file));
    assert(bytes.length>80000);
    bytes.file=file;
    return {ok:true,arrayBuffer:()=>bytes};
  }};
const {dub,lines,heroes,aliases,say}=vm.runInNewContext(code+
  '\n;({dub:heroDub,lines:HERO_LINES,heroes:HEROES,aliases:DUB_ALIASES,say:sayView})',env);
(async()=>{
  assert.equal(heroes.length,22);
  assert.deepEqual(Object.keys(lines).sort(),Array.from(heroes,h=>h.id).sort());
  assert.equal(requests.length,0);
  let count=0;
  for(const {id,quotes} of heroes){
    const file='assets/voice/'+(id==='kotlar'?'kral-lavicek':id)+'-cs.mp3';
    const bank=lines[id];
    assert.equal(Object.keys(bank).length,9);
    const cuts=Object.values(bank).sort((a,b)=>a[0]-b[0]);
    assert.equal(new Set(cuts.map(c=>c[2])).size,9);
    assert(quotes.includes(bank.quip1[2])&&quotes.includes(bank.quip2[2]),id);
    VP.set('local',{hero:id,bub:{style:{}}});VP.set('other',{hero:id,bub:{style:{}}});
    const before=requests.length;
    dub.reset();say('other',bank.special[2]);await flush();assert.equal(requests.length,before);
    async function check(key,act){
      const qty=plays.length;
      await act();await flush();
      const p=plays.at(-1),[a,b]=bank[key];
      assert.equal(plays.length,qty+1,id+' '+key);
      assert.equal(p.file,file);assert.equal(p.a,a);assert.equal(p.d,b-a);
    }
    let end=0;
    for(const [a,b,text] of cuts){
      assert(a>=end&&b>a+.35&&text.trim().length>0,id);end=b;
      const key=Object.keys(bank).find(k=>bank[k][0]===a);
      await check(key,()=>dub.play(id,key,true));count++;
    }
    dub.reset();
    const me=[];me[1]=id;me[6]=100;me[20]=0;
    await check('start',()=>dub.update(me,{}));
    await check('boss',()=>dub.update(me,{B:['Boss',1]}));
    await check('win',()=>dub.update(me,{wn:1}));
    for(const event of ['quip1','quip2','special']){
      dub.reset();await check(event,()=>say('local',bank[event][2]));
    }
    for(const text of aliases[id]||[]){
      dub.reset();await check('special',()=>say('local',text));
    }
    dub.reset();await check('win',()=>dub.end(id,true));
    assert.equal(requests.length,before+1);
    now+=60000;
  }
  assert.equal(count,198);assert.equal(new Set(requests).size,22);
  dub.reset();const stale=dub.play('kotlar','lobby');const fresh=dub.play('rybar','boss',true);
  await Promise.all([stale,fresh]);
  assert.equal(plays.at(-1).file,'assets/voice/rybar-cs.mp3');
  console.log('OK: 22 heroes, 198 clips, event routing, local-only playback, per-hero caching and cancellation.');
})().catch(err=>{console.error(err);process.exitCode=1});
