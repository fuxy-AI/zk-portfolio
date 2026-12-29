/* Deterministic adaptive-policy & canvas lifecycle tests; no real FPS measured. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../../adaptive-performance.js'),'utf8');
function make(options={}){
 let time=0,id=0,frames=new Map(),events={},winEvents={},attrs={},observer;
 const context2d={setTransform(){},clearRect(){},drawImage(){},fillRect(){},beginPath(){},arc(){},stroke(){},createRadialGradient(){return {addColorStop(){}}}};
 const canvas={width:300,height:150,style:{},getContext(){return context2d}};
 const motion={matches:!!options.reduced,addEventListener(){}};
 const doc={documentElement:{setAttribute(k,v){attrs[k]=v}},hidden:false,readyState:'complete',
   querySelector(sel){return sel==='.ambient-physics'?canvas:sel==='#work.hero'?{}:null},
   createElement(){return {width:0,height:0,getContext(){return context2d}}},
   addEventListener(k,fn){events[k]=fn}};
 function IO(callback){observer=callback;this.observe=()=>{}}
 const w={matchMedia(){return motion},innerWidth:1920,innerHeight:1080,devicePixelRatio:2,scrollY:0,IntersectionObserver:IO,
   addEventListener(k,fn){winEvents[k]=fn}};
 const ctx={window:w,document:doc,navigator:{hardwareConcurrency:options.cpu||8,deviceMemory:options.memory||8},
   location:{search:options.query||''},URLSearchParams,Math,performance:{now:()=>time},IntersectionObserver:IO,
   requestAnimationFrame(fn){const key=++id;frames.set(key,fn);return key},cancelAnimationFrame(key){frames.delete(key)}};
 vm.runInNewContext(src,ctx);
 return {state:w.portfolioPerformance,attrs,canvas,advance(ms,step){const finish=time+ms;while(time<finish){time+=step;const list=[...frames.entries()];for(const [key,fn] of list){if(frames.has(key)){frames.delete(key);fn(time)}}}},
    hide(){doc.hidden=true;events.visibilitychange()},show(){doc.hidden=false;events.visibilitychange()},offscreen(){observer([{isIntersecting:false}])},onscreen(){observer([{isIntersecting:true}])}};
}
let fast=make();assert.equal(fast.state.mode,'full');assert.equal(fast.state.ambient.particles,14);assert(fast.state.ambient.pixels<=2500000);
fast.advance(10500,1000/60);assert.equal(fast.state.mode,'full');assert(fast.state.fps>=55);
fast.offscreen();assert.equal(fast.state.ambient.running,false);fast.onscreen();assert.equal(fast.state.ambient.running,true);
fast.hide();assert.equal(fast.state.ambient.running,false);fast.show();assert.equal(fast.state.ambient.running,true);
let moderate=make();moderate.advance(10500,1000/30);assert.equal(moderate.state.mode,'balanced');assert.equal(moderate.state.ambient.targetFps,30);assert(moderate.state.ambient.pixels<=800000);
let slow=make();slow.advance(10500,1000/15);assert.equal(slow.state.mode,'light');assert.equal(slow.state.ambient.running,false);assert.equal(slow.state.ambient.pixels,1);
let old=make({cpu:2});assert.equal(old.state.mode,'balanced');assert.equal(old.state.ambient.particles,6);old.advance(5200,1000/15);assert.equal(old.state.mode,'light');
let manual=make({query:'?perf=full',cpu:2});manual.advance(10500,1000/15);assert.equal(manual.state.mode,'full');
let reduced=make({query:'?perf=full',reduced:true});assert.equal(reduced.state.mode,'light');assert.equal(reduced.state.reason,'reduced-motion');
console.log('Adaptive tests passed: fast, sustained drops, weak CPU hint, manual override, reduced motion, pixel budgets, offscreen and hidden tabs.');
