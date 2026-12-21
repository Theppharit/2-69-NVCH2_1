/* ข้อมูลสินค้าตัวอย่าง + ตัวช่วยจัดรูปแบบ (ภายหลังเปลี่ยนเป็นเรียก API ได้) */
const CATEGORY_LABEL = { tee: "เสื้อ", pants: "กางเกง", skirt: "กระโปรง", dress: "เดรส", jacket: "แจ็คเก็ต" };

const PRODUCTS = [
  { id: 1, type: "tee", title: "เสื้อยืดโอเวอร์ไซซ์ คอตตอน 100% สีครีม", price: 190, oldPrice: 290, cond: "มือสอง", size: "M", seller: "มินท์ วินเทจ", loc: "กรุงเทพฯ", posted: "2 ชั่วโมงที่แล้ว", color: "#eadfc8", bg: "#cdd7e6", desc: "ผ้านุ่ม ไม่ย้วย ซักแล้วไม่หด ใส่ได้ทั้งชายและหญิง ไม่มีรอยเปื้อนหรือรู" },
  { id: 2, type: "pants", title: "กางเกงยีนส์ขากว้าง ทรงสูง วินเทจ", price: 450, cond: "มือสอง", size: "28", seller: "ป้ายห้อย Studio", loc: "เชียงใหม่", posted: "5 ชั่วโมงที่แล้ว", color: "#3d5a8c", bg: "#efe7d8", desc: "ยีนส์เนื้อหนา ฟอกสีสวย เอวสูง ขากว้างใส่สบาย สภาพดี ปลายขายังไม่ลุ่ย" },
  { id: 3, type: "dress", title: "เดรสลายดอกสีเขียว ผ้าชีฟอง แขนพอง", price: 590, oldPrice: 790, cond: "มือหนึ่ง", size: "S", seller: "บ้านดอกไม้ Shop", loc: "นนทบุรี", posted: "1 วันที่แล้ว", color: "#7fa68a", bg: "#f2e4d9", desc: "ป้ายห้อยครบ ยังไม่เคยใส่ มีซับในทั้งตัว ซิปด้านหลัง" },
  { id: 4, type: "jacket", title: "แจ็คเก็ตบอมเบอร์ สีน้ำเงินกรมท่า", price: 890, cond: "มือสอง", size: "L", seller: "ร้านลุงโต วินเทจ", loc: "ขอนแก่น", posted: "1 วันที่แล้ว", color: "#26365e", bg: "#e5e0d4", desc: "ซับในหนา กันลมดี ซิปลื่น กระเป๋าข้างลึก สภาพ 90%" },
  { id: 5, type: "skirt", title: "กระโปรงพลีทยาว สีเทาอ่อน เอวยางยืด", price: 260, cond: "มือสอง", size: "Free", seller: "มินท์ วินเทจ", loc: "กรุงเทพฯ", posted: "2 วันที่แล้ว", color: "#b9bcc4", bg: "#dfe8e2", desc: "จีบเรียบสวย เอวยางยืดใส่สบาย ยาวคลุมเข่า" },
  { id: 6, type: "tee", title: "เสื้อยืดครอปลายกราฟิก สีดำ", price: 150, cond: "มือหนึ่ง", size: "S", seller: "สตรีท เซ็นเตอร์", loc: "ชลบุรี", posted: "2 วันที่แล้ว", color: "#23252b", bg: "#e9d9c7", desc: "สกรีนคมชัด ผ้าหนากำลังดี ทรงครอปสั้นเหนือเอว" },
  { id: 7, type: "pants", title: "กางเกงสแลคขายาว สีกรมท่า ใส่ทำงาน", price: 320, oldPrice: 420, cond: "มือสอง", size: "30", seller: "ออฟฟิศมือสอง", loc: "กรุงเทพฯ", posted: "3 วันที่แล้ว", color: "#2a3a63", bg: "#ece8df", desc: "ผ้าไม่ยับง่าย ทรงเข้ารูปพอดี รีดแล้วพร้อมส่ง" },
  { id: 8, type: "dress", title: "เดรสเชิ้ตยาว สีขาวมินิมอล ผูกเอว", price: 480, cond: "มือสอง", size: "M", seller: "บ้านดอกไม้ Shop", loc: "นนทบุรี", posted: "3 วันที่แล้ว", color: "#f4f1ea", bg: "#c9d4e4", desc: "ผ้าลินินผสม ระบายอากาศดี มีสายผูกเอวมาให้" },
  { id: 9, type: "jacket", title: "เสื้อคลุมยีนส์ โอเวอร์ไซซ์ ฟอกซีด", price: 520, cond: "มือสอง", size: "XL", seller: "ป้ายห้อย Studio", loc: "เชียงใหม่", posted: "4 วันที่แล้ว", color: "#6f8fc0", bg: "#f0e6d6", desc: "ทรงโอเวอร์ไซซ์ ใส่คลุมได้ทุกชุด กระดุมครบ" },
  { id: 10, type: "skirt", title: "กระโปรงยีนส์มินิ ผ่าหน้า", price: 230, oldPrice: 300, cond: "มือสอง", size: "S", seller: "สตรีท เซ็นเตอร์", loc: "ชลบุรี", posted: "5 วันที่แล้ว", color: "#4d6fa6", bg: "#f3e0d2", desc: "ยีนส์ยืดนิดๆ ใส่สบาย ผ่าหน้าเก๋ ไม่มีตำหนิ" },
  { id: 11, type: "tee", title: "เสื้อโปโลลายทาง สีเขียวมะกอก", price: 210, cond: "มือสอง", size: "L", seller: "ร้านลุงโต วินเทจ", loc: "ขอนแก่น", posted: "6 วันที่แล้ว", color: "#8a9566", bg: "#e8dfd2", desc: "ผ้าปิเก้หนานุ่ม คอปกยังตั้ง ไม่ยืด" },
  { id: 12, type: "pants", title: "กางเกงคาร์โก้ สีกากี กระเป๋าข้าง", price: 390, cond: "มือหนึ่ง", size: "32", seller: "สตรีท เซ็นเตอร์", loc: "ชลบุรี", posted: "1 สัปดาห์ที่แล้ว", color: "#a8946a", bg: "#d4dde8", desc: "ป้ายห้อยครบ กระเป๋าข้างลึก เอวปรับได้" }
];

const STORAGE_KEY = "phawon_listings";

function getMyListings() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch (e) { return []; }
}
function saveMyListing(item) {
  try {
    const list = getMyListings();
    list.unshift(item);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch (e) { return false; }
}
function getAllProducts() { return [...getMyListings(), ...PRODUCTS]; }

const baht = (n) => "฿" + Number(n).toLocaleString("th-TH");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
