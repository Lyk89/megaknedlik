const fs=require('fs'),assert=require('node:assert/strict');
const h=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const src=h.slice(h.indexOf('/* ================= VSTUP'),h.indexOf('/* ================= SMYČKA'));
const movement=h.slice(h.indexOf('let yaw=0.6'),h.indexOf('function moveLocal'));
class Target{
 constructor(){this.listeners={};this.style={};this.clientWidth=100;this.hidden=true;this.capture=new Set();this.classList={contains:()=>this.hidden,add:()=>{this.hidden=true;},remove:()=>{this.hidden=false;}};}
 addEventListener(k,f){(this.listeners[k]??=[]).push(f);}
 dispatch(k,e={}){for(const f of this.listeners[k]||[])f({preventDefault(){},stopPropagation(){},...e});}
 getBoundingClientRect(){return {left:0,top:0,width:100,height:100}}
 setPointerCapture(id){this.capture.add(id);}
 hasPointerCapture(id){return this.capture.has(id);}
 releasePointerCapture(id){this.capture.delete(id);this.dispatch('lostpointercapture',{pointerId:id});}
}
const global=new Target,doc=new Target,els=new Map;doc.hidden=false;doc.body=new Target;
const $=id=>{if(!els.has(id))els.set(id,new Target);return els.get(id)};
const canvas=new Target;
const test=new Function('document','addEventListener','$','renderer','matchMedia','window',`let state='play',MODE='host',myId='p0',uiChoice=false,paused=false,muted=false;
const hub={open:false};let jumps=0,interacts=0;function hubJump(){jumps++;}function hubInteract(){interacts++;}function closeHubPanel(){resetInput();hub.open=false;}
const p={moving:false,slideT:0,slideCd:0,face:0};const PL=()=>p;const SET={cam:1};
function choose(){}function reroll(){}function applyVolumes(){}function ensureAudio(){}function doJump(){}
function togglePause(){$('pause').hidden=!$('pause').hidden;resetInput();}
`+movement+src+'return {keys,touch,p,hub,get jumps(){return jumps},get interacts(){return interacts},resetInput,setState:s=>state=s,isBlocked:controlsBlocked};')(doc,global.addEventListener.bind(global),$,{domElement:canvas},()=>({matches:true}),{});
const down=(code,key,repeat=false)=>global.dispatch('keydown',{code,key,repeat,target:{tagName:'BODY'}});
down('KeyW','w');assert(test.keys.w);global.dispatch('keyup',{code:'KeyW',key:'W'});assert(!test.keys.w);
down('KeyW','w');global.dispatch('blur');assert(!test.keys.w);down('KeyW','w',true);assert(!test.keys.w);
const joy=$('joy');joy.dispatch('pointerdown',{pointerId:1,clientX:90,clientY:50});assert(test.touch.on&&test.touch.x>.5);
joy.dispatch('lostpointercapture',{pointerId:1});assert(!test.touch.on&&!test.touch.x&&!test.touch.y);
joy.dispatch('pointerdown',{pointerId:2,clientX:10,clientY:50});assert(test.touch.on);global.dispatch('pointercancel',{pointerId:2});assert(!test.touch.on);
joy.dispatch('pointerdown',{pointerId:3,clientX:10,clientY:50});down('KeyW','w');doc.hidden=true;doc.dispatch('visibilitychange');assert(!test.touch.on&&!test.keys.w);
doc.hidden=false;test.setState('menu');down('KeyW','w');assert(!test.keys.w);test.setState('play');
$('pause').hidden=false;down('KeyW','w');joy.dispatch('pointerdown',{pointerId:4,clientX:90,clientY:50});assert(!test.keys.w&&!test.touch.on);
$('pause').hidden=true;down('KeyW','w');doc.dispatch('focusin',{target:{tagName:'TEXTAREA'}});assert(!test.keys.w);
test.setState('lobby');down('KeyW','w');assert(test.keys.w);down('Space',' ');assert.equal(test.jumps,1);down('KeyF','f');assert.equal(test.interacts,1);
test.resetInput();test.hub.open=true;down('KeyD','d');assert(!test.keys.d);down('Escape','Escape');assert(!test.hub.open);
joy.dispatch('pointerdown',{pointerId:6,clientX:90,clientY:50});assert(test.touch.on);global.dispatch('blur');assert(!test.touch.on&&!test.keys.w);
console.log('PASS physical key release, lost focus, repeat, pointer capture loss, cancellation, visibility, menu and online pause, editable focus.');
