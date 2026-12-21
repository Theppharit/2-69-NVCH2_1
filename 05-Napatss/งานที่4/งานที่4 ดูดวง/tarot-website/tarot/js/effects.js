// ดาวระยิบบนพื้นหลัง
for (let i = 0; i < 70; i++) {
  const s = document.createElement("span");
  const size = Math.random() * 2 + 1 + "px";
  s.className = "star";
  s.setAttribute("aria-hidden", "true");
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size};height:${size};animation-delay:-${Math.random() * 3}s`;
  document.body.append(s);
}

// แถบอักษรวิ่ง (แก้ข้อความได้ที่นี่)
const TICKER = "✦ เปิดไพ่ฟรี ✦ ความรัก ✦ การงาน ✦ การเงิน ✦ การเรียน ✦ สุขภาพ ✦ ตั้งใจถาม แล้วให้ไพ่ช่วยคิด ";
const bar = document.createElement("div");
bar.className = "ticker";
for (let i = 0; i < 2; i++) {
  const t = document.createElement("span");
  t.textContent = TICKER.repeat(3);
  if (i) t.setAttribute("aria-hidden", "true");
  bar.append(t);
}
document.querySelector("header").after(bar);

// ===== ชุดอลังการ =====
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
function add(cls, text = "") {
  const e = document.createElement("span");
  e.className = cls;
  e.textContent = text;
  e.setAttribute("aria-hidden", "true");
  document.body.append(e);
  return e;
}
// วงล้อจักรราศีด้านหลัง
const wheel = add("wheel");
[..."♈♉♊♋♌♍♎♏♐♑♒♓"].forEach((z, i) => {
  const s = document.createElement("i");
  s.textContent = z + "\uFE0E";
  s.style.transform = `rotate(${i * 30}deg)`;
  wheel.append(s);
});
// ประกายดาว
function spark(x, y, spread) {
  const p = add("spark", "✦");
  p.style.left = x + "px";
  p.style.top = y + "px";
  p.style.setProperty("--x", (Math.random() - .5) * spread + "px");
  p.style.setProperty("--y", (Math.random() - .5) * spread + "px");
  setTimeout(() => p.remove(), 900);
}
if (!calm) {
  for (let i = 0; i < 3; i++) {
    const m = add("meteor");
    m.style.left = 30 + i * 30 + "%";
    m.style.animationDelay = i * 2.7 + "s";
  }
  let last = 0;
  addEventListener("pointermove", e => {
    if (e.timeStamp - last < 60) return;
    last = e.timeStamp;
    spark(e.clientX, e.clientY, 50);
  });
  addEventListener("click", e => {
    const b = e.target.closest(".back, .btn");
    if (!b) return;
    const r = b.getBoundingClientRect();
    for (let i = 0; i < 28; i++) spark(r.x + r.width / 2, r.y + r.height / 2, 260);
  }, true);
}
