/* ส่วนที่ใช้ร่วมทุกหน้า: แถบบน, เมนูซ้าย, รูปเสื้อผ้า (SVG), การ์ดสินค้า, toast */
const ROOT = document.body.dataset.root || "";
const ACTIVE = document.body.dataset.active || "";

const ICONS = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  home: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>',
  heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  store: '<path d="M4 9l1-5h14l1 5"/><path d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9"/><path d="M5 12v8h14v-8"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>'
};
const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/* ---------- แถบบน + เมนูซ้าย ---------- */
function renderShell() {
  document.getElementById("app-header").innerHTML = `
    <header class="topbar">
      <div class="topbar__left">
        <button class="icon-btn" id="menuBtn" aria-label="เปิด/ปิดเมนู">${icon("menu")}</button>
        <a class="logo" href="${ROOT}index.html" aria-label="ผ้าวน หน้าแรก">ผ้าวน</a>
      </div>
      <form class="search" action="${ROOT}index.html" role="search">
        <input name="q" type="search" placeholder="ค้นหาเสื้อผ้า ร้านค้า" aria-label="ค้นหา">
        <button type="submit" aria-label="ค้นหา">${icon("search")}</button>
      </form>
      <div class="topbar__right">
        <a class="btn" href="${ROOT}pages/sell.html">${icon("plus")}<span class="btn__label">ลงขาย</span></a>
        <button class="icon-btn" aria-label="การแจ้งเตือน">${icon("bell")}</button>
        <a class="avatar" href="${ROOT}pages/login.html" aria-label="บัญชีของฉัน">ก</a>
      </div>
    </header>`;

  const link = (key, ic, label, href) =>
    `<a class="side-link ${ACTIVE === key ? "is-active" : ""}" href="${href}">${icon(ic)}<span>${label}</span></a>`;

  document.getElementById("app-sidebar").innerHTML = `
    <nav class="sidebar" aria-label="เมนูหลัก">
      <div class="sidebar__group">
        ${link("home", "home", "หน้าแรก", ROOT + "index.html")}
        ${link("sale", "tag", "ลดราคา", ROOT + "index.html?chip=sale")}
        ${link("sell", "store", "ลงขาย", ROOT + "pages/sell.html")}
      </div>
      <div class="sidebar__group">
        <h2 class="sidebar__title">ของฉัน</h2>
        ${link("fav", "heart", "รายการโปรด", "#")}
        ${link("cart", "bag", "ตะกร้า", "#")}
        ${link("login", "user", "เข้าสู่ระบบ", ROOT + "pages/login.html")}
      </div>
    </nav>
    <div class="backdrop" id="backdrop"></div>`;

  const isMobile = () => window.matchMedia("(max-width: 900px)").matches;
  document.getElementById("menuBtn").addEventListener("click", () =>
    document.body.classList.toggle(isMobile() ? "sidebar-open" : "sidebar-mini"));
  document.getElementById("backdrop").addEventListener("click", () =>
    document.body.classList.remove("sidebar-open"));
}

/* ---------- รูปสินค้า: วาดเป็น SVG (ใช้แทนรูปจริงไปก่อน) ---------- */
const SHAPES = {
  tee: "M30 22 L42 18 Q50 26 58 18 L70 22 L88 40 L78 52 L70 46 L70 104 L30 104 L30 46 L22 52 L12 40 Z",
  pants: "M32 18 L68 18 L74 108 L54 108 L50 52 L46 108 L26 108 Z",
  skirt: "M34 28 L66 28 L82 104 L18 104 Z",
  dress: "M38 16 L46 16 Q50 26 54 16 L62 16 L66 50 L84 108 L16 108 L34 50 Z",
  jacket: "M30 22 L42 18 Q50 28 58 18 L70 22 L90 42 L80 100 L70 100 L70 104 L30 104 L30 100 L20 100 L10 42 Z"
};
const SHAPE_EXTRA = {
  jacket: "<path d='M50 28 V104' stroke='rgba(0,0,0,.25)' stroke-width='1.2' fill='none'/>",
  dress: "<path d='M34 50 H66' stroke='rgba(0,0,0,.2)' stroke-width='1.2' fill='none'/>",
  pants: "<path d='M32 26 H68' stroke='rgba(0,0,0,.2)' stroke-width='1.2' fill='none'/>"
};
function garmentImage(p) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 125'>` +
    `<rect width='100' height='125' fill='${p.bg}'/>` +
    `<g transform='translate(0,6)'><path d='${SHAPES[p.type]}' fill='${p.color}' stroke='rgba(0,0,0,.2)' stroke-width='1' stroke-linejoin='round'/>${SHAPE_EXTRA[p.type] || ""}</g></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

/* ---------- การ์ดสินค้า ---------- */
function productCard(p) {
  const href = `${ROOT}pages/product.html?id=${p.id}`;
  return `
    <a class="card" href="${href}">
      <div class="card__thumb">
        <img src="${garmentImage(p)}" alt="${esc(p.title)}" loading="lazy">
        ${p.oldPrice ? '<span class="badge badge--sale">ลดราคา</span>' : ""}
        <span class="badge">${esc(p.cond)}</span>
      </div>
      <div class="card__body">
        <div class="card__avatar" aria-hidden="true">${esc(p.seller.charAt(0))}</div>
        <div>
          <h3 class="card__title">${esc(p.title)}</h3>
          <p class="card__meta">${esc(p.seller)}</p>
          <p class="card__meta">ไซซ์ ${esc(p.size)} · ${esc(p.loc)} · ${esc(p.posted)}</p>
          <p class="price">${baht(p.price)}${p.oldPrice ? `<s>${baht(p.oldPrice)}</s>` : ""}</p>
        </div>
      </div>
    </a>`;
}

/* ---------- toast ---------- */
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("is-show"), 2400);
}

renderShell();
