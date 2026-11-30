document.getElementById('menu')?.addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));
document.getElementById('search')?.addEventListener('submit',e=>{e.preventDefault();location.href=document.body.dataset.root+'pages/courses.html'});
document.getElementById('contact')?.addEventListener('submit',e=>{e.preventDefault();alert('ขอบคุณครับ/ค่ะ เราจะติดต่อกลับโดยเร็ว');e.target.reset()});
document.getElementById('y').textContent=new Date().getFullYear();
