/* Shared: header/footer, toast, scroll reveal, 3D card tilt, hero parallax */
const ROOT=document.body.dataset.root||"",PAGE=document.body.dataset.page;
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const NAV=[["home","index.html","หน้าแรก"],["houses","pages/houses.html","บ้านทั้งหมด"],["about","pages/about.html","เกี่ยวกับเรา"],["contact","pages/contact.html","ติดต่อเรา"]];
const LOGO='<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="10" fill="#5f6f52"/><path d="M7 16l9-7 9 7v8H7z" fill="none" stroke="#f7f3ea" stroke-width="2" stroke-linejoin="round"/></svg>';
function toast(msg){const t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),2600)}

(function chrome(){
 const h=document.createElement("header");h.className="site-header";
 h.innerHTML=`<div class="container bar"><a class="logo" href="${ROOT}index.html">${LOGO}<span>Sage Haven</span></a><button class="burger" aria-label="เมนู" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span></button><nav class="nav" id="site-nav">${NAV.map(([k,u,t])=>`<a href="${ROOT}${u}" class="${k===PAGE||(PAGE==="detail"&&k==="houses")?"active":""}">${t}</a>`).join("")}</nav></div>`;
 document.body.prepend(h);
 const b=h.querySelector(".burger");
 b.onclick=()=>{const o=h.classList.toggle("nav-open");b.setAttribute("aria-expanded",o)};
 h.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>h.classList.remove("nav-open")));
 addEventListener("scroll",()=>h.classList.toggle("scrolled",scrollY>10),{passive:true});
 const f=document.createElement("footer");f.className="site-footer";
 f.innerHTML=`<div class="container"><b>Sage Haven</b><p>บ้านพรีเมียมที่ออกแบบมาเพื่อการอยู่อาศัยที่สงบ · โทร 02-000-0000 · hello@sagehaven.example</p><p><a href="${ROOT}pages/houses.html">บ้านทั้งหมด</a> · <a href="${ROOT}pages/contact.html#booking">นัดหมายเข้าชมบ้าน</a></p><small>เว็บไซต์ตัวอย่างเพื่อการสาธิต ข้อมูลและภาพไม่ใช่ของจริง</small></div>`;
 document.body.append(f);
})();

const Motion=(()=>{
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const fine=matchMedia("(hover:hover) and (pointer:fine) and (min-width:901px)");
 const io=!reduce&&"IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px",threshold:.05}):null;
 function tilt(el){
  let raf=0,ev;
  const apply=()=>{raf=0;const r=el.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;el.style.setProperty("--ry",x*10+"deg");el.style.setProperty("--rx",-y*10+"deg")};
  el.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"||!fine.matches)return;ev=e;el.classList.add("tilting");if(!raf)raf=requestAnimationFrame(apply)});
  el.addEventListener("pointerleave",()=>{cancelAnimationFrame(raf);raf=0;el.classList.remove("tilting");el.style.removeProperty("--rx");el.style.removeProperty("--ry")});
 }
 function observe(root=document){
  root.querySelectorAll(".reveal:not(.in)").forEach((el,i)=>{el.style.setProperty("--d",(i%6)*70+"ms");io?io.observe(el):el.classList.add("in")});
  if(!reduce)root.querySelectorAll(".house-card:not([data-t])").forEach(c=>{c.dataset.t=1;tilt(c)});
 }
 const layers=[...document.querySelectorAll("[data-depth]")];
 if(layers.length&&!reduce){let t=0,mx=0;const upd=()=>{t=0;layers.forEach(l=>{const d=+l.dataset.depth;l.style.translate=`${mx*d*80}px ${scrollY*d}px`})};
  addEventListener("scroll",()=>{if(!t)t=requestAnimationFrame(upd)},{passive:true});
  addEventListener("pointermove",e=>{if(e.pointerType==="mouse"){mx=e.clientX/innerWidth-.5;if(!t)t=requestAnimationFrame(upd)}},{passive:true})}
 const m=document.querySelector("main");if(m&&!reduce)m.classList.add("page-enter");
 return{observe,reduce};
})();
