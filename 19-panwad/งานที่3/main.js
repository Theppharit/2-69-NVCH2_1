// ===== ข้อมูลโรงเรียน: แก้ที่นี่ที่เดียว ทุกหน้าเปลี่ยนตาม =====
const SCHOOL = {
  name: 'โรงเรียนตัวอย่างวิทยา',
  phone: '02-000-0000',
  email: 'info@example-school.ac.th',
  address: '123 ถนนตัวอย่าง เขตตัวอย่าง กรุงเทพฯ 10000'
};
const PAGES = [
  ['index.html','หน้าแรก'],['about.html','เกี่ยวกับเรา'],
  ['news.html','ข่าวสาร'],['contact.html','ติดต่อ']
];

// Header / Footer ใส่ซ้ำทุกหน้าอัตโนมัติ
const here = location.pathname.split('/').pop() || 'index.html';
document.getElementById('site-header').innerHTML = `
<header class="site-header"><div class="wrap">
  <a class="brand" href="index.html"><i>✦</i>${SCHOOL.name}</a>
  <button class="menu-btn" aria-label="เปิดเมนู" aria-expanded="false">☰</button>
  <nav class="nav" aria-label="เมนูหลัก">
    ${PAGES.map(([h,t])=>`<a href="${h}" class="${h===here?'active':''}">${t}</a>`).join('')}
  </nav>
  <a class="btn" href="contact.html">สมัครเรียน</a>
</div></header>`;
document.getElementById('site-footer').innerHTML = `
<footer class="site-footer"><div class="wrap">
  <div class="foot">
    <div><h3>${SCHOOL.name}</h3><p>${SCHOOL.address}<br>โทร ${SCHOOL.phone}<br>${SCHOOL.email}</p></div>
    <div><h3>เมนู</h3>${PAGES.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</div>
    <div><h3>ติดตามเรา</h3><a href="#">Facebook</a><a href="#">YouTube</a><a href="#">LINE</a></div>
  </div>
  <p class="copy">© ${new Date().getFullYear()} ${SCHOOL.name}</p>
</div></footer>`;

// เมนูมือถือ
const btn = document.querySelector('.menu-btn'), nav = document.querySelector('.nav');
btn.addEventListener('click',()=>{
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded',open);
});

// ช่องค้นหา: กรองทางลัดและการ์ดที่มี data-s
const q = document.getElementById('q');
if(q){
  q.addEventListener('input',()=>{
    const v = q.value.trim().toLowerCase();
    document.querySelectorAll('[data-s]').forEach(el=>{
      el.classList.toggle('hide', !!v && !el.dataset.s.toLowerCase().includes(v));
    });
  });
  q.closest('form').addEventListener('submit',e=>e.preventDefault());
}
