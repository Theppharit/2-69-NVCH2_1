/* Visit booking form: validation, LocalStorage, success message */
const Validate={
 name:v=>v.trim().length>=2?"":"กรุณากรอกชื่อ-นามสกุล",
 phone:v=>/^0\d{8,9}$/.test(v.replace(/[-\s]/g,""))?"":"เบอร์โทรไม่ถูกต้อง (เช่น 0812345678)",
 email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())?"":"รูปแบบอีเมลไม่ถูกต้อง",
 house:v=>v?"":"กรุณาเลือกบ้านที่สนใจ",
 date:v=>{if(!v)return"กรุณาเลือกวันที่";const t=new Date();const today=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`;return v>=today?"":"ไม่สามารถเลือกวันที่ผ่านมาแล้ว"},
 time:v=>v?"":"กรุณาเลือกเวลา"
};
(()=>{
 const form=document.getElementById("booking-form");if(!form)return;
 const p=new URLSearchParams(location.search),el=form.elements;
 el.house.innerHTML='<option value="">เลือกบ้านหรือโครงการ</option>'+HOUSES.map(h=>`<option value="${h.id}">${esc(h.name)} · ${fmtPrice(h.price)}</option>`).join("");
 el.time.innerHTML='<option value="">เลือกเวลา</option>'+["10:00","11:00","13:00","14:00","15:00","16:00"].map(t=>`<option>${t}</option>`).join("");
 const t=new Date();el.date.min=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`;
 const hid=p.get("house");if(hid&&houseById(hid)){el.house.value=hid;if(p.get("type")==="inquiry")el.message.value="ขอสอบถามรายละเอียดเพิ่มเติมเกี่ยวกับ "+houseById(hid).name}
 const check=n=>{const f=el[n].closest(".field"),m=Validate[n](el[n].value);f.classList.toggle("error",!!m);f.querySelector(".field-msg").textContent=m;el[n].setAttribute("aria-invalid",!!m);return!m};
 ["name","phone","email","house","date","time"].forEach(n=>el[n].addEventListener("blur",()=>check(n)));
 form.addEventListener("submit",e=>{
  e.preventDefault();
  const ok=["name","phone","email","house","date","time"].map(check).every(Boolean);
  if(!ok){toast("กรุณาตรวจสอบข้อมูลที่ไม่ถูกต้อง");form.querySelector(".error input,.error select").focus();return}
  const rec={id:"b"+Date.now(),name:el.name.value.trim(),phone:el.phone.value.trim(),email:el.email.value.trim(),house:el.house.value,date:el.date.value,time:el.time.value,message:el.message.value.trim()};
  try{const a=JSON.parse(localStorage.getItem("sh_bookings")||"[]");a.unshift(rec);localStorage.setItem("sh_bookings",JSON.stringify(a))}catch(err){}
  toast("ส่งคำขอนัดหมายสำเร็จ");
  $("#booking-success").innerHTML=`<div class="success" role="status"><b>ขอบคุณคุณ ${esc(rec.name)}</b><p>เราได้รับคำขอเข้าชม ${esc(houseById(rec.house).name)} วันที่ ${esc(rec.date)} เวลา ${esc(rec.time)} แล้ว ทีมงานจะติดต่อกลับที่ ${esc(rec.phone)}</p></div>`;
  form.reset();
 });
})();
