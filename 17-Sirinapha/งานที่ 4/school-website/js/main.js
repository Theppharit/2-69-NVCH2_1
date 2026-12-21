// เปิด/ปิดเมนูบนมือถือ
const menu = document.querySelector('#menu');
menu.addEventListener('click', () => {
  const open = document.querySelector('#nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});

// ค้นหาการ์ดในหน้าแรก
document.querySelector('#search')?.addEventListener('input', e => {
  const word = e.target.value.trim();
  let found = 0;
  document.querySelectorAll('[data-item]').forEach(card => {
    card.hidden = !card.textContent.includes(word);
    if (!card.hidden) found++;
  });
  document.querySelector('#empty').hidden = found > 0;
});

// ฟอร์มตัวอย่าง (ยังไม่ส่งข้อมูลจริง)
document.querySelector('#form')?.addEventListener('submit', e => {
  e.preventDefault();
  document.querySelector('#result').textContent = 'นี่เป็นหน้าตัวอย่าง ข้อความยังไม่ได้ถูกส่งค่ะ';
  e.target.reset();
});
