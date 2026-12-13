
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$$('.chips button').forEach(b=>b.onclick=()=>{$$('.chips button').forEach(x=>x.setAttribute('aria-pressed',x==b));$$('[data-cat]').forEach(c=>c.hidden=b.dataset.f!='all'&&c.dataset.cat!=b.dataset.f)});
const box=$('dialog');$$('.gal button').forEach(b=>b.onclick=()=>{box.querySelector('img').src=b.querySelector('img').src;box.querySelector('img').alt=b.querySelector('img').alt;box.showModal()});if(box)box.onclick=()=>box.close();
const f=$('form');if(f){const n=new URLSearchParams(location.search).get('need');if(n)f.note.value=n;f.onsubmit=e=>{e.preventDefault();location.href='https://wa.me/919712252276?text='+encodeURIComponent(`Hello Pure Smile, I'd like an appointment.\nName: ${f.who.value}\nFor: ${f.patient.value}\nPreferred date: ${f.date.value}\nConcern: ${f.note.value}`)}}

const still=matchMedia('(prefers-reduced-motion:reduce)').matches,v=$('video');
if(v&&!still)v.play().catch(()=>{})
if(!still&&'IntersectionObserver' in window){const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.replace('wait','go');io.unobserve(e.target)}}));$$('section:not(.hero,.film) h2,.lead,.list a,.card,.split>*,.gal button').forEach((e,i)=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('wait');e.style.animationDelay=i%3*.08+'s';io.observe(e)}})}
