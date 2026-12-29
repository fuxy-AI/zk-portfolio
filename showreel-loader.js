/* Load the existing showreel player only after an intentional click. */
(function(){
  function boot(){
    var launch=document.querySelector('.showreel-launch[data-showreel-embed]');
    if(!launch)return;
    launch.addEventListener('click',function(event){
      // Keep native link behavior for open-in-new-tab and modified clicks.
      if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      var src;
      try{
        src=new URL(launch.getAttribute('data-showreel-embed'));
        if(src.origin!=='https://www.youtube.com'||!/^\/embed\/[A-Za-z0-9_-]+$/.test(src.pathname))return;
        src.searchParams.set('autoplay','1');
      }catch(e){return}
      event.preventDefault();
      var player=document.createElement('iframe');
      player.title='Kócs Zoltán 3D Showreel';
      player.allow='autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      player.setAttribute('allowfullscreen','');
      player.src=src.href;
      launch.replaceWith(player);
      player.focus();
    },{once:false});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
