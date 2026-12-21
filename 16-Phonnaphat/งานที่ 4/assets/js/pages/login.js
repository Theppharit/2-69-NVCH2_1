/* หน้าเข้าสู่ระบบ (เดโม: ยังไม่เชื่อมระบบสมาชิกจริง) */
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  toast("เข้าสู่ระบบสำเร็จ (เดโม)");
  setTimeout(() => { location.href = ROOT + "index.html"; }, 700);
});
