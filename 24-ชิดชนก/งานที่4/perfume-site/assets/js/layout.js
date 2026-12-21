// เมนูและท้ายเว็บ แก้ที่นี่ที่เดียว มีผลทุกหน้า
const root = document.body.dataset.root;
const menu = [['home','index.html','หน้าแรก'],['shop','pages/shop.html','สินค้า'],['news','pages/news.html','ข่าวสาร'],['contact','pages/contact.html','ติดต่อเรา'],['login','pages/login.html','เข้าสู่ระบบ']];
document.getElementById('header').innerHTML =
  `<a class="logo" href="${root}index.html">AURA NOIR</a>
   <button id="burger" aria-label="เปิดเมนู">☰</button>
   <nav id="nav">${menu.map(([id,url,t]) => `<a href="${root+url}" class="${id===document.body.dataset.page?'on':''}">${t}</a>`).join('')}</nav>
   <span class="btn cart">ตะกร้า <b id="count">0</b></span>`;
document.getElementById('footer').innerHTML = '<p class="logo">AURA NOIR</p><p>© 2026 เว็บตัวอย่างสำหรับงานออกแบบ</p>';
document.getElementById('burger').onclick = () => document.getElementById('nav').classList.toggle('open');

// สไลด์ด้านบนของหน้าย่อย กดกลับหน้าหลักได้
if (document.body.dataset.page !== 'home') {
  const items = [['กลับไปดูคอลเลกชันเด่น','#e8781a'],['ดูน้ำหอมขายดีที่หน้าหลัก','#e0527a'],['เลือกกลิ่นของคุณที่หน้าหลัก','#7a4bc2']];
  document.querySelector('main').insertAdjacentHTML('afterbegin', `<div class="mini"><div class="track">${items.map(([t,c]) => `<a href="${root}index.html" style="--c:${c}">${t}<span class="btn">ไปหน้าหลัก</span></a>`).join('')}</div><div class="minidots">${items.map((_,i) => `<button aria-label="สไลด์ ${i+1}"></button>`).join('')}</div></div>`);
  const track = document.querySelector('.mini .track'), dots = [...document.querySelectorAll('.minidots button')];
  let n = 0;
  const go = i => { n = i; track.style.transform = `translateX(-${i*100}%)`; dots.forEach((d,k) => d.classList.toggle('on', k===i)); };
  dots.forEach((d,i) => d.onclick = () => go(i));
  go(0);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => go((n+1) % items.length), 4500);
}
