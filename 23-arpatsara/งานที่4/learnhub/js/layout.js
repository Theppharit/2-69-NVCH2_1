const $=(s,r=document)=>r.querySelector(s);
const grad=h=>`linear-gradient(135deg,hsl(${h} 60% 34%),hsl(${(h+60)%360} 55% 18%))`;
const ICONS={
"เว็บ":'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
"โปรแกรมมิ่ง":'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
"ข้อมูล":'<path d="M5 20V10M12 20V4M19 20v-7"/>',
"ดีไซน์":'<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/>',
"ภาษา":'<path d="M4 5h16v11H9l-5 4z"/>',
"วิชาการ":'<path d="M4 5h8v14H4zM12 5h8v14h-8z"/>',
"ธุรกิจ":'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'};
const icon=(n,cls)=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]||""}</svg>`;
const THEMES=[["","#ffb547","ทอง"],["ocean","#2dd4bf","ทะเล"],["berry","#f472b6","เบอร์รี"]];
function setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem("lh-theme",t)}catch(e){}}
try{setTheme(localStorage.getItem("lh-theme")||"")}catch(e){}
const BG=[["circle",8,18,46,18],["ring",88,10,96,26],["tri",74,62,44,22],["sq",14,70,36,20],["plus",52,8,30,16],["circle",92,78,64,24],["ring",30,88,76,28],["sq",60,40,28,19],["tri",5,45,34,25],["plus",80,35,26,21]]
.map((b,i)=>`<i class="bs ${b[0]}" style="left:${b[1]}%;top:${b[2]}%;width:${b[3]}px;height:${b[3]}px;--d:${b[4]}s;--c:var(${["--accent","--accent2","--ok"][i%3]});animation-delay:-${i*2.3}s"></i>`).join("");
const WAVE='<div class="wave-sep" aria-hidden="true"></div>';
function renderLayout(active){
  document.body.insertAdjacentHTML("afterbegin",`<div class="bg-shapes" aria-hidden="true">${BG}</div>
  <header class="topbar"><a class="logo" href="index.html">LEARNHUB</a>
    <input class="search" placeholder="ค้นหาคอร์สหรือผู้สอน" aria-label="ค้นหา">
    <div class="themes" role="group" aria-label="เลือกโทนสี">${THEMES.map(t=>`<button class="swatch" style="background:${t[1]}" data-t="${t[0]}" title="${t[2]}" aria-label="โทนสี${t[2]}"></button>`).join("")}</div><button class="btn">เข้าสู่ระบบ</button><button class="btn primary">สมัครเรียน</button></header>
  <aside class="sidebar"><nav class="nav">
    ${[["index.html","home","หน้าแรก"],["courses.html","courses","คอร์สทั้งหมด"],["#","mine","คอร์สของฉัน"]].map(([h,k,t])=>`<a href="${h}" class="${k===active?"active":""}">${t}</a>`).join("")}</nav>
    <h4>เรียนต่อ</h4>
    ${COURSES.filter(c=>c.progress>0&&c.progress<100).map(c=>`<a class="side-item" href="course.html?id=${c.id}"><i class="ico" style="background:${grad(c.hue)}"></i><div>${c.title}<small>เรียนแล้ว ${c.progress}%</small></div></a>`).join("")}
  </aside>`);
  $("main").insertAdjacentHTML("beforeend",`${WAVE}<footer>
    <div><h5>เกี่ยวกับ</h5><a href="#">เกี่ยวกับเรา</a><a href="#">สอนกับเรา</a></div>
    <div><h5>ช่วยเหลือ</h5><a href="#">ศูนย์ช่วยเหลือ</a><a href="#">ติดต่อเรา</a></div>
    <div><h5>กฎหมาย</h5><a href="#">ข้อกำหนดการใช้งาน</a><a href="#">นโยบายความเป็นส่วนตัว</a></div></footer>`);
}
const courseCard=c=>`<a class="card" href="course.html?id=${c.id}"><div class="thumb" style="background:${grad(c.hue)}">${icon(c.cat,"shape")}<span class="tag">${c.level}</span></div>
  <b>${c.title}</b><span>${c.teacher} · ${c.lessons} บทเรียน</span>${c.progress?`<div class="bar"><i style="width:${c.progress}%"></i></div>`:""}</a>`;
const catCard=c=>`<a class="cat" href="courses.html?cat=${encodeURIComponent(c.name)}"><i class="ico" style="background:${grad(c.hue)}">${icon(c.name,"")}</i><b>${c.name}</b><br><span>${c.count} คอร์ส</span></a>`;

document.addEventListener("click",e=>{const t=e.target.closest(".swatch");if(t)setTheme(t.dataset.t)});
(function(){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  document.addEventListener("mousemove",e=>{
    const h=e.target.closest&&e.target.closest(".hero");if(!h)return;
    const r=h.getBoundingClientRect();
    h.style.setProperty("--mx",((e.clientX-r.left)/r.width-.5).toFixed(2));
    h.style.setProperty("--my",((e.clientY-r.top)/r.height-.5).toFixed(2));
  });
})();
