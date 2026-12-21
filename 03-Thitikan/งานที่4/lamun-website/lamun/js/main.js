// ส่วนหัวและท้ายเว็บ ใช้ร่วมกันทุกหน้า
const page = document.body.dataset.page;
const link = (file, key, text) =>
  `<a href="${file}" ${page === key ? 'aria-current="page"' : ""}>${text}</a>`;

document.getElementById("header").innerHTML = `
  <a class="logo" href="index.html">ละมุน</a>
  <nav>${link("index.html","home","หน้าแรก")}${link("products.html","products","สินค้า")}
  ${link("about.html","about","เกี่ยวกับเรา")}${link("contact.html","contact","ติดต่อ")}</nav>`;
document.getElementById("footer").textContent = "© 2026 ละมุน สกินแคร์ (เว็บไซต์ตัวอย่าง)";

// รายการสินค้า กรองตามหมวดและคำค้น
const grid = document.getElementById("products");
if (grid) {
  const params = new URLSearchParams(location.search);
  const query = (params.get("q") || "").trim().toLowerCase();
  const chips = document.querySelectorAll("[data-cat]");

  const show = (cat) => {
    const list = PRODUCTS
      .filter(p => cat === "all" || p.cat === cat)
      .filter(p => (p.name + p.note).toLowerCase().includes(query))
      .slice(0, Number(grid.dataset.limit) || PRODUCTS.length);
    grid.innerHTML = list.map(p => `
      <a class="card" href="product.html?id=${PRODUCTS.indexOf(p)}">
        <div class="shot" style="--c:${p.color}">${art(p)}</div>
        <h3>${p.name}</h3><p>${p.note}</p><strong>${p.price} บาท</strong>
      </a>`).join("") || "<p>ไม่พบสินค้า ลองใช้คำค้นอื่น หรือกดปุ่มทั้งหมด</p>";
    chips.forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === cat));
  };

  chips.forEach(b => b.onclick = () => show(b.dataset.cat));
  show(params.get("cat") || "all");
}

const box = document.getElementById("detail");
if (box) box.innerHTML = detail(PRODUCTS[new URLSearchParams(location.search).get("id")] || PRODUCTS[0]);

const form = document.getElementById("contact");
if (form) form.onsubmit = (e) => {
  e.preventDefault();
  document.getElementById("status").textContent = "นี่เป็นเว็บตัวอย่าง ข้อความยังไม่ถูกส่งจริง";
};
