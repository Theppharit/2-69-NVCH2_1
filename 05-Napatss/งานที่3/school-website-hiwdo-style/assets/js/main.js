// ธีมสว่าง/มืด (จำค่าไว้ในเบราว์เซอร์)
const root = document.documentElement;
try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch (e) {}
document.querySelector('.theme-btn')?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// เมนูมือถือ
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
menuBtn?.addEventListener('click', () => {
  menuBtn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

// คำถามที่พบบ่อย
document.querySelectorAll('.faq-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const open = btn.nextElementSibling.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
});

// ตรวจสอบฟอร์ม (ตัวอย่าง — ยังไม่ส่งข้อมูลจริง)
document.querySelectorAll('form[data-validate]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = form.parentElement.querySelector('.form-msg') || form.querySelector('.form-msg');
    const email = form.querySelector('input[type="email"]');
    const ok = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
    msg.className = 'form-msg ' + (ok ? 'ok' : 'err');
    msg.textContent = ok ? 'บันทึกแล้ว เราจะติดต่อกลับทางอีเมล' : 'กรุณากรอกอีเมลให้ถูกต้อง เช่น name@example.com';
    if (ok) form.reset();
  });
});
