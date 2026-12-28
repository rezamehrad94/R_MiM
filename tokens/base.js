/* R’MiM no-zoom + keyboard-safe guard. Include once, before app code. See NO-ZOOM.md */
(function(){var mt=document.querySelector('meta[name=viewport]'),V='width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover,interactive-widget=resizes-content',R=document.documentElement,vv=window.visualViewport;
if(!mt){mt=document.createElement('meta');mt.name='viewport';document.head.appendChild(mt)}mt.content=V;
['gesturestart','gesturechange','gestureend','dblclick'].forEach(function(n){document.addEventListener(n,function(e){e.preventDefault()},{passive:false})});
document.addEventListener('touchmove',function(e){if(e.touches.length>1||(e.scale&&e.scale!==1))e.preventDefault()},{passive:false});
addEventListener('wheel',function(e){if(e.ctrlKey)e.preventDefault()},{passive:false});
addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.length==1&&'+-=0'.indexOf(e.key)>-1)e.preventDefault()});
var lock=function(){return R.hasAttribute('data-lock')};
function fit(){if(!lock())return;R.style.setProperty('--vh',(vv?vv.height:innerHeight)+'px');R.style.setProperty('--vt',(vv?vv.offsetTop:0)+'px');if(scrollY)scrollTo(0,0)}
if(vv){vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit)}addEventListener('orientationchange',fit);fit();
document.addEventListener('focusin',function(e){if(lock()&&e.target.matches&&e.target.matches('input,textarea,select'))setTimeout(function(){e.target.scrollIntoView({block:'center',behavior:'smooth'})},300)});
document.addEventListener('focusout',function(){setTimeout(function(){mt.content=V.replace('maximum-scale=1','maximum-scale=1.01');setTimeout(function(){mt.content=V;fit()},60)},50)});
})();
