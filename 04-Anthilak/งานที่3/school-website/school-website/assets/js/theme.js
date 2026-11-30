/* theme.js — ตั้งค่าโหมดสว่าง/มืดก่อนหน้าเว็บแสดงผล (กันจอกะพริบ) โหลดใน <head> */
(function () {
  var theme = "light";
  try {
    theme = localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", theme);
})();
