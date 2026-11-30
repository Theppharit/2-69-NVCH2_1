// Inject shared header/footer so each page only holds its own content.
(function(){
  const root=document.body.dataset.root||"";           // "" for index, "../" for /pages
  const page=document.body.dataset.page||"";
  const links=[["home","ฟีเจอร์","index.html"],["templates","เทมเพลต","pages/templates.html"],["pricing","ราคา","pages/pricing.html"]];
  const nav=links.map(([k,t,h])=>`<a href="${root+h}" class="${k===page?"on":""}">${t}</a>`).join("");
  document.getElementById("site-header").innerHTML=`
  <header class="site"><div class="wrap">
    <a class="logo" href="${root}index.html">Cap<b>Cut</b> <small style="font-weight:400;color:var(--muted)">clone</small></a>
    <nav class="main" id="nav">${nav}</nav>
    <a class="btn" href="#">เข้าสู่ระบบ</a>
    <a class="btn primary" href="#">ลองใช้ฟรี</a>
    <button class="btn menu-btn" id="menu" aria-label="เมนู" aria-expanded="false">☰</button>
  </div></header>`;
  document.getElementById("site-footer").innerHTML=`
  <footer class="site"><div class="wrap">
    <div class="cols">
      <div><div class="logo">Cap<b>Cut</b></div><p style="margin-top:8px;max-width:32ch">เว็บไซต์ตัวอย่างเพื่อการเรียนรู้ ไม่ใช่เว็บไซต์ทางการ</p></div>
      <div><h4>ผลิตภัณฑ์</h4><a href="#">ตัดต่อวิดีโอ</a><a href="#">แอปมือถือ</a><a href="#">เดสก์ท็อป</a></div>
      <div><h4>ทรัพยากร</h4><a href="${root}pages/templates.html">เทมเพลต</a><a href="#">บล็อก</a><a href="#">ศูนย์ช่วยเหลือ</a></div>
      <div><h4>บริษัท</h4><a href="#">เกี่ยวกับเรา</a><a href="#">ร่วมงานกับเรา</a><a href="#">ติดต่อ</a></div>
    </div>
    <div class="copy">© 2026 CapCut Clone — โปรเจกต์สาธิต</div>
  </div></footer>`;
  const m=document.getElementById("menu"),n=document.getElementById("nav");
  m.addEventListener("click",()=>{const o=n.classList.toggle("open");m.setAttribute("aria-expanded",o)});
})();
