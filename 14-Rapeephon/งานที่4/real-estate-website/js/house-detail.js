/* House detail page: renders data, gallery, map and mounts the 3D viewer */
(()=>{
 const root=$("#detail-root");if(!root)return;
 const h=houseById(new URLSearchParams(location.search).get("id"));
 if(!h){root.innerHTML=`<p class="empty">ไม่พบบ้านที่ต้องการ <a class="btn btn-primary" href="${ROOT}pages/houses.html">กลับไปดูบ้านทั้งหมด</a></p>`;return}
 document.title=h.name+" · Sage Haven";
 const li=a=>a.map(x=>`<li>${esc(x)}</li>`).join("");
 root.innerHTML=`<div class="detail-top"><div><img class="gallery-main" id="gallery-main" src="${Art.house(h)}" alt="ภาพบ้าน ${esc(h.name)}"><div class="thumbs">${GALLERY.map(([n,k],i)=>`<button class="thumb" aria-pressed="${i===0}" data-k="${k}" aria-label="ดูภาพ${n}"><img src="${galleryImg(h,k)}" alt="${n}"></button>`).join("")}</div><p id="gallery-cap" class="loc" style="margin-top:8px">ภาพ: ภายนอก</p></div>
 <div><span class="chip">${h.type}</span><h1 style="margin-top:12px">${esc(h.name)}</h1><p class="price" style="font-size:30px">${fmtPrice(h.price)}</p><p>${esc(h.desc)}</p>
 <ul class="spec"><li><span>ห้องนอน</span>${h.beds}</li><li><span>ห้องน้ำ</span>${h.baths}</li><li><span>ที่จอดรถ</span>${h.park} คัน</li><li><span>พื้นที่ใช้สอย</span>${h.area} ตร.ม.</li><li><span>พื้นที่ดิน</span>${h.land} ตร.ว.</li><li><span>จำนวนชั้น</span>${h.floors}</li></ul>
 <div class="hero-actions"><a class="btn btn-primary" href="${ROOT}pages/contact.html?house=${h.id}#booking">นัดหมายเข้าชมบ้าน</a><a class="btn btn-ghost" href="${ROOT}pages/contact.html?house=${h.id}&type=inquiry#booking">สอบถามรายละเอียดเพิ่มเติม</a></div></div></div>
 <section class="viewer reveal" id="viewer" aria-label="โมเดลบ้าน 3D"><div class="v3d-canvas"><div class="v3d-loading"><span class="spinner"></span><span>กำลังโหลดโมเดล 3D…</span></div></div>
 <div class="v3d-controls"><div class="group"><button class="btn" data-act="left">⟲ หมุนซ้าย</button><button class="btn" data-act="right">หมุนขวา ⟳</button><button class="btn" data-act="in">ซูมเข้า</button><button class="btn" data-act="out">ซูมออก</button><button class="btn" data-act="reset">รีเซ็ต</button><button class="btn" data-act="auto" aria-pressed="false">หมุนอัตโนมัติ</button></div>
 <div class="group"><button class="btn" data-view="front">ด้านหน้า</button><button class="btn" data-view="side">ด้านข้าง</button><button class="btn" data-view="back">ด้านหลัง</button><button class="btn" data-view="top">มุมสูง</button></div>
 <div class="group"><span>วัสดุ/สี:</span>${PALETTES.map((p,i)=>`<button class="swatch" data-pal="${i}" aria-pressed="${i===h.pal}" aria-label="${p.n}" title="${p.n}" style="background:linear-gradient(135deg,${p.wall} 50%,${p.roof} 50%)"></button>`).join("")}</div></div>
 <div class="v3d-controls"><div class="group"><b>Virtual Tour:</b>${["ห้องนั่งเล่น","ห้องครัว","ห้องนอน","ห้องน้ำ","สวนหน้าบ้าน"].map((n,i)=>`<button class="btn" data-tour="${i}" aria-pressed="false">${n}</button>`).join("")}</div></div>
 <p class="loc" style="margin:8px 4px 0">ลากเพื่อหมุน เลื่อนล้อเมาส์หรือหนีบนิ้วเพื่อซูม โหมด Virtual Tour จะตัดหลังคาเพื่อสำรวจภายในห้อง</p></section>
 <div class="two"><div><h2>รายละเอียดและวัสดุ</h2><h3>สิ่งอำนวยความสะดวก</h3><ul>${li(h.features)}</ul><h3>วัสดุ</h3><ul>${li(h.materials)}</ul></div>
 <div><h2>ทำเลที่ตั้ง</h2><div class="map">${Art.map(h)}</div><p>${esc(h.loc)} · <a class="link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.loc)}" target="_blank" rel="noopener">เปิดใน Google Maps</a></p></div></div>`;
 const main=$("#gallery-main"),cap=$("#gallery-cap");
 root.querySelectorAll(".thumb").forEach(b=>b.onclick=()=>{root.querySelectorAll(".thumb").forEach(x=>x.setAttribute("aria-pressed",x===b));main.style.opacity=0;setTimeout(()=>{main.src=galleryImg(h,b.dataset.k);main.style.opacity=1},180);cap.textContent="ภาพ: "+b.getAttribute("aria-label").replace("ดูภาพ","")});
 main.style.transition="opacity .25s";
 Motion.observe(root);House3D.mount($("#viewer"),h);
})();
