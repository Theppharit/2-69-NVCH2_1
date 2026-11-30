document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, err = document.getElementById("err");
  if (!/^\S+@\S+\.\S+$/.test(f.email.value.trim())) return err.textContent = "รูปแบบอีเมลไม่ถูกต้อง";
  if (f.password.value.length < 6) return err.textContent = "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร";
  err.textContent = "";
  location.href = "index.html"; // จำลองการเข้าสู่ระบบสำเร็จ
});
