(function(){
var root=document.documentElement,reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');

/* theme */
var btn=document.getElementById('theme');
function dark(){var t=root.getAttribute('data-theme');return t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches}
function label(){btn.textContent=dark()?'Light mode':'Dark mode'}
try{var s=localStorage.getItem('theme');if(s)root.setAttribute('data-theme',s)}catch(e){}
label();
btn.addEventListener('click',function(){var n=dark()?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}label()});

/* skills filter */
var tabs=document.querySelectorAll('.tab'),rows=document.querySelectorAll('#rows tr');
tabs.forEach(function(t){t.addEventListener('click',function(){
tabs.forEach(function(x){x.setAttribute('aria-pressed',x===t?'true':'false')});
var f=t.dataset.f,i=0;
rows.forEach(function(r){var show=(f==='all'||r.dataset.g.split(' ').indexOf(f)>-1);r.hidden=!show;r.classList.remove('in');
if(show){void r.offsetWidth;r.style.animationDelay=(i++*45)+'ms';r.classList.add('in')}})})});

/* the query types first, then the result rows appear */
var sheet=document.getElementById('sheet');
sheet.classList.add('run');
var dl=sheet.querySelectorAll('.r');dl.forEach(function(r,i){r.style.animationDelay=(2400+i*110)+'ms'});

/* photo: hides the initials once the image has loaded */
var ph=document.getElementById('ph'),img=document.getElementById('photo');
function ok(){ph.classList.add('has')}
img.addEventListener('load',ok);
if(img.complete&&img.naturalWidth)ok();

/* scroll reveal */
var rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window&&!reduce){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);count(e.target)}})},{threshold:.15});
rv.forEach(function(el){io.observe(el)});
}else{rv.forEach(function(el){el.classList.add('on')})}

/* count up numbers */
function count(scope){
if(reduce)return;
scope.querySelectorAll('[data-count]').forEach(function(el){
var end=parseFloat(el.dataset.count),dec=+el.dataset.dec||0,suf=el.dataset.suf||'',t0=null;
function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1200,1),e=1-Math.pow(1-p,3);el.textContent=(end*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(step)}
el.textContent=(0).toFixed(dec)+suf;requestAnimationFrame(step)})}

/* scroll progress + timeline draw + pointer glow + photo tilt */
var bar=document.getElementById('bar'),tl=document.getElementById('tl'),aura=document.querySelector('.aura');
function onScroll(){var h=document.documentElement.scrollHeight-window.innerHeight;bar.style.transform='scaleX('+(h>0?window.scrollY/h:0)+')';
if(tl&&!reduce){var r=tl.getBoundingClientRect(),p=(window.innerHeight*.8-r.top)/r.height;tl.style.setProperty('--p',Math.max(0,Math.min(1,p)))}}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(!reduce){
window.addEventListener('pointermove',function(e){aura.style.setProperty('--mx',e.clientX+'px');aura.style.setProperty('--my',e.clientY+'px')},{passive:true});
sheet.addEventListener('pointermove',function(e){var b=sheet.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;sheet.style.transform='rotateY('+(x*6)+'deg) rotateX('+(-y*6)+'deg)'});
sheet.addEventListener('pointerleave',function(){sheet.style.transform=''});
}

})();
