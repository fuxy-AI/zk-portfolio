/* Repeatable pre-deploy Chromium audit of the actual Pages artifact.
   External services (including YouTube/audio) are blocked in lab runs.
   Timings describe this runner and simulated profile, not real-user field data. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(path.join(process.env.PORTFOLIO_BROWSER_DIR,'node_modules','playwright'));
const site=path.resolve(process.argv[2]),out=path.resolve(process.argv[3]);
fs.mkdirSync(out,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
 try{
   const url=new URL(req.url,'http://127.0.0.1');
   const file=path.resolve(site,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));
   if(!file.startsWith(site+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return}
   res.writeHead(200,{'Content-Type':mime[path.extname(file).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store','Content-Length':fs.statSync(file).size});
   fs.createReadStream(file).pipe(res);
 }catch(e){res.writeHead(400);res.end()}
});
const profiles=[
 {name:'phone-320',width:320,height:780,dpr:2,mode:'light'},
 {name:'phone-390',width:390,height:844,dpr:2,mode:'light'},
 {name:'tablet',width:768,height:1024,dpr:1,mode:'light'},
 {name:'desktop-1366',width:1366,height:768,dpr:1,mode:'auto'},
 {name:'desktop-1920',width:1920,height:1080,dpr:1,mode:'light'},
 {name:'desktop-2560',width:2560,height:1440,dpr:1,mode:'light'},
 {name:'desktop-4k',width:3840,height:2160,dpr:1,mode:'full'},
 {name:'mobile-throttled',width:390,height:844,dpr:2,mode:'auto',cpu:4,mbps:4,latency:80},
 {name:'weak-desktop',width:1024,height:768,dpr:1,mode:'auto',cpu:4,mbps:4,latency:80}
];
const report={schema:1,run_id:process.env.GITHUB_RUN_ID||'',commit:process.env.GITHUB_SHA||'',tested_at:new Date().toISOString(),method:'Cold-cache local HTTP artifact; third-party requests blocked; no real user data. LCP/CLS are lab samples, not Lighthouse or field Core Web Vitals. 4x CPU throttle does not emulate a particular processor.',profiles:[],warnings:[]};
let browser;
function metricsInit(){
 const data={lcp:0,cls:0,blocking:0,errors:[],shifts:[]};
 window.__portfolioAudit=data;
 try{new PerformanceObserver(list=>{for(const e of list.getEntries())data.lcp=Math.max(data.lcp,e.startTime)}).observe({type:'largest-contentful-paint',buffered:true})}catch{}
 try{let start=0,last=0,sum=0;new PerformanceObserver(list=>{for(const e of list.getEntries()){if(e.hadRecentInput)continue;if(!start||e.startTime-last>1000||e.startTime-start>5000){start=e.startTime;sum=0}last=e.startTime;sum+=e.value;data.cls=Math.max(data.cls,sum);if(e.value>.005&&data.shifts.length<12)data.shifts.push({value:Number(e.value.toFixed(3)),time:Math.round(e.startTime),nodes:e.sources.map(s=>({node:s.node?.id||String(s.node?.className||s.node?.nodeName||''),from:Math.round(s.previousRect.y),to:Math.round(s.currentRect.y)}))})}}).observe({type:'layout-shift',buffered:true})}catch{}
 try{new PerformanceObserver(list=>{for(const e of list.getEntries())data.blocking+=Math.max(0,e.duration-50)}).observe({type:'longtask',buffered:true})}catch{}
}
async function run(profile,origin){
 const result={name:profile.name,width:profile.width,height:profile.height,dpr:profile.dpr,cpu_rate:profile.cpu||1,network_mbps:profile.mbps||null,latency_ms:profile.latency||null};
 const context=await browser.newContext({viewport:{width:profile.width,height:profile.height},deviceScaleFactor:profile.dpr,isMobile:false,hasTouch:profile.width<=500,reducedMotion:'no-preference'});
 try{
  const page=await context.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.addInitScript(metricsInit);
  // Never transmit test interactions to third-party media/analytics services.
  await page.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort());
  const cdp=await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  if(profile.cpu)await cdp.send('Emulation.setCPUThrottlingRate',{rate:profile.cpu});
  if(profile.mbps)await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:profile.latency,downloadThroughput:profile.mbps*1000000/8,uploadThroughput:1000000/8,connectionType:'cellular4g'});
  await page.goto(origin+'/?v=125'+(profile.mode==='light'?'&perf=light':profile.mode==='full'?'&perf=full':''),{waitUntil:'domcontentloaded',timeout:45000});
  await page.waitForFunction(()=>{const a=[...document.querySelectorAll('#work.hero .card img')];return a.length===7&&a.every(i=>i.complete&&i.naturalWidth>0)},{},{timeout:35000});
  await page.waitForTimeout(profile.cpu?5000:1000);
  const state=await page.evaluate(()=>{
   const root=document.documentElement;
   const nav=performance.getEntriesByType('navigation')[0];
   const resources=performance.getEntriesByType('resource').filter(e=>e.name.startsWith(location.origin+'/'));
   const images=resources.filter(e=>e.name.includes('/_optimized/'));
   const rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width,height:r.height}};
   const cardRects=[...document.querySelectorAll('#work.hero .card')].map(rect);
   const navRects=[...document.querySelectorAll('header .nav a')].map(rect);
   return {hero:cardRects.length,galleries:document.querySelectorAll('.project-copy').length,iframe_count:document.querySelectorAll('iframe').length,overflow:root.scrollWidth>innerWidth+2,card_outside:cardRects.some(r=>r.width<1||r.height<1||r.left< -2||r.right>innerWidth+2),nav_outside:navRects.some(r=>r.width<1||r.height<1||r.left< -2||r.right>innerWidth+2),mode:root.getAttribute('data-performance'),reason:root.getAttribute('data-performance-reason'),canvas_pixels:document.querySelector('.ambient-physics').width*document.querySelector('.ambient-physics').height,dcl_ms:Math.round(nav.domContentLoadedEventEnd),fcp_ms:Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0),lcp_ms:Math.round(window.__portfolioAudit.lcp),cls:Number(window.__portfolioAudit.cls.toFixed(3)),observed_long_task_blocking_ms:Math.round(window.__portfolioAudit.blocking),layout_shift_sources:window.__portfolioAudit.shifts,local_resource_count:resources.length,local_transfer_bytes:Math.round((nav.transferSize||0)+resources.reduce((n,e)=>n+e.transferSize,0)),optimized_image_bytes:Math.round(images.reduce((n,e)=>n+e.encodedBodySize,0))};
  });
  Object.assign(result,state);
  // Screenshots are diagnostic artifacts, not additional published assets.
  await page.screenshot({path:path.join(out,profile.name+'.jpg'),type:'jpeg',quality:70,animations:'disabled'});
  assert.equal(state.hero,7,'seven hero cards');assert(state.galleries>=8,'at least eight existing project galleries');
  assert.equal(state.iframe_count,0,'no eager showreel iframe');
  assert(!state.overflow&&!state.card_outside&&!state.nav_outside,'horizontal overflow or inaccessible hero/navigation');
  if(profile.mode==='light')assert.equal(state.canvas_pixels,1,'light ambient canvas must be inactive');
  if(state.mode==='full')assert(state.canvas_pixels<=2500000,'full ambient pixel budget');
  if(state.mode==='balanced')assert(state.canvas_pixels<=800000,'balanced ambient pixel budget');
  if(profile.name==='desktop-1366'||profile.name==='phone-390'){
   const hero=page.locator('#work.hero .card.c4');
   await hero.click();
   assert(await page.locator('.v55-lightbox').evaluate(el=>el.classList.contains('open')),'hero lightbox must open');
   const original=await page.locator('.v55-lightbox img').getAttribute('src');
   assert(original&&!original.includes('/_optimized/'),'original source retained');
   await page.keyboard.press('Escape');
   assert(!(await page.locator('.v55-lightbox').evaluate(el=>el.classList.contains('open'))),'Escape closes lightbox');
   await page.locator('header .nav a[href="#showreel"]').click();
   await page.locator('.showreel-launch').waitFor({state:'visible'});
   assert.equal(await page.locator('iframe').count(),0,'no third-party player before click');
   // The route above blocks the iframe network; no actual video/audio is played in the audit.
   await page.locator('.showreel-launch').click();
   const iframe=page.locator('#showreel iframe');
   await iframe.waitFor({state:'attached'});
   assert((await iframe.getAttribute('src')).includes('/embed/YmtCGnmd5ZM'),'original showreel URL');
  }
  assert.equal(errors.length,0,'Uncaught JavaScript: '+errors.join('; '));
  result.passed=true;
  if(!state.lcp_ms)report.warnings.push(profile.name+': LCP sample unavailable');
  if(state.lcp_ms>2500)report.warnings.push(profile.name+': lab LCP exceeds 2500 ms ('+state.lcp_ms+' ms)');
  if(state.cls>.1)report.warnings.push(profile.name+': lab CLS exceeds 0.1 ('+state.cls+')');
 }catch(e){result.passed=false;result.error=String(e.message).slice(0,1200)}
 finally{await context.close()}
 report.profiles.push(result);
 console.log(JSON.stringify(result));
}
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 const launch={headless:true,args:['--disable-dev-shm-usage','--no-sandbox']};
 if(process.env.CHROME_BIN)launch.executablePath=process.env.CHROME_BIN;
 browser=await chromium.launch(launch);
 report.browser=browser.version();
 for(const profile of profiles)await run(profile,origin);
})().catch(err=>{report.setup_error=String(err);process.exitCode=1}).finally(async()=>{
 if(browser)await browser.close();server.close();
 report.passed=report.profiles.length===profiles.length&&report.profiles.every(x=>x.passed)&&!report.setup_error;
 fs.writeFileSync(path.join(out,'performance-report.json'),JSON.stringify(report,null,2));
 fs.writeFileSync(path.join(site,'performance-report.json'),JSON.stringify(report,null,2));
 const rows=report.profiles.map(p=>'| '+p.name+' | '+(p.passed?'PASS':'FAIL')+' | '+(p.lcp_ms??'–')+' | '+(p.cls??'–')+' | '+(p.local_transfer_bytes==null?'–':(p.local_transfer_bytes/1024).toFixed(0))+' |').join('\n');
 const summary='## Browser lab audit\n'+report.method+'\n\n| Viewport/profile | Functional | LCP (ms) | CLS | Local transfer (KiB) |\n|---|---|---:|---:|---:|\n'+rows+'\n\n'+report.warnings.map(x=>'- '+x).join('\n')+'\n';
 console.log(summary);if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,summary);
 if(!report.passed)process.exitCode=1;
});
