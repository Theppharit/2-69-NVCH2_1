document.querySelector('.menu')?.addEventListener('click',()=>document.querySelector('nav ul').classList.toggle('open'));
document.querySelector('.search')?.addEventListener('submit',e=>{e.preventDefault();location.href='courses.html?q='+encodeURIComponent(e.target.q.value)});
const tabs=document.querySelectorAll('.tabs button'),cards=document.querySelectorAll('[data-lv]');
tabs.forEach(b=>b.addEventListener('click',()=>{tabs.forEach(x=>x.classList.remove('on'));b.classList.add('on');cards.forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.lv!==b.dataset.f)}));
const q=new URLSearchParams(location.search).get('q');
if(q)cards.forEach(c=>c.hidden=!c.textContent.includes(q));
document.querySelector('#contact')?.addEventListener('submit',e=>{e.preventDefault();alert('ขอบคุณค่ะ เราจะติดต่อกลับโดยเร็ว');e.target.reset()});
