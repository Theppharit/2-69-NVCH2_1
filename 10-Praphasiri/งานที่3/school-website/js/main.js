// เมนูมือถือ
const btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
// ปีลิขสิทธิ์
document.getElementById('year').textContent=new Date().getFullYear();
// ช่องค้นหาหน้าแรก: พิมพ์คำแล้วพาไปหน้าที่เกี่ยวข้อง
const s=document.getElementById('search');
if(s){
  const map={'สมัคร':'admissions','เอกสาร':'admissions','ค่าเทอม':'admissions','หลักสูตร':'academics','แผนการเรียน':'academics','ข่าว':'news','ปฏิทิน':'news','ประกาศ':'news','ติดต่อ':'contact','เบอร์':'contact','เกี่ยวกับ':'about','กิจกรรม':'about'};
  s.addEventListener('submit',e=>{e.preventDefault();
    const q=document.getElementById('q').value.trim();
    const k=Object.keys(map).find(w=>q.includes(w));
    location.href='pages/'+(k?map[k]:'news')+'.html';});
}
// ฟอร์มติดต่อ (ตัวอย่าง ยังไม่ส่งข้อมูลจริง)
const f=document.getElementById('contact-form');
if(f)f.addEventListener('submit',e=>{e.preventDefault();document.getElementById('ok').hidden=false;f.reset()});
