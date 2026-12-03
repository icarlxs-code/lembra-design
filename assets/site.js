(function(){
var lb=document.getElementById('lb');
if(lb){
 var im=lb.querySelector('img'),cp=lb.querySelector('.cp'),last=null;
 function open(el){last=el;im.src=el.getAttribute('data-full')||el.src;im.alt=el.alt||'';cp.textContent=el.alt||'';lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.x').focus()}
 function close(){lb.hidden=true;im.removeAttribute('src');document.body.style.overflow='';if(last)last.focus&&last.focus()}
 document.addEventListener('click',function(e){var el=e.target.closest('img[data-zoom]');if(el){open(el);return}if(!lb.hidden&&(e.target===lb||e.target.closest('.x')||e.target.closest('.lbs')))close()});
 document.addEventListener('keydown',function(e){if(!lb.hidden&&e.key==='Escape')close()});
}
var vs=[].slice.call(document.querySelectorAll('video[data-auto]'));
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(calm){vs.forEach(function(v){v.removeAttribute('autoplay');v.pause();v.controls=true})}
else if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(x){var v=x.target;if(x.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.3});
 vs.forEach(function(v){io.observe(v)})
}
})();
