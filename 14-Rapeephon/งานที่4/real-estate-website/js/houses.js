/* House data, generated illustrations, card rendering (home page featured list) */
const PALETTES=[{n:"ครีม + เขียวเสจ",wall:"#efe7d3",roof:"#7f8f70"},{n:"ขาว + เทาชาร์โคล",wall:"#f6f5f1",roof:"#4a4f4b"},{n:"เบจ + โอ๊ค",wall:"#dccfb5",roof:"#8b6d4a"},{n:"เทาอ่อน + เสจเข้ม",wall:"#d9dcd7",roof:"#58694c"}];
const HOUSES=[
 {id:"h1",name:"ลีฟวิ่ง การ์เด้น บางนา",price:2.49,loc:"บางนา, กรุงเทพฯ",type:"ทาวน์โฮม",beds:3,baths:2,park:1,area:142,land:22,floors:2,roof:"gable",pal:0,desc:"ทาวน์โฮม 2 ชั้นใกล้รถไฟฟ้า ฟังก์ชันครบ เหมาะกับครอบครัวเริ่มต้น",features:["สวนส่วนกลาง","ระบบรักษาความปลอดภัย 24 ชม.","ใกล้รถไฟฟ้า"],materials:["ผนังอิฐมวลเบาฉาบเรียบ","หลังคากระเบื้องเซรามิก","พื้นไม้ลามิเนต"]},
 {id:"h2",name:"เดอะ ซอลท์ เรสซิเดนซ์",price:3.59,loc:"ศรีนครินทร์, สมุทรปราการ",type:"บ้านแฝด",beds:3,baths:3,park:2,area:168,land:36,floors:2,roof:"gable",pal:2,desc:"บ้านแฝดโทนอบอุ่น ห้องนั่งเล่นโปร่ง เพดานสูง รับลมธรรมชาติ",features:["คลับเฮาส์","สระว่ายน้ำส่วนกลาง","สวนหน้าบ้าน"],materials:["ผนังโทนเบจ","ประตูไม้โอ๊ค","กระจก Low-E"]},
 {id:"h3",name:"วิลล่า ไลน์ ลาดพร้าว",price:4.89,loc:"ลาดพร้าว, กรุงเทพฯ",type:"บ้านเดี่ยว",beds:4,baths:3,park:2,area:210,land:58,floors:2,roof:"flat",pal:1,desc:"บ้านเดี่ยวสไตล์โมเดิร์นหลังคาเรียบ เส้นสายสะอาด พื้นที่ใช้สอยกว้างขวาง",features:["ครัวไทยแยกส่วน","ห้องอเนกประสงค์","Smart Home พื้นฐาน"],materials:["ผนังคอนกรีตเปลือย","หลังคาเมทัลชีทเทาเข้ม","ราวกระจกนิรภัย"]},
 {id:"h4",name:"เซจ เฮเว่น เอสเตท",price:6.9,loc:"บางนา-ตราด กม.15",type:"บ้านเดี่ยว",beds:5,baths:4,park:3,area:320,land:92,floors:2,roof:"gable",pal:3,desc:"บ้านเดี่ยวหลังใหญ่โทนเสจ สวนส่วนตัวและห้องนอนใหญ่ทุกห้อง เหมาะกับครอบครัวขยาย",features:["สวนส่วนตัว","ห้องนอน Master พร้อมวอล์กอินคลอเซ็ต","โรงรถ 3 คัน"],materials:["ผนังหินธรรมชาติ","หลังคาไม้เทียม","พื้นหินอ่อนบางส่วน"]},
 {id:"h5",name:"นอร์ดิก เทอเรซ รามอินทรา",price:3.19,loc:"รามอินทรา, กรุงเทพฯ",type:"ทาวน์โฮม",beds:3,baths:2,park:2,area:155,land:24,floors:3,roof:"flat",pal:1,desc:"ทาวน์โฮม 3 ชั้นสไตล์นอร์ดิก ระเบียงกว้าง ได้แสงธรรมชาติทั้งหลัง",features:["ดาดฟ้าส่วนตัว","ใกล้โรงเรียนนานาชาติ","สวนสาธารณะ"],materials:["ผนังขาวด้าน","ไม้ระแนงตกแต่ง","ประตูอลูมิเนียม"]},
 {id:"h6",name:"ออร์ชาร์ด พาร์ค ปทุมธานี",price:5.5,loc:"รังสิต, ปทุมธานี",type:"บ้านเดี่ยว",beds:4,baths:4,park:2,area:260,land:75,floors:2,roof:"gable",pal:2,desc:"บ้านเดี่ยวล้อมสวนผลไม้ บรรยากาศสงบ ใกล้ทางด่วนและห้างสรรพสินค้า",features:["สวนผลไม้ส่วนกลาง","เส้นทางวิ่งรอบโครงการ","ระบบกรองน้ำทั้งหลัง"],materials:["ผนังปูนเปลือยสีครีม","ไม้สักบางส่วน","หลังคาโทนน้ำตาล"]}
];
const fmtPrice=p=>p.toFixed(2)+" ล้านบาท";
const houseById=id=>HOUSES.find(h=>h.id===id);
const uri=s=>"data:image/svg+xml,"+encodeURIComponent(s);

/* Original illustrations drawn in SVG (placeholders until you add real photos) */
const Art={
 house(h,pi=h.pal){
  const P=PALETTES[pi],f=h.floors,bh=f*120,x=180,y=470-bh;
  const roof=h.roof==="flat"?`<rect x="${x-20}" y="${y-20}" width="480" height="20" fill="${P.roof}"/>`:`<polygon points="${x-30},${y} ${x+220},${y-120} ${x+470},${y}" fill="${P.roof}"/>`;
  let w="";for(let i=0;i<f;i++)w+=`<rect x="${x+40}" y="${y+24+i*120}" width="90" height="70" rx="4" fill="#cfe0e8"/><rect x="${x+310}" y="${y+24+i*120}" width="90" height="70" rx="4" fill="#cfe0e8"/>`;
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9efe3"/><stop offset="1" stop-color="#f7f3ea"/></linearGradient></defs><rect width="800" height="600" fill="url(#s)"/><circle cx="650" cy="110" r="50" fill="#fff" opacity=".7"/><ellipse cx="200" cy="470" rx="420" ry="90" fill="#d6dec9"/><rect y="470" width="800" height="130" fill="#c7d1b7"/><rect x="${x}" y="${y}" width="440" height="${bh}" fill="${P.wall}"/>${roof}${w}<rect x="${x+185}" y="380" width="70" height="90" rx="4" fill="${P.roof}"/><rect x="${x+160}" y="470" width="120" height="130" fill="#e4dccb" opacity=".8"/><circle cx="80" cy="420" r="55" fill="#8a9a7b"/><rect x="74" y="440" width="12" height="40" fill="#6b5a44"/><circle cx="715" cy="410" r="65" fill="#76896a"/><rect x="709" y="440" width="12" height="40" fill="#6b5a44"/></svg>`);
 },
 room(kind,pi){
  const P=PALETTES[pi],F={living:'<rect x="140" y="330" width="360" height="90" rx="18" fill="#8a9a7b"/><rect x="140" y="290" width="360" height="60" rx="14" fill="#7b8c6d"/><ellipse cx="320" cy="470" rx="220" ry="36" fill="#e8dfcd"/><rect x="540" y="120" width="160" height="200" fill="#cfe0e8"/>',kitchen:'<rect x="60" y="300" width="680" height="120" fill="#f2f0ea"/><rect x="60" y="280" width="680" height="24" fill="#d9dcd7"/><rect x="220" y="440" width="360" height="90" rx="8" fill="#e8dfcd"/><rect x="120" y="90" width="200" height="120" fill="#cfe0e8"/>',bed:'<rect x="190" y="300" width="420" height="170" rx="16" fill="#f6f3ea"/><rect x="170" y="210" width="460" height="100" rx="14" fill="#8a9a7b"/><rect x="230" y="320" width="140" height="50" rx="10" fill="#e8dfcd"/><rect x="60" y="100" width="130" height="190" fill="#cfe0e8"/>'}[kind]||"";
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="${P.wall}"/><rect y="440" width="800" height="160" fill="#d8c9a8"/>${F}</svg>`);
 },
 map(h){return `<svg viewBox="0 0 800 300" role="img" aria-label="แผนที่ ${esc(h.loc)}"><rect width="800" height="300" fill="#eceeea"/><path d="M0 200L800 120M300 0L420 300" stroke="#fff" stroke-width="22"/><path d="M0 60L800 230" stroke="#fff" stroke-width="12"/><rect x="480" y="30" width="140" height="80" rx="10" fill="#d6dec9"/><rect x="60" y="210" width="160" height="70" rx="10" fill="#d6dec9"/><path d="M400 120c-22 0-38 17-38 38 0 28 38 62 38 62s38-34 38-62c0-21-16-38-38-38z" fill="#5f6f52"/><circle cx="400" cy="158" r="13" fill="#f7f3ea"/></svg>`}
};
const GALLERY=[["ภายนอก","house"],["ห้องนั่งเล่น","living"],["ห้องครัว","kitchen"],["ห้องนอน","bed"]];
const galleryImg=(h,k)=>k==="house"?Art.house(h):Art.room(k,h.pal);

function houseCard(h){
 const u=`${ROOT}pages/house-detail.html?id=${h.id}`;
 return `<article class="house-card reveal"><a class="card-media" href="${u}"><img src="${Art.house(h)}" alt="บ้าน ${esc(h.name)}" loading="lazy"><span class="badge">${h.type}</span></a><div class="card-body"><h3>${esc(h.name)}</h3><p class="loc">${esc(h.loc)}</p><p class="price">${fmtPrice(h.price)}</p><ul class="facts"><li>${h.beds} ห้องนอน</li><li>${h.baths} ห้องน้ำ</li><li>${h.park} ที่จอดรถ</li><li>${h.area} ตร.ม.</li></ul><a class="btn btn-primary" href="${u}">ดูรายละเอียด</a></div></article>`;
}
function renderHouses(el,list){
 el.innerHTML=list.length?list.map(houseCard).join(""):'<p class="empty">ไม่พบบ้านที่ตรงกับเงื่อนไข ลองปรับตัวกรองหรือคำค้นหา</p>';
 Motion.observe(el);
}
if($("#featured")){
 renderHouses($("#featured"),[houseById("h4"),houseById("h3"),houseById("h2")]);
 $("#popular").innerHTML=[houseById("h1"),houseById("h5"),houseById("h6")].map(h=>`<a class="tile reveal" href="${ROOT}pages/house-detail.html?id=${h.id}"><img src="${Art.house(h)}" alt=""><div><b>${esc(h.name)}</b><span>${fmtPrice(h.price)}</span></div></a>`).join("");
 $("#hero-img").src=Art.house(houseById("h4"));Motion.observe();
}
