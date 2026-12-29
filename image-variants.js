/* Generated manifest is prepended during Pages build. Original URLs are retained for lightboxes. */
(function(root){
  const manifest=root.PORTFOLIO_IMAGE_MANIFEST||{};
  function keyFor(src){
    try{
      const url=new URL(src,'https://fuxy-ai.github.io/zk-portfolio/');
      if(url.hostname==='raw.githubusercontent.com'){
        const match=decodeURIComponent(url.pathname).match(/^\/fuxy-ai\/zk-portfolio\/(main|development)\/(assets\/.+)$/i);
        return match?match[1].toLowerCase()+'/'+match[2]:null;
      }
      if(url.hostname==='fuxy-ai.github.io'&&url.pathname.startsWith('/zk-portfolio/assets/'))
        return 'development/'+decodeURIComponent(url.pathname.slice('/zk-portfolio/'.length));
    }catch{}
    return null;
  }
  function imgMarkup(html,kind='gallery'){
    let index=0;
    return html.replace(/<img\b[^>]*>/gi,tag=>{
      const match=tag.match(/\ssrc=(["'])(.*?)\1/i);
      if(!match||/\bdata-original-src=/.test(tag))return tag;
      const src=match[2], item=manifest[keyFor(src)];
      const hero=kind==='hero', featured=kind==='gallery'&&index===0;
      index++;
      if(!item||!item.v.length){
        return kind==='gallery'&&!/\bloading=/.test(tag)?tag.replace(/<img\b/i,'<img loading="lazy" decoding="async"'):tag;
      }
      const variants=item.v;
      const fallback=variants.find(v=>v[0]>=640)||variants.at(-1);
      const fallbackSizes=hero?'(max-width: 720px) 48vw, (max-width: 1200px) 35vw, 26vw':kind==='logo'?'48px':featured?'(max-width: 720px) 94vw, (max-width: 1500px) 56vw, 1000px':'(max-width: 720px) 46vw, (max-width: 1500px) 27vw, 480px';
      const sizes=kind==='gallery'?'auto, '+fallbackSizes:fallbackSizes;
      const dimensions=Number.isInteger(item.w)&&Number.isInteger(item.h)&&item.w>0&&item.h>0?' width="'+item.w+'" height="'+item.h+'"':'';
      const attrs=' src="'+fallback[1]+'" srcset="'+variants.map(v=>v[1]+' '+v[0]+'w').join(', ')+'" sizes="'+sizes+'" data-original-src="'+src+'" decoding="async"'+dimensions+(kind==='gallery'?' loading="lazy"':hero&&index===1?' fetchpriority="high"':'');
      return tag.replace(/\s(?:loading|decoding|fetchpriority|srcset|sizes|width|height)=(["']).*?\1/gi,'').replace(/\ssrc=(["']).*?\1/i,attrs);
    });
  }
  root.portfolioImageMarkup=imgMarkup;
})(globalThis);
