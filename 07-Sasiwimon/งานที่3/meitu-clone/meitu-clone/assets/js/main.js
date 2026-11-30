// เมนูมือถือ
const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.nav ul');
if (menuBtn) menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

// แท็บ (ใช้ได้หลายชุดในหน้าเดียว)
document.querySelectorAll('[data-tabs]').forEach(group => {
  const tabs = group.querySelectorAll('.tab');
  const panels = group.querySelectorAll('.panel');
  tabs.forEach((tab, i) => tab.addEventListener('click', () => {
    tabs.forEach(t => t.setAttribute('aria-selected', t === tab));
    panels.forEach((p, j) => p.classList.toggle('show', i === j));
  }));
});

// ไฮไลต์เมนูหน้าปัจจุบัน
const here = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav ul a').forEach(a => {
  if (a.getAttribute('href') === here) a.classList.add('active');
});

// ปุ่ม "Try Now / Download" (เดโม่)
document.querySelectorAll('[data-demo]').forEach(el =>
  el.addEventListener('click', e => { e.preventDefault(); alert('นี่คือหน้าเดโม่แบบ Static — ใส่ลิงก์จริงภายหลังได้'); }));
