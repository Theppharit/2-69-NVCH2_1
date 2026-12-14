// เปิด-ปิดเมนูแฮมเบอร์เกอร์บนมือถือ
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mainNav = document.getElementById('mainNav');
hamburgerBtn.addEventListener('click', () => {
  mainNav.classList.toggle('active');
});

// ปิดเมนูอัตโนมัติเมื่อกดลิงก์บนมือถือ
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => mainNav.classList.remove('active'));
});

// กดปุ่ม "นัดรับ" จากการ์ดแล้วเลือกประเภทขยะให้ในฟอร์มอัตโนมัติ
document.querySelectorAll('.choose-waste').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.getElementById('wasteType').value = btn.dataset.waste;
    document.getElementById('pickup').scrollIntoView({ behavior: 'smooth' });
  });
});

// ตั้งค่าวันที่ขั้นต่ำเป็นวันนี้
const dateInput = document.getElementById('pickupDate');
dateInput.min = new Date().toISOString().split('T')[0];

// ตรวจสอบข้อมูลฟอร์ม (Form Validation) และแสดงผลสรุป
const pickupForm = document.getElementById('pickupForm');
pickupForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('customerName').value.trim();
  const email = document.getElementById('customerEmail').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const waste = document.getElementById('wasteType').value;
  const date = document.getElementById('pickupDate').value;
  const address = document.getElementById('addressNote').value.trim();

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneValid = /^0\d{8,9}$/.test(phone.replace(/[-\s]/g, ''));

  document.getElementById('errName').textContent = name ? '' : 'กรุณากรอกชื่อ-นามสกุล';
  document.getElementById('errEmail').textContent = emailValid ? '' : 'กรุณากรอกอีเมลให้ถูกต้อง';
  document.getElementById('errPhone').textContent = phoneValid ? '' : 'กรุณากรอกเบอร์โทรศัพท์ 9-10 หลัก';
  document.getElementById('errWaste').textContent = waste ? '' : 'กรุณาเลือกประเภทขยะรีไซเคิล';
  document.getElementById('errDate').textContent = date ? '' : 'กรุณาเลือกวันที่นัดรับ';
  document.getElementById('errAddress').textContent = address ? '' : 'กรุณากรอกที่อยู่และน้ำหนักโดยประมาณ';

  const successBox = document.getElementById('successBox');
  if (name && emailValid && phoneValid && waste && date && address) {
    successBox.style.display = 'block';
    successBox.innerHTML = `
      <strong>บันทึกการนัดรับขยะสำเร็จ!</strong><br>
      ผู้ติดต่อ: ${name} (${phone})<br>
      ประเภทขยะ: ${waste} | วันที่นัดรับ: ${date}<br>
      สถานที่/หมายเหตุ: ${address}
    `;
    pickupForm.reset();
  } else {
    successBox.style.display = 'none';
  }
});
