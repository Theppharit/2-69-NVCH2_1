// เมนูบนมือถือ
const burger = document.getElementById("burger");
burger.onclick = () => {
  const open = document.querySelector("header nav").classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
};
// แท็บหน้าแรก
document.querySelectorAll("[data-tab]").forEach(btn => btn.onclick = () => {
  document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("on", b === btn));
  document.querySelectorAll(".panel").forEach(p => p.hidden = p.id !== btn.dataset.tab);
});
// ฟอร์ม (ตัวอย่าง ยังไม่ส่งข้อมูลจริง)
const form = document.getElementById("apply");
if (form) form.onsubmit = e => {
  e.preventDefault();
  document.getElementById("result").textContent = "นี่คือเว็บตัวอย่าง ข้อมูลยังไม่ถูกส่ง";
};
