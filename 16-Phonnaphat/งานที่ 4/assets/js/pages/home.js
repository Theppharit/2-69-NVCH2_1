/* หน้าแรก: ชิปหมวดหมู่ + ค้นหา + แสดงกริดสินค้า */
(function () {
  const params = new URLSearchParams(location.search);
  const q = (params.get("q") || "").trim();
  let chip = params.get("chip") || "all";

  const CHIPS = [
    ["all", "ทั้งหมด"], ["tee", "เสื้อ"], ["pants", "กางเกง"], ["skirt", "กระโปรง"],
    ["dress", "เดรส"], ["jacket", "แจ็คเก็ต"], ["new", "มือหนึ่ง"], ["used", "มือสอง"], ["sale", "ลดราคา"]
  ];

  const chipsEl = document.getElementById("chips");
  const gridEl = document.getElementById("grid");
  document.querySelector(".search input").value = q;

  function matches(p) {
    if (q && !(p.title + p.seller + CATEGORY_LABEL[p.type]).toLowerCase().includes(q.toLowerCase())) return false;
    if (chip === "all") return true;
    if (chip === "new") return p.cond === "มือหนึ่ง";
    if (chip === "used") return p.cond === "มือสอง";
    if (chip === "sale") return !!p.oldPrice;
    return p.type === chip;
  }

  function renderChips() {
    chipsEl.innerHTML = CHIPS.map(([key, label]) =>
      `<button class="chip ${key === chip ? "is-active" : ""}" data-chip="${key}">${label}</button>`).join("");
  }

  function renderGrid() {
    const items = getAllProducts().filter(matches);
    if (!items.length) {
      gridEl.innerHTML = "";
      const empty = document.getElementById("empty");
      empty.hidden = false;
      empty.querySelector("p").textContent = q ? `ไม่พบสินค้าที่ตรงกับ “${q}”` : "ยังไม่มีสินค้าในหมวดนี้";
      return;
    }
    document.getElementById("empty").hidden = true;
    gridEl.innerHTML = items.map(productCard).join("");
  }

  chipsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-chip]");
    if (!btn) return;
    chip = btn.dataset.chip;
    renderChips();
    renderGrid();
  });

  renderChips();
  renderGrid();
})();
