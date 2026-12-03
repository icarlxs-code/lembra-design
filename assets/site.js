(function(){
var R=document.documentElement,K='lembra-tema';
function get(){try{return localStorage.getItem(K)||'escuro'}catch(e){return 'escuro'}}
function apply(t){R.setAttribute('data-tema',t);document.querySelectorAll('.tg button').forEach(function(b){b.classList.toggle('on',b.dataset.t===t)});
 document.querySelectorAll('[data-tpl]').forEach(function(i){var s=i.dataset.tpl.replace('{t}',t);if(i.getAttribute('src')!==s)i.setAttribute('src',s)});
 document.querySelectorAll('[data-big]').forEach(function(i){i.dataset.full=i.dataset.big.replace('{t}',t)});
 document.querySelectorAll('[data-ptpl]').forEach(function(f){f.dispatchEvent(new Event('tema'))});
 window.dispatchEvent(new CustomEvent('tema',{detail:t}))}
apply(get());
document.addEventListener('click',function(e){var b=e.target.closest('.tg button');if(!b)return;try{localStorage.setItem(K,b.dataset.t)}catch(x){}apply(b.dataset.t)});
// lightbox
var lb=document.getElementById('lb');if(!lb)return;var im=lb.querySelector('img'),cp=lb.querySelector('.cp'),list=[],i=0;
function show(){var el=list[i];im.src=el.dataset.full||el.src;im.alt=el.alt||'';cp.textContent=el.dataset.cap||el.alt||'';lb.classList.add('on')}
document.addEventListener('click',function(e){var el=e.target.closest('[data-zoom]');if(!el)return;var img=el.tagName==='IMG'?el:el.querySelector('img');
 var g=el.closest('[data-grupo]')||document;list=[].slice.call(g.querySelectorAll('[data-zoom]')).map(function(x){return x.tagName==='IMG'?x:x.querySelector('img')});i=list.indexOf(img);if(i<0){list=[img];i=0}show()});
function close(){lb.classList.remove('on')}function mv(d){i=(i+d+list.length)%list.length;show()}
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('x'))close();if(e.target.classList.contains('pv'))mv(-1);if(e.target.classList.contains('nx'))mv(1)});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')mv(-1);if(e.key==='ArrowRight')mv(1)});
// vídeos: só toca o que está visível
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){var v=x.target;if(x.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.35});document.querySelectorAll('video[data-auto]').forEach(function(v){io.observe(v)})}
// nav ativa
var links=[].slice.call(document.querySelectorAll('nav.m a[href^="#"]'));if(links.length&&'IntersectionObserver' in window){var o2=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+x.target.id)})})},{rootMargin:'-40% 0px -55% 0px'});links.forEach(function(l){var s=document.querySelector(l.getAttribute('href'));if(s)o2.observe(s)})}
})();
