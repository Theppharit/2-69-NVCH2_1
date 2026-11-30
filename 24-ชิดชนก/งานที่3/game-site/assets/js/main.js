const S = window.SITE;

// เมนูมือถือ + เงาของ header ตอนเลื่อน
document.querySelector(".burger").addEventListener("click", () => document.querySelector(".nav").classList.toggle("open"));
addEventListener("scroll", () => document.getElementById("site-header").classList.toggle("scrolled", scrollY > 20));

// แสดงข่าวหน้าแรก / หน้าข่าว
const newsEl = document.getElementById("news-list");
if (newsEl) {
  const limit = +newsEl.dataset.limit || S.news.length;
  newsEl.innerHTML = S.news.slice(0, limit).map(n => `
    <a class="card news" href="#"><div class="thumb"></div>
      <div class="body"><span class="tag">${n.tag}</span><time>${n.date}</time><h3>${n.title}</h3></div></a>`).join("");
}

// แสดงการ์ดตามข้อมูล (ตัวละคร/อาวุธ/คู่หู/แผนที่)
const gridEl = document.getElementById("card-grid");
if (gridEl) {
  gridEl.innerHTML = (S[gridEl.dataset.key] || []).map((c, i) => `
    <div class="card item"><div class="thumb" style="--h:${(i * 47) % 360}"></div>
      <div class="body"><h3>${c.name}</h3><p>${c.desc}</p></div></div>`).join("");
}

// สลับแท็บ (หน้าแรก: เกมหลัก / MAX)
document.querySelectorAll(".tabs button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".tabs button, .tab-pane").forEach(e => e.classList.remove("active"));
  b.classList.add("active"); document.getElementById(b.dataset.tab).classList.add("active");
}));
