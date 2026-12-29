(()=>{
function boot(){
  document.querySelectorAll('.project-feature').forEach(card=>{
    const image=card.querySelector('img');
    if(!image)return;
    const width=Number(image.getAttribute('width')),height=Number(image.getAttribute('height'));
    if(width>0&&height>0){card.style.setProperty('--feature-ratio',String(width/height));return;}
    const fit=()=>{if(image.naturalWidth&&image.naturalHeight)card.style.setProperty('--feature-ratio',String(image.naturalWidth/image.naturalHeight));};
    image.addEventListener('load',fit,{once:true});fit();
  });
  document.querySelectorAll('.project-thumbs .workitem,.project-feature,.hero .card').forEach(card=>{
    const image=card.querySelector('img');if(!image)return;
    card.tabIndex=0;
    card.setAttribute('role','button');
    card.setAttribute('aria-label',(image.alt||'Portfolio image')+' — open image');
    card.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();card.click();}});
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();