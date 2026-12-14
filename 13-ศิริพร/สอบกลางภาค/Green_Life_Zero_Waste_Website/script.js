const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

document.querySelectorAll('.order-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('product').value = button.dataset.product;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('name').focus({ preventScroll: true });
  });
});

const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  feedback.className = 'form-feedback';
  if (!form.checkValidity()) {
    form.reportValidity();
    feedback.textContent = 'กรุณาตรวจสอบข้อมูลให้ครบถ้วน โดยเฉพาะชื่อ อีเมล และเบอร์โทรศัพท์';
    feedback.classList.add('error');
    return;
  }
  const customer = document.getElementById('name').value.trim();
  const product = document.getElementById('product').value || 'สอบถามข้อมูลทั่วไป';
  feedback.textContent = `ขอบคุณคุณ${customer}! ระบบได้รับข้อมูลเกี่ยวกับ "${product}" แล้ว (ตัวอย่างเว็บไซต์นี้ยังไม่ได้เชื่อมต่อระบบส่งข้อมูลจริง)`;
  feedback.classList.add('success');
  form.reset();
});
