// Green Life Shop - JavaScript
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ปุ่มสั่งซื้อจะเลือกสินค้าในแบบฟอร์มให้อัตโนมัติ
document.querySelectorAll('.buy-button').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById('product').value = button.dataset.product;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
});

// ตรวจสอบข้อมูลและแสดงสรุปคำสั่งซื้อ (ตัวอย่าง Front-end ยังไม่ส่งเข้าร้านค้าจริง)
const prices = {
  'ถุงผ้ารักษ์โลก': 89,
  'แก้วน้ำรักษ์โลก': 159,
  'หลอดไม้ไผ่': 49
};

document.getElementById('orderForm').addEventListener('submit', (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const customerName = formData.get('name').trim();
  const selectedProduct = formData.get('product');
  const quantity = Number(formData.get('quantity'));
  const total = prices[selectedProduct] * quantity;

  document.getElementById('formMessage').textContent =
    `✓ รับข้อมูลคำสั่งซื้อทดลองแล้ว คุณ ${customerName} | ${selectedProduct} จำนวน ${quantity} ชิ้น | รวม ${total.toLocaleString('th-TH')} บาท (ยังไม่ได้ส่งคำสั่งซื้อไปยังร้านค้าจริง)`;

  form.reset();
});
