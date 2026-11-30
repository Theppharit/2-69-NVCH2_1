// สร้าง Header / Footer ร่วมกันทุกหน้า (ไม่ต้องคัดลอกโค้ดซ้ำ)
(function () {
  const S = window.SITE, root = document.body.dataset.root || "";
  const link = h => root + h;
  const nav = S.menu.map(m => m.children
    ? `<li class="has-sub"><a href="#">${m.label} ▾</a><ul class="sub">${m.children.map(c => `<li><a href="${link(c.href)}">${c.label}</a></li>`).join("")}</ul></li>`
    : `<li><a href="${link(m.href)}">${m.label}</a></li>`).join("");
  document.getElementById("site-header").innerHTML = `
    <div class="container bar">
      <a class="logo" href="${link("index.html")}">${S.name}</a>
      <button class="burger" aria-label="เมนู">☰</button>
      <ul class="nav">${nav}</ul>
      <a class="btn btn-sm" href="${link("index.html")}#download">เล่นฟรี</a>
    </div>`;
  document.getElementById("site-footer").innerHTML = `
    <div class="container">
      <p><a href="#">นโยบายความเป็นส่วนตัว</a> · <a href="#">สำหรับผู้ปกครอง</a> · <a href="#">เงื่อนไขการให้บริการ</a></p>
      <p class="muted">© ${new Date().getFullYear()} ${S.name}. สงวนลิขสิทธิ์</p>
    </div>`;
})();
