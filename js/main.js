const h=document.querySelector('header');
if(h){const onScroll=()=>{const s=scrollY>24;['bg-background/75','py-3','backdrop-blur-xl'].forEach(c=>h.classList.toggle(c,s));h.classList.toggle('border-transparent',!s);h.classList.toggle('py-5',!s)};onScroll();addEventListener('scroll',onScroll,{passive:true});}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:.2,transform:'translateY(36px)'},{opacity:1,transform:'none'}],{duration:800,easing:'cubic-bezier(.2,.7,.2,1)'});io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('main h2,main h3,main p,main figure,main article,main .x-card,main .x-photo,main .ag-feature,main .ag-image,footer>div>*').forEach(el=>io.observe(el));}
const slides=[...document.querySelectorAll('.h-slide')],dots=[...document.querySelectorAll('.h-dots button')];
if(slides.length){let n=0,timer;
const show=i=>{n=(i+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('on',k===n));dots.forEach((d,k)=>d.classList.toggle('on',k===n))};
const play=()=>{clearInterval(timer);timer=setInterval(()=>show(n+1),4000)};
dots.forEach((d,k)=>d.onclick=()=>{show(k);play()});
const hero=slides[0].parentElement;let x=0;
hero.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50){show(n+(dx<0?1:-1));play()}},{passive:true});
play();}
