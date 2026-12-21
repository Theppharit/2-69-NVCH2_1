// ===== พากันไป – สคริปต์หลัก: สร้างส่วนหัว/เมนูข้างร่วมกันทุกหน้า =====
(function () {
  const root = document.body.dataset.root || "";
  const page = document.body.dataset.page || "";
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem("rsdee_" + k)) ?? d; } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem("rsdee_" + k, JSON.stringify(v)); } catch (e) {} }
  };
  window.rsdee = { root, store };

  // ---------- ธีม ----------
  const applyTheme = t => document.documentElement.setAttribute("data-theme", t);
  applyTheme(store.get("theme", "light"));

  // ---------- เลย์เอาต์ ----------
  const nav = [
    ["home", "index.html", "🏠", "หน้าแรก"],
    ["explore", "pages/explore.html", "🔥", "กำลังฮิต"],
    ["channels", "pages/channels.html", "📺", "ช่องนักเดินทาง"],
    ["library", "pages/library.html", "📚", "คลังของฉัน"],
    ["about", "pages/about.html", "ℹ️", "เกี่ยวกับเรา"]
  ];
  const q = new URLSearchParams(location.search).get("q") || "";
  const header = `
  <header class="header">
    <button class="icon-btn" id="menuBtn" aria-label="เมนู">☰</button>
    <a class="logo" href="${root}index.html"><div class="logo-mark">▶</div><span class="t">พากันไป</span></a>
    <form class="search" action="${root}index.html" method="get">
      <input name="q" value="${q.replace(/"/g, "&quot;")}" placeholder="ค้นหาที่เที่ยว ช่อง หรือจังหวัด" aria-label="ค้นหา">
      <button type="submit" aria-label="ค้นหา">🔍</button>
    </form>
    <button class="icon-btn" id="themeBtn" aria-label="สลับธีม">🌓</button>
    <div class="avatar">ก</div>
  </header>
  <aside class="sidebar">
    ${nav.map(n => `<a class="nav-item ${n[0] === page ? "active" : ""}" href="${root}${n[1]}"><span class="ic">${n[2]}</span>${n[3]}</a>`).join("")}
    <div class="side-title">ช่องที่ติดตาม</div>
    ${CHANNELS.slice(0, 4).map(c => `<a class="nav-item" href="${root}pages/channels.html#${c.id}"><span class="ic">${c.emoji}</span>${c.name}</a>`).join("")}
    <div class="side-foot">© 2026 พากันไป — เว็บตัวอย่าง<br>ข้อมูลทั้งหมดเป็นเรื่องสมมติ</div>
  </aside>`;
  document.body.insertAdjacentHTML("afterbegin", header);

  const mobile = () => matchMedia("(max-width:820px)").matches;
  document.getElementById("menuBtn").onclick = () =>
    document.body.classList.toggle(mobile() ? "side-open" : "side-closed");
  document.getElementById("themeBtn").onclick = () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(t); store.set("theme", t);
  };

  // ---------- ตัวช่วยแสดงผล ----------
  window.toast = msg => {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1800);
  };
  const bg = h => `linear-gradient(135deg,hsl(${h} 85% 60%),hsl(${(h + 40) % 360} 85% 45%))`;
  window.bgFor = bg;
  window.cardHTML = v => {
    const c = getChannel(v.ch);
    return `<a class="card" href="${root}pages/watch.html?v=${v.id}">
      <div class="thumb" style="background:${bg(v.h)}">${v.emoji}<span class="dur">${v.dur}</span></div>
      <div class="meta"><div class="ch-ava" style="background:${c.color}">${c.emoji}</div>
        <div><h3>${v.title}</h3><p>${c.name}<br>ดู ${fmtViews(v.views)} ครั้ง • ${v.ago}</p></div></div></a>`;
  };
  window.renderGrid = (el, list) => {
    el.innerHTML = list.length ? list.map(cardHTML).join("") : `<div class="empty">ไม่พบรายการที่ตรงกับคำค้นหา 🍽️</div>`;
  };
})();
