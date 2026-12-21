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

// ปุ่มเลือกสินค้า: เลือกสินค้าแล้วเลื่อนไปยังแบบฟอร์มสั่งซื้อ
document.querySelectorAll('.add-product').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('product').value = button.dataset.product;
    document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('fullName').focus({ preventScroll: true });
  });
});

const form = document.getElementById('orderForm');
const successMessage = document.getElementById('successMessage');

function showError(input, message) {
  const error = input.parentElement.querySelector('.error-message');
  input.classList.toggle('invalid', Boolean(message));
  if (error) error.textContent = message;
}

function validateField(input) {
  const value = input.value.trim();
  let message = '';

  if (input.required && !value) {
    message = 'กรุณากรอกข้อมูลนี้';
  } else if (input.name === 'fullName' && value.length < 2) {
    message = 'กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร';
  } else if (input.name === 'phone' && !/^0[0-9]{8,9}$/.test(value)) {
    message = 'กรุณากรอกเบอร์โทร 9–10 หลัก โดยขึ้นต้นด้วย 0';
  } else if (input.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    message = 'รูปแบบอีเมลไม่ถูกต้อง';
  } else if (input.name === 'address' && value.length < 8) {
    message = 'กรุณากรอกที่อยู่ให้ครบถ้วน';
  }

  showError(input, message);
  return !message;
}

form.querySelectorAll('input, select, textarea').forEach(input => {
  input.addEventListener('blur', () => validateField(input));
  input.addEventListener('input', () => {
    if (input.classList.contains('invalid')) validateField(input);
    successMessage.classList.remove('show');
  });
  input.addEventListener('change', () => validateField(input));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = [...form.querySelectorAll('input, select, textarea')];
  const valid = fields.map(validateField).every(Boolean);

  if (!valid) {
    const firstInvalid = form.querySelector('.invalid');
    if (firstInvalid) firstInvalid.focus();
    successMessage.classList.remove('show');
    return;
  }

  const name = document.getElementById('fullName').value.trim();
  const product = document.getElementById('product').value;
  successMessage.textContent = `ส่งคำสั่งซื้อเรียบร้อยแล้ว ขอบคุณคุณ${name} 💚 รายการสินค้า: ${product} (ระบบนี้เป็นแบบสาธิต ยังไม่มีการชำระเงินจริง)`;
  successMessage.classList.add('show');
  form.reset();
  form.querySelectorAll('.invalid').forEach(input => input.classList.remove('invalid'));
  form.querySelectorAll('.error-message').forEach(error => error.textContent = '');
  successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
