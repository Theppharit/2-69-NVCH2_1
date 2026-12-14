// เมนูแฮมเบอร์เกอร์สำหรับมือถือ
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// ปิดเมนูหลังจากเลือกหัวข้อ
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// เลือกเมนูจากการ์ดแล้วเลื่อนไปยังแบบฟอร์ม
function selectMenu(menuName) {
  document.getElementById("food").value = menuName;
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

// ตรวจสอบและแสดงผลการจอง (ตัวอย่างฝั่งหน้าเว็บ ยังไม่บันทึกลงฐานข้อมูล)
const form = document.getElementById("bookingForm");
form.addEventListener("submit", event => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const food = document.getElementById("food").value;
  const quantity = Number(document.getElementById("quantity").value);

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("กรุณากรอกเบอร์โทรศัพท์ 10 หลัก");
    return;
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    alert("กรุณาระบุจำนวน 1–20 รายการ");
    return;
  }

  const result = document.getElementById("result");
  result.textContent = `จองสำเร็จ! ขอบคุณคุณ ${name} เมนู ${food} จำนวน ${quantity} รายการ เราจะติดต่อกลับที่ ${phone} หรือ ${email}`;
  form.reset();
});
