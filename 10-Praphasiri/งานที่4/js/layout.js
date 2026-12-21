// เมนูและส่วนท้ายของทุกหน้า แก้ที่ไฟล์นี้ที่เดียว
const root = document.body.dataset.root;
const menu = [
  ["home", "index.html", "หน้าแรก"],
  ["about", "pages/about.html", "เกี่ยวกับเรา"],
  ["programs", "pages/programs.html", "หลักสูตร"],
  ["news", "pages/news.html", "ข่าวกิจกรรม"],
  ["contact", "pages/contact.html", "ติดต่อ / สมัครเรียน"]
];
const links = menu.map(([key, url, name]) =>
  `<a href="${root}${url}" ${key === document.body.dataset.page ? 'aria-current="page"' : ""}>${name}</a>`).join("");
document.querySelector("header").innerHTML =
  `<a class="logo" href="${root}index.html">🌱 ต้นกล้าวิทยา</a>
   <button id="burger" aria-expanded="false">เมนู</button><nav>${links}</nav>`;
document.querySelector("footer").innerHTML =
  `<strong>โรงเรียนต้นกล้าวิทยา</strong><nav>${links}</nav>`;
