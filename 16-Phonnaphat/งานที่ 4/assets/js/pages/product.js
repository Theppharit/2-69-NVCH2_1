/* หน้ารายละเอียดสินค้า: อ่าน ?id= แล้วแสดงข้อมูล + สินค้าแนะนำ */
(function () {
  const all = getAllProducts();
  const id = Number(new URLSearchParams(location.search).get("id"));
  const p = all.find((x) => x.id === id) || all[0];
  document.title = p.title + " | ผ้าวน";

  const FAV_KEY = "phawon_favs";
  const getFavs = () => { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; } };
  const setFavs = (a) => { try { localStorage.setItem(FAV_KEY, JSON.stringify(a)); } catch (e) {} };

  const related = all.filter((x) => x.id !== p.id && (x.type === p.type || x.seller === p.seller)).concat(all.filter((x) => x.id !== p.id)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 8);

  document.getElementById("product").innerHTML = `
    <section>
      <div class="product__image"><img src="${garmentImage(p)}" alt="${esc(p.title)}"></div>
      <h1 class="product__title">${esc(p.title)}</h1>
      <p class="product__price">${baht(p.price)}${p.oldPrice ? `<s>${baht(p.oldPrice)}</s>` : ""}</p>
      <div class="product__actions">
        <button class="btn btn--primary" id="buyBtn">${icon("bag")}เพิ่มลงตะกร้า</button>
        <button class="btn" id="chatBtn">${icon("chat")}แชทกับผู้ขาย</button>
        <button class="btn fav" id="favBtn">${icon("heart")}<span>บันทึก</span></button>
      </div>
      <div class="seller">
        <div class="card__avatar" aria-hidden="true">${esc(p.seller.charAt(0))}</div>
        <div><p class="seller__name">${esc(p.seller)}</p><p class="seller__meta">${esc(p.loc)} · ลงขายเมื่อ ${esc(p.posted)}</p></div>
        <button class="btn" id="followBtn">ติดตามร้าน</button>
      </div>
      <div class="desc">
        <p>${esc(p.desc)}</p>
        <dl class="specs">
          <dt>หมวดหมู่</dt><dd>${CATEGORY_LABEL[p.type]}</dd>
          <dt>ไซซ์</dt><dd>${esc(p.size)}</dd>
          <dt>สภาพ</dt><dd>${esc(p.cond)}</dd>
          <dt>ส่งจาก</dt><dd>${esc(p.loc)}</dd>
        </dl>
      </div>
    </section>
    <aside class="related" aria-label="สินค้าแนะนำ">
      <h2>สินค้าที่คุณอาจสนใจ</h2>
      ${related.map((r) => `
        <a class="card mini" href="product.html?id=${r.id}">
          <div class="card__thumb"><img src="${garmentImage(r)}" alt="${esc(r.title)}" loading="lazy"></div>
          <div>
            <h3 class="card__title">${esc(r.title)}</h3>
            <p class="card__meta">${esc(r.seller)}</p>
            <p class="card__meta">ไซซ์ ${esc(r.size)} · ${esc(r.cond)}</p>
            <p class="price">${baht(r.price)}</p>
          </div>
        </a>`).join("")}
    </aside>`;

  const favBtn = document.getElementById("favBtn");
  const paintFav = () => {
    const on = getFavs().includes(p.id);
    favBtn.classList.toggle("is-on", on);
    favBtn.querySelector("span").textContent = on ? "บันทึกแล้ว" : "บันทึก";
  };
  favBtn.addEventListener("click", () => {
    const favs = getFavs();
    setFavs(favs.includes(p.id) ? favs.filter((x) => x !== p.id) : [...favs, p.id]);
    paintFav();
  });
  paintFav();

  document.getElementById("buyBtn").addEventListener("click", () => toast("เพิ่มลงตะกร้าแล้ว (เดโม)"));
  document.getElementById("chatBtn").addEventListener("click", () => toast("ระบบแชทจะเพิ่มในขั้นถัดไป"));
  document.getElementById("followBtn").addEventListener("click", (e) => {
    e.target.textContent = "กำลังติดตาม";
    toast("ติดตามร้านแล้ว");
  });
})();
