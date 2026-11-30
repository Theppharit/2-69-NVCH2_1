/* ==========================================================
   main.js — สร้าง Header / Sidebar / Footer ที่ใช้ร่วมกันทุกหน้า
   พร้อมระบบค้นหา, ตัวกรอง, แท็บ, Modal, ฟอร์มตัวอย่าง
   ต้องโหลดหลัง data.js  (ไม่ใช้ ES Modules จึงเปิดไฟล์ตรง ๆ ได้)
   ========================================================== */
(function () {
  "use strict";

  var S = window.SCHOOL || {};
  var NEWS = window.SCHOOL_NEWS || [];
  var GALLERY = window.SCHOOL_GALLERY || [];
  var body = document.body;
  var root = body.getAttribute("data-root") || "";   // "" = หน้าแรก, "../" = โฟลเดอร์ pages/
  var page = body.getAttribute("data-page") || "";

  var CATS = { news: "ข่าวประชาสัมพันธ์", academic: "วิชาการ", activity: "กิจกรรม", sport: "กีฬา" };

  /* ---------- ไอคอน (Material Icons paths) ---------- */
  var ICONS = {
    menu: "M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z",
    search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
    home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
    school: "M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z",
    book: "M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z",
    news: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z",
    photos: "M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4 2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z",
    edit: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
    call: "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
    event: "M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z",
    help: "M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z",
    pin: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z",
    moon: "M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.39 5.39 0 0 1-4.4 2.26 5.4 5.4 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z",
    sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM2 13h2a1 1 0 1 0 0-2H2a1 1 0 1 0 0 2zm18 0h2a1 1 0 1 0 0-2h-2a1 1 0 1 0 0 2zM11 2v2a1 1 0 1 0 2 0V2a1 1 0 1 0-2 0zm0 18v2a1 1 0 1 0 2 0v-2a1 1 0 1 0-2 0zM5.99 4.58a1 1 0 1 0-1.41 1.41l1.06 1.06a1 1 0 1 0 1.41-1.41L5.99 4.58zm12.37 12.37a1 1 0 1 0-1.41 1.41l1.06 1.06a1 1 0 1 0 1.41-1.41l-1.06-1.06zm1.06-10.96a1 1 0 1 0-1.41-1.41l-1.06 1.06a1 1 0 1 0 1.41 1.41l1.06-1.06zM7.05 18.36a1 1 0 1 0-1.41-1.41l-1.06 1.06a1 1 0 1 0 1.41 1.41l1.06-1.06z",
    close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
  };

  /* ---------- เมนูหลัก (เพิ่ม/ลบหน้าได้ที่นี่ที่เดียว) ---------- */
  var NAV = [
    { id: "home",       label: "หน้าแรก",           icon: "home",   href: "index.html" },
    { id: "about",      label: "เกี่ยวกับโรงเรียน",  icon: "school", href: "pages/about.html" },
    { id: "academics",  label: "หลักสูตรการเรียน",   icon: "book",   href: "pages/academics.html" },
    { id: "news",       label: "ข่าวและกิจกรรม",    icon: "news",   href: "pages/news.html" },
    { id: "gallery",    label: "แกลเลอรี",          icon: "photos", href: "pages/gallery.html" },
    { id: "admissions", label: "รับสมัครนักเรียน",   icon: "edit",   href: "pages/admissions.html" },
    { id: "contact",    label: "ติดต่อเรา",         icon: "call",   href: "pages/contact.html" }
  ];
  var QUICK = [
    { label: "กำหนดการรับสมัคร", icon: "event", href: "pages/admissions.html#dates" },
    { label: "คำถามที่พบบ่อย",  icon: "help",  href: "pages/admissions.html#faq" },
    { label: "แผนที่โรงเรียน",   icon: "pin",   href: "pages/contact.html#map" }
  ];

  /* ---------- ฟังก์ชันช่วย ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function url(p) { return root + p; }
  function icon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + ICONS[name] + '"/></svg>';
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Header ---------- */
  function renderHeader() {
    var h = $("#site-header");
    if (!h) return;
    h.className = "site-header";
    h.innerHTML =
      '<button class="icon-btn" id="menu-btn" type="button" aria-label="เปิด/ปิดเมนู">' + icon("menu") + "</button>" +
      '<a class="brand" href="' + url("index.html") + '">' +
        '<img src="' + url("assets/img/logo.svg") + '" alt="" width="34" height="34">' +
        '<span class="brand-name">' + esc(S.name) + "</span></a>" +
      '<form class="search" id="search-form" role="search">' +
        '<input type="search" id="search-input" placeholder="ค้นหาข่าว กิจกรรม ประกาศ…" aria-label="ค้นหา" autocomplete="off">' +
        '<button type="submit" aria-label="ค้นหา">' + icon("search") + "</button></form>" +
      '<div class="header-actions">' +
        '<button class="icon-btn" id="theme-btn" type="button" aria-label="สลับโหมดสว่าง/มืด"></button>' +
        '<a class="btn btn-primary btn-sm" href="' + url("pages/admissions.html") + '">สมัครเรียน</a></div>';
  }

  /* ---------- Sidebar ---------- */
  function renderSidebar() {
    var s = $("#site-sidebar");
    if (!s) return;
    s.className = "sidebar";
    var html = NAV.map(function (n) {
      return '<a class="nav-link"' + (n.id === page ? ' aria-current="page"' : "") +
        ' href="' + url(n.href) + '">' + icon(n.icon) + "<span>" + esc(n.label) + "</span></a>";
    }).join("");
    html += '<div class="nav-sep"></div><div class="nav-title nav-extra">ลิงก์ด่วน</div>';
    html += QUICK.map(function (n) {
      return '<a class="nav-link nav-extra" href="' + url(n.href) + '">' + icon(n.icon) + "<span>" + esc(n.label) + "</span></a>";
    }).join("");
    s.innerHTML = html;
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    var f = $("#site-footer");
    if (!f) return;
    f.className = "site-footer";
    var year = new Date().getFullYear() + 543;
    f.innerHTML =
      '<div class="container footer-grid">' +
        '<div><div class="brand"><img src="' + url("assets/img/logo.svg") + '" alt="" width="34" height="34">' + esc(S.name) + "</div>" +
          '<p class="meta" style="margin-top:8px">' + esc(S.motto) + "</p></div>" +
        '<div><h4>เมนู</h4><ul>' + NAV.map(function (n) {
          return '<li><a href="' + url(n.href) + '">' + esc(n.label) + "</a></li>";
        }).join("") + "</ul></div>" +
        '<div><h4>ติดต่อโรงเรียน</h4><ul><li>' + esc(S.address) + "</li><li>โทร " + esc(S.phone) +
          "</li><li>" + esc(S.email) + "</li><li>" + esc(S.hours) + "</li></ul></div>" +
      "</div>" +
      '<div class="container footer-bottom">© ' + year + " " + esc(S.name) + " · สงวนลิขสิทธิ์</div>";
  }

  /* ---------- Sidebar toggle / Theme ---------- */
  function initSidebar() {
    var btn = $("#menu-btn"), scrim = $("#scrim");
    if (!btn) return;
    var mq = window.matchMedia("(max-width: 1024px)");
    try { if (!mq.matches && localStorage.getItem("sidebar") === "mini") body.classList.add("sidebar-mini"); } catch (e) {}
    btn.addEventListener("click", function () {
      if (mq.matches) {
        body.classList.toggle("sidebar-open");
      } else {
        var mini = body.classList.toggle("sidebar-mini");
        try { localStorage.setItem("sidebar", mini ? "mini" : "full"); } catch (e) {}
      }
    });
    if (scrim) scrim.addEventListener("click", function () { body.classList.remove("sidebar-open"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") body.classList.remove("sidebar-open"); });
  }

  function initTheme() {
    var btn = $("#theme-btn");
    if (!btn) return;
    function paint() {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      btn.innerHTML = icon(dark ? "sun" : "moon");
    }
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      paint();
    });
    paint();
  }

  /* ---------- การ์ดข่าว (แบบ YouTube) ---------- */
  function thumbInner(item) {
    return item.img
      ? '<img src="' + esc(url(item.img)) + '" alt="" loading="lazy">'
      : '<span class="emoji" aria-hidden="true">' + item.emoji + "</span>";
  }

  function cardHTML(n) {
    return '<article class="card" data-cat="' + esc(n.cat) + '" data-search="' +
      esc((n.title + " " + n.summary + " " + (CATS[n.cat] || "")).toLowerCase()) + '">' +
      '<a class="thumb ' + esc(n.grad || "g1") + '" href="#' + esc(n.id) + '" data-open="' + esc(n.id) + '" aria-label="' + esc(n.title) + '">' +
        thumbInner(n) +
        '<span class="badge">' + esc(CATS[n.cat] || "") + "</span>" +
        (n.duration ? '<span class="duration">' + esc(n.duration) + "</span>" : "") +
      "</a>" +
      '<div class="card-body"><img class="avatar" src="' + url("assets/img/logo.svg") + '" alt="" width="36" height="36"><div>' +
        '<h3><a href="#' + esc(n.id) + '" data-open="' + esc(n.id) + '">' + esc(n.title) + "</a></h3>" +
        '<p class="meta">' + esc(n.by) + "<br>" + esc(n.date) + "</p></div></div></article>";
  }

  function renderLists() {
    $$("[data-render='news']").forEach(function (el) {
      var limit = parseInt(el.getAttribute("data-limit"), 10) || NEWS.length;
      el.innerHTML = NEWS.slice(0, limit).map(cardHTML).join("");
    });
    $$("[data-render='gallery']").forEach(function (el) {
      el.innerHTML = GALLERY.map(function (g, i) {
        return '<button type="button" class="tile ' + esc(g.grad) + (g.size ? " " + esc(g.size) : "") +
          '" data-gopen="' + i + '" aria-label="' + esc(g.title) + '">' + thumbInner(g) +
          '<span class="tile-cap">' + esc(g.title) + "</span></button>";
      }).join("");
    });
  }

  /* ---------- ค้นหา + ตัวกรองหมวดหมู่ ---------- */
  var state = { cat: "all", q: "" };

  function applyFilter() {
    var cards = $$(".grid .card[data-cat]");
    if (!cards.length) return;
    var shown = 0;
    cards.forEach(function (c) {
      var okCat = state.cat === "all" || c.getAttribute("data-cat") === state.cat;
      var okQ = !state.q || c.getAttribute("data-search").indexOf(state.q) > -1;
      c.hidden = !(okCat && okQ);
      if (!c.hidden) shown++;
    });
    var empty = $("#empty");
    if (empty) empty.hidden = shown > 0;
  }

  function initSearch() {
    var form = $("#search-form"), input = $("#search-input");
    if (!form || !input) return;
    var hasGrid = !!$(".grid .card");
    var q0 = new URLSearchParams(window.location.search).get("q");
    if (q0) { input.value = q0; state.q = q0.trim().toLowerCase(); }

    input.addEventListener("input", function () {
      if (hasGrid) { state.q = input.value.trim().toLowerCase(); applyFilter(); }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (hasGrid) { state.q = q.toLowerCase(); applyFilter(); }
      else if (q) { window.location.href = url("pages/news.html") + "?q=" + encodeURIComponent(q); }
    });
  }

  function initChips() {
    $$("[data-chips]").forEach(function (wrap) {
      var chips = $$(".chip", wrap);
      chips.forEach(function (chip) {
        chip.addEventListener("click", function () {
          chips.forEach(function (c) { c.classList.toggle("is-active", c === chip); });
          state.cat = chip.getAttribute("data-cat") || "all";
          applyFilter();
        });
      });
    });
  }

  /* ---------- Modal (รายละเอียดข่าว / ภาพแกลเลอรี) ---------- */
  var dlg;
  function ensureModal() {
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.className = "modal";
    dlg.innerHTML =
      '<div class="modal-media" id="modal-media"></div>' +
      '<div class="modal-body">' +
        '<button class="icon-btn modal-close" type="button" aria-label="ปิด">' + icon("close") + "</button>" +
        '<p class="meta" id="modal-meta"></p><h2 id="modal-title"></h2><p id="modal-text"></p></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.closest(".modal-close")) dlg.close();
    });
    return dlg;
  }

  function openModal(o) {
    var d = ensureModal();
    var media = $("#modal-media", d);
    media.className = "modal-media " + (o.grad || "g1");
    media.innerHTML = o.img ? '<img src="' + esc(url(o.img)) + '" alt="">' : "<span>" + o.emoji + "</span>";
    $("#modal-meta", d).textContent = o.meta || "";
    $("#modal-title", d).textContent = o.title || "";
    $("#modal-text", d).textContent = o.text || "";
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }

  function initModals() {
    document.addEventListener("click", function (e) {
      var n = e.target.closest("[data-open]");
      if (n) {
        e.preventDefault();
        var id = n.getAttribute("data-open");
        var item = NEWS.filter(function (x) { return x.id === id; })[0];
        if (item) openModal({
          grad: item.grad, emoji: item.emoji, img: item.img, title: item.title, text: item.summary,
          meta: (CATS[item.cat] || "") + " · " + item.by + " · " + item.date
        });
        return;
      }
      var g = e.target.closest("[data-gopen]");
      if (g) {
        var it = GALLERY[parseInt(g.getAttribute("data-gopen"), 10)];
        if (it) openModal({ grad: it.grad, emoji: it.emoji, img: it.img, title: it.title, text: it.caption, meta: "แกลเลอรี" });
      }
    });
  }

  /* ---------- แท็บ ---------- */
  function initTabs() {
    $$("[data-tabs]").forEach(function (wrap) {
      var tabs = $$("[role='tab']", wrap), panels = $$("[role='tabpanel']", wrap);
      function select(id) {
        tabs.forEach(function (t) {
          var on = t.getAttribute("aria-controls") === id;
          t.setAttribute("aria-selected", on ? "true" : "false");
          t.tabIndex = on ? 0 : -1;
        });
        panels.forEach(function (p) { p.hidden = p.id !== id; });
      }
      tabs.forEach(function (t) {
        t.addEventListener("click", function () { select(t.getAttribute("aria-controls")); });
      });
    });
  }

  /* ---------- ฟอร์มติดต่อ (ตัวอย่าง: ยังไม่ส่งข้อมูลไปที่ใด) ---------- */
  function initForms() {
    $$("form[data-demo-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var note = $(".form-note", form);
        if (note) note.hidden = false;
        form.reset();
      });
    });
  }

  /* ---------- เริ่มทำงาน ---------- */
  renderHeader();
  renderSidebar();
  renderFooter();
  renderLists();
  initSidebar();
  initTheme();
  initChips();
  initSearch();
  initModals();
  initTabs();
  initForms();
  applyFilter();
})();
