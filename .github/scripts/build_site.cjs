/* Execute the existing portfolio HTML composition once at build time. */
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
(async()=>{
 const dir=process.argv[2],index=path.join(dir,'index.html');
 const entry=fs.readFileSync(index,'utf8');
 const script=entry.match(/<script>([\s\S]*?)<\/script>/);
 if(!script)throw new Error('Expected portfolio wrapper not found');
 let html='';
 await vm.runInNewContext(script[1],{
   fetch:async()=>({text:async()=>fs.readFileSync(path.join(dir,'base.html'),'utf8')}),
   document:{open(){},write(value){html=value},close(){}}
 });
 if(!html.includes('showreel')||!html.includes('selected-work.js')||!html.includes('fluid-layout.css')||!html.includes('adaptive-performance.js')||!html.includes('adaptive-performance.css')||!html.includes('delivery.css')||!html.includes('showreel-loader.js'))throw new Error('Incomplete composed portfolio');
 const context=vm.createContext({URL});
 vm.runInContext(fs.readFileSync(path.join(dir,'image-variants.js'),'utf8'),context);
 // Static hero/header images are rewritten before the browser sees them.
 html=html.replace(/(<div class="stage"[^>]*>[\s\S]*?)(<\/section>)/,(_,content,end)=>context.portfolioImageMarkup(content,'hero')+end);
 html=html.replace(/<header\b[\s\S]*?<\/header>/,header=>context.portfolioImageMarkup(header,'logo'));
 html=html.replace(/<div class="workgrid">[\s\S]*?<\/section>/,section=>context.portfolioImageMarkup(section,'gallery'));
 const version=process.env.GITHUB_RUN_ID||'local';
 html=html.replace('</head>','<script src="image-variants.js?v='+version+'"></script></head>');
 html=html.replace(/((?:selected-work|project-card-stack)\.js)\?v=\d+/g,'$1?v='+version);
 if(!/class="showreel-launch"[^>]*data-showreel-embed=/.test(html)||/<iframe\b[^>]*src=["']https:\/\/www\.youtube\.com\/embed\//i.test(html))throw new Error('Showreel must not load before click');
 if((html.match(/<figure class="card\b/g)||[]).length!==7)throw new Error('Expected seven existing hero cards');
 if(!/<figure class="card[^>]*><img[^>]*data-original-src=/.test(html))throw new Error('No optimized hero images found');
 fs.writeFileSync(index,html);
 console.log('Composed static homepage; optimized image markup and original links verified.');
})().catch(err=>{console.error(err);process.exit(1)});
