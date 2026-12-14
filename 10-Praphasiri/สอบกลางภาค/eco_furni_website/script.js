const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'ปิดเมนู' : 'เปิดเมนู');
});

document.querySelectorAll('#navLinks a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('[data-product]').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('product').value = link.dataset.product;
  });
});

const form = document.getElementById('orderForm');
const feedback = document.getElementById('formFeedback');
form.addEventListener('submit', event => {
  event.preventDefault();
  feedback.textContent = '';
  feedback.classList.remove('error');
  const requiredFields = [...form.querySelectorAll('[required]')];
  let firstInvalid = null;
  requiredFields.forEach(field => {
    field.classList.remove('invalid');
    if (!field.checkValidity()) {
      field.classList.add('invalid');
      if (!firstInvalid) firstInvalid = field;
    }
  });
  const phone = document.getElementById('phone');
  if (phone.value && !/^0[0-9]{8,9}$/.test(phone.value.trim())) {
    phone.classList.add('invalid');
    firstInvalid = firstInvalid || phone;
  }
  if (firstInvalid) {
    feedback.textContent = 'กรุณาตรวจสอบข้อมูลที่จำเป็นให้ถูกต้องก่อนส่งแบบฟอร์ม';
    feedback.classList.add('error');
    firstInvalid.focus();
    return;
  }
  const name = document.getElementById('fullname').value.trim();
  const selected = document.getElementById('product').value;
  feedback.textContent = `ขอบคุณคุณ${name} ระบบได้รับข้อมูลเกี่ยวกับ “${selected}” เรียบร้อยแล้ว (ตัวอย่างการส่งแบบฟอร์ม)`;
  form.reset();
  form.querySelectorAll('.invalid').forEach(field => field.classList.remove('invalid'));
});

form.querySelectorAll('input, select').forEach(field => {
  field.addEventListener('input', () => field.classList.remove('invalid'));
  field.addEventListener('change', () => field.classList.remove('invalid'));
});
