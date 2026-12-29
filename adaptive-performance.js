/* V123 – client-side adaptive effects. No hardware fingerprinting or telemetry.
   Query overrides (?perf=full|balanced|light) are for review only. */
(function(){
  'use strict';
  var root=document.documentElement;
  var motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  var requested=new URLSearchParams(location.search).get('perf');
  var manual=['full','balanced','light'].indexOf(requested)>=0;
  var cpu=navigator.hardwareConcurrency||0, memory=navigator.deviceMemory||0;
  var initial=(cpu>0&&cpu<=1)||(memory>0&&memory<=1)?'light':
    (cpu>0&&cpu<=2)||(memory>0&&memory<=2)?'balanced':'full';
  var mode=motion.matches?'light':manual?requested:initial;
  var reason=motion.matches?'reduced-motion':manual?'manual':initial==='full'?'default':'device-hint';
  var ambient=null, heroInView=true, measuredFps=null, measuring=false;
  var sampleId=0, sampleStart=0, previous=0, count=0, slow=0, bad=0, windows=0, lastProbe=-Infinity;
  var state={get mode(){return mode},get reason(){return reason},get fps(){return measuredFps},get ambient(){return ambient?ambient.info():null}};
  window.portfolioPerformance=state;
  function applyMode(next,why){
    mode=next;reason=why;root.setAttribute('data-performance',mode);
    root.setAttribute('data-performance-reason',reason);
    if(ambient)ambient.configure();
  }
  applyMode(mode,reason);
  function stopProbe(){
    if(sampleId)cancelAnimationFrame(sampleId);
    sampleId=0;measuring=false;sampleStart=previous=count=slow=bad=windows=0;
  }
  function probe(t){
    sampleId=0;
    if(document.hidden||manual||motion.matches||mode==='light'){stopProbe();return}
    if(!sampleStart){sampleStart=t;previous=t;}
    else{
      var delta=t-previous;previous=t;
      // Do not mistake a suspended/background tab for slow hardware.
      if(delta>1000){sampleStart=t;count=slow=bad=windows=0;}
      else if(delta>0){count++;if(delta>40)slow++;}
      if(t-sampleStart>=2400){
        measuredFps=Math.round(count*1000/(t-sampleStart));
        var threshold=mode==='full'?42:26;
        var overloaded=measuredFps<threshold||(count>0&&slow/count>.35);
        bad=overloaded?bad+1:0;windows++;
        if(bad>=2){
          applyMode(mode==='full'?'balanced':'light','sustained-frame-drops');
          bad=0;
        }
        sampleStart=t;count=slow=0;
        if(windows>=4||mode==='light'){stopProbe();return}
      }
    }
    sampleId=requestAnimationFrame(probe);
  }
  function startProbe(force){
    if(manual||motion.matches||mode==='light'||measuring||document.hidden)return;
    var now=performance.now();
    if(!force&&now-lastProbe<12000)return;
    lastProbe=now;measuring=true;sampleId=requestAnimationFrame(probe);
  }
  // Existing glow is rendered as two cached transparent sprites, not a new
  // radial gradient for every particle on every frame.
  function createAmbient(canvas){
    var ctx=canvas.getContext('2d');if(!ctx)return null;
    var W=0,H=0,dpr=1,particles=[],frame=0,last=0,scrollY=window.scrollY,boost=0;
    var settings={full:{fps:60,dpr:1.6,pixels:2500000,count:14},balanced:{fps:30,dpr:.85,pixels:800000,count:6}};
    var sprites={};
    function sprite(key,color){
      var c=document.createElement('canvas');c.width=c.height=256;
      var g=c.getContext('2d'),r=126;
      var gradient=g.createRadialGradient(128,128,0,128,128,r);
      gradient.addColorStop(0,'rgba('+color+',.56)');
      gradient.addColorStop(.20,'rgba('+color+',.30)');
      gradient.addColorStop(.66,'rgba('+color+',.08)');
      gradient.addColorStop(1,'rgba('+color+',0)');
      g.fillStyle=gradient;g.fillRect(0,0,256,256);
      g.beginPath();g.arc(128,128,r/2.87,0,Math.PI*2);g.strokeStyle='rgba('+color+',.14)';g.lineWidth=.6;g.stroke();
      sprites[key]=c;
    }
    function spawn(){
      var baseR=10+Math.pow(Math.random(),1.35)*104;
      var r=Math.max(2,Math.min(baseR*(Math.random()<.22?2:1),Math.min(W,H)*.28));
      var a=Math.random()*Math.PI*2,speed=.0056+Math.random()*.0101;
      return {x:r+Math.random()*Math.max(1,W-r*2),y:r+Math.random()*Math.max(1,H-r*2),
        r:r,m:r*r,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,
        alpha:.12+Math.pow(Math.random(),.72)*.20,color:Math.random()<.3?'orange':'teal'};
    }
    function collision(a,b){
      var dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy),min=a.r+b.r;
      if(dist===0){dx=.01;dy=0;dist=.01}if(dist>=min)return;
      var nx=dx/dist,ny=dy/dist,overlap=min-dist,total=a.m+b.m;
      a.x-=nx*overlap*(b.m/total);a.y-=ny*overlap*(b.m/total);
      b.x+=nx*overlap*(a.m/total);b.y+=ny*overlap*(a.m/total);
      var vel=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vel>0)return;
      var impulse=-1.88*vel/(1/a.m+1/b.m),ix=impulse*nx,iy=impulse*ny;
      a.vx-=ix/a.m;a.vy-=iy/a.m;b.vx+=ix/b.m;b.vy+=iy/b.m;
    }
    function resize(){
      if(mode==='light')return;
      var conf=settings[mode];
      W=Math.max(1,window.innerWidth);H=Math.max(1,window.innerHeight);
      dpr=Math.min(window.devicePixelRatio||1,conf.dpr,Math.sqrt(conf.pixels/(W*H)));
      canvas.width=Math.max(1,Math.floor(W*dpr));canvas.height=Math.max(1,Math.floor(H*dpr));
      canvas.style.width=W+'px';canvas.style.height=H+'px';
      ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
      var desired=Math.min(conf.count,window.innerWidth<720?(mode==='full'?8:4):conf.count);
      particles.length=Math.min(particles.length,desired);
      while(particles.length<desired)particles.push(spawn());
      particles.forEach(function(p){p.r=Math.max(2,Math.min(p.r,Math.min(W,H)*.28));p.m=p.r*p.r;p.x=Math.max(p.r,Math.min(W-p.r,p.x));p.y=Math.max(p.r,Math.min(H-p.r,p.y))});
      draw();
    }
    function draw(){
      if(!sprites.teal){sprite('teal','24,200,184');sprite('orange','255,48,8')}
      ctx.clearRect(0,0,W,H);
      particles.forEach(function(p){var r=p.r*2.87;ctx.globalAlpha=p.alpha;ctx.drawImage(sprites[p.color],p.x-r,p.y-r,2*r,2*r)});
      ctx.globalAlpha=1;
    }
    function active(){return mode!=='light'&&!document.hidden&&heroInView}
    function pause(){if(frame)cancelAnimationFrame(frame);frame=0;last=0}
    function tick(t){
      frame=0;if(!active()){pause();return}
      var interval=1000/settings[mode].fps;
      if(!last||t-last>=interval-1){
        var dt=last?Math.min(50,t-last):interval;last=t;
        var current=window.scrollY;boost=Math.max(Math.abs(current-scrollY)/Math.max(1,dt)*11,boost*.90);scrollY=current;
        var speed=1+Math.min(18,boost);
        particles.forEach(function(p){
          p.x+=p.vx*dt*speed;p.y+=p.vy*dt*speed;
          if(p.x-p.r<0){p.x=p.r;p.vx=Math.abs(p.vx)}else if(p.x+p.r>W){p.x=W-p.r;p.vx=-Math.abs(p.vx)}
          if(p.y-p.r<0){p.y=p.r;p.vy=Math.abs(p.vy)}else if(p.y+p.r>H){p.y=H-p.r;p.vy=-Math.abs(p.vy)}
        });
        for(var i=0;i<particles.length;i++)for(var j=i+1;j<particles.length;j++)collision(particles[i],particles[j]);
        draw();
      }
      frame=requestAnimationFrame(tick);
    }
    function resume(){if(active()&&!frame){last=0;scrollY=window.scrollY;frame=requestAnimationFrame(tick)}}
    function configure(){
      pause();
      if(mode==='light'){
        particles.length=0;canvas.width=1;canvas.height=1;
      }else{resize();resume()}
    }
    return {configure:configure,visibility:function(){if(active())resume();else pause()},resize:function(){if(mode!=='light'){resize();resume()}},
      info:function(){return {running:!!frame,particles:particles.length,pixels:canvas.width*canvas.height,targetFps:mode==='light'?0:settings[mode].fps}}};
  }
  function boot(){
    var canvas=document.querySelector('.ambient-physics'),hero=document.querySelector('#work.hero');
    if(canvas){try{ambient=createAmbient(canvas);if(ambient)ambient.configure()}catch(e){applyMode('light','canvas-unavailable');ambient=null}}
    if(hero&&'IntersectionObserver' in window){
      new IntersectionObserver(function(entries){
        heroInView=entries[0].isIntersecting;root.setAttribute('data-hero-offscreen',heroInView?'false':'true');
        if(ambient)ambient.visibility();
      },{rootMargin:'100px 0px',threshold:0}).observe(hero);
    }
    var resizeId=0;
    window.addEventListener('resize',function(){
      if(!resizeId)resizeId=requestAnimationFrame(function(){resizeId=0;if(ambient)ambient.resize();startProbe(false)});
    },{passive:true});
    window.addEventListener('scroll',function(){startProbe(false)},{passive:true});
    document.addEventListener('visibilitychange',function(){
      root.setAttribute('data-page-hidden',document.hidden?'true':'false');
      if(ambient)ambient.visibility();
      if(document.hidden)stopProbe();else startProbe(true);
    });
    function reduced(){if(motion.matches){stopProbe();applyMode('light','reduced-motion')}}
    if(motion.addEventListener)motion.addEventListener('change',reduced);else if(motion.addListener)motion.addListener(reduced);
    startProbe(true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
