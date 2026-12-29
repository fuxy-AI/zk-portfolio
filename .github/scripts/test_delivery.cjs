/* Verify responsive image markup and click-to-load player without fetching any external media. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'../..');
let ctx=vm.createContext({URL,PORTFOLIO_IMAGE_MANIFEST:{"main/assets/Test Render.jpg":{w:1600,h:900,v:[[320,"_optimized/test-320w.webp"],[640,"_optimized/test-640w.webp"]]}}});
vm.runInContext(fs.readFileSync(path.join(root,'image-variants.js'),'utf8'),ctx);
const original='https://raw.githubusercontent.com/fuxy-AI/zk-portfolio/main/assets/Test%20Render.jpg';
const img='<img src="'+original+'" alt="Test render">';
let gallery=ctx.portfolioImageMarkup(img,'gallery'),hero=ctx.portfolioImageMarkup(img,'hero');
assert(gallery.includes('sizes="auto, '));assert(gallery.includes('width="1600" height="900"'));assert(gallery.includes('loading="lazy"'));assert(gallery.includes('data-original-src="'+original+'"'));
assert(!hero.includes('sizes="auto,'));assert(hero.includes('fetchpriority="high"'));assert(hero.includes('height="900"'));
assert.equal(ctx.portfolioImageMarkup(gallery,'gallery'),gallery);
let handler,player,prevented=false,focused=false;
let anchor={getAttribute(){return 'https://www.youtube.com/embed/YmtCGnmd5ZM?rel=0&modestbranding=1'},addEventListener(name,fn){assert.equal(name,'click');handler=fn},replaceWith(el){player=el}};
let document={readyState:'complete',querySelector(){return anchor},createElement(tag){assert.equal(tag,'iframe');return {setAttribute(){},focus(){focused=true}}}};
vm.runInNewContext(fs.readFileSync(path.join(root,'showreel-loader.js'),'utf8'),{document,URL});
assert.equal(player,undefined);handler({button:0,ctrlKey:true,preventDefault(){throw Error('modified click blocked')}});assert.equal(player,undefined);
handler({button:0,preventDefault(){prevented=true}});assert(prevented);assert(focused);assert(player.src.includes('/embed/YmtCGnmd5ZM'));assert(player.src.includes('autoplay=1'));assert(player.allow.includes('autoplay'));
console.log('Delivery tests passed: actual-size lazy srcset, intrinsic dimensions, preserved originals, high-priority hero, and deferred showreel creation.');
