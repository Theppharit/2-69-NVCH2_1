const $=(s,r=document)=>r.querySelector(s);
const fmt=n=>n>=1000?(n/1000).toFixed(1)+"K":n;
const grad=h=>`linear-gradient(135deg,hsl(${h} 60% 32%),hsl(${(h+60)%360} 55% 18%))`;
const avatar=c=>`<i class="avatar" style="background:${grad(c.hue)}"></i>`;
function renderLayout(active){
  document.body.insertAdjacentHTML("afterbegin",`
  <header class="topbar"><a class="logo" href="index.html">STREAMHUB</a>
    <input class="search" placeholder="ค้นหาช่องหรือหมวดหมู่" aria-label="ค้นหา">
    <button class="btn">เข้าสู่ระบบ</button><button class="btn primary">สมัครสมาชิก</button></header>
  <aside class="sidebar"><nav class="nav">
    ${[["index.html","home","หน้าแรก"],["browse.html","browse","เรียกดู"],["#","following","กำลังติดตาม"]].map(([h,k,t])=>`<a href="${h}" class="${k===active?"active":""}">${t}</a>`).join("")}</nav>
    <h4>แนะนำสำหรับคุณ</h4>
    ${CHANNELS.slice(0,6).map(c=>`<a class="follow" href="channel.html?id=${c.id}">${avatar(c)}<div>${c.name}<small>${c.cat}</small></div><span class="dot"></span></a>`).join("")}
  </aside>`);
  $("main").insertAdjacentHTML("beforeend",`<footer>
    <div><h5>บริษัท</h5><a href="#">เกี่ยวกับเรา</a><a href="#">ข่าวสาร</a></div>
    <div><h5>ช่วยเหลือ</h5><a href="#">ศูนย์ช่วยเหลือ</a><a href="#">สำหรับสตรีมเมอร์</a></div>
    <div><h5>กฎหมาย</h5><a href="#">ข้อกำหนดการใช้งาน</a><a href="#">นโยบายความเป็นส่วนตัว</a></div></footer>`);
}
const channelCard=c=>`<a class="card" href="channel.html?id=${c.id}"><div class="thumb" style="background:${grad(c.hue)}"><span class="badge">LIVE</span><span class="views">${fmt(c.views)} คนดู</span></div>
  <div class="meta">${avatar(c)}<div><b>${c.title}</b><span>${c.name} · ${c.cat}</span></div></div></a>`;
const catCard=c=>`<a class="cat" href="browse.html?cat=${encodeURIComponent(c.name)}"><div class="art" style="background:${grad(c.hue)}"></div><b>${c.name}</b><span style="color:var(--muted);font-size:13px">${c.viewers}K คนดู</span></a>`;
