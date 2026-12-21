// แก้ชื่อ ราคา หมวด และสีสินค้าได้ที่ไฟล์นี้ (ราคาเป็นตัวอย่าง)
const PRODUCTS = [
  { name: "ครีมบัวชุ่มชื้น", cat: "face", price: 390, note: "สำหรับผิวแห้ง", color: "#f4a9be" },
  { name: "เจลใบบัวบก", cat: "face", price: 350, note: "เนื้อเจลบางเบา", color: "#9fd4b4" },
  { name: "กันแดดละมุน SPF50+", cat: "sun", price: 420, note: "กันแดดสำหรับทุกวัน", color: "#ffd66b" },
  { name: "โลชั่นน้ำนมข้าว", cat: "body", price: 290, note: "บำรุงผิวกาย", color: "#e9dcc0" },
  { name: "บอดี้ครีมมะพร้าว", cat: "body", price: 320, note: "สำหรับผิวกายแห้ง", color: "#b9d8ee" },
];

// รูปสินค้า: รูปทรงและสัญลักษณ์ของแต่ละชื่อ (ใช้รูปจริงได้โดยเพิ่ม image: "images/ชื่อไฟล์.jpg" ในสินค้า)
const LOOKS = [["jar","🪷"],["tube","🍃"],["suntube","☀️"],["pump","🌾"],["jar","🥥"]];
const SHAPES = {
  jar: c => `<rect x="52" y="78" width="136" height="34" rx="9" fill="${c}"/><rect x="58" y="112" width="124" height="76" rx="24" fill="#fff"/>`,
  tube: c => `<path d="M76 34H164L152 164H88Z" fill="#fff"/><rect x="76" y="28" width="88" height="12" fill="${c}"/><rect x="88" y="164" width="64" height="28" rx="6" fill="${c}"/>`,
  suntube: c => `<rect x="78" y="38" width="84" height="132" rx="30" fill="${c}"/><rect x="92" y="170" width="56" height="22" rx="5" fill="#1f3a34"/>`,
  pump: c => `<path d="M112 24H156V36H128V58H112Z" fill="#1f3a34"/><rect x="100" y="56" width="40" height="20" fill="${c}"/><rect x="72" y="74" width="96" height="118" rx="22" fill="#fff"/>`
};
function art(p) {
  if (p.image) return `<img src="${p.image}" alt="${p.name}">`;
  const [shape, icon] = LOOKS[PRODUCTS.indexOf(p)] || LOOKS[0];
  const y = shape === "jar" ? 150 : shape === "pump" ? 132 : 100;
  return `<svg viewBox="0 0 240 220" role="img" aria-label="${p.name}">${SHAPES[shape](p.color)}
    <circle cx="120" cy="${y}" r="27" fill="#fff" stroke="${p.color}" stroke-width="3"/>
    <text x="120" y="${y + 11}" text-anchor="middle" font-size="30">${icon}</text></svg>`;
}

// ข้อความในหน้ารายละเอียด เรียงตามลำดับสินค้า (ข้อมูลตัวอย่าง)
const DETAILS = [
  ["เนื้อครีมนุ่ม ให้ความรู้สึกชุ่มชื้น", "ทาบาง ๆ หลังล้างหน้า เช้าและก่อนนอน"],
  ["เนื้อเจลซึมง่าย ไม่เหนอะหนะ", "ทาทั่วใบหน้าหลังล้างหน้า"],
  ["กันแดดเนื้อบางเบาสำหรับใช้ประจำวัน", "ทาเป็นขั้นสุดท้ายก่อนออกแดด และทาซ้ำระหว่างวัน"],
  ["โลชั่นเนื้อน้ำนม เกลี่ยง่าย", "ทาทั่วผิวกายหลังอาบน้ำ"],
  ["เนื้อครีมเข้มข้น สำหรับผิวกายที่แห้ง", "ทาหลังอาบน้ำ เน้นข้อศอกและหัวเข่า"],
];
function detail(p) {
  const [texture, use] = DETAILS[PRODUCTS.indexOf(p)];
  return `<div class="detail"><div class="shot" style="--c:${p.color}">${art(p)}</div>
    <div><h1>${p.name}</h1><p>${p.note}</p><p><strong>${p.price} บาท</strong></p>
    <h2>เนื้อสัมผัส</h2><p>${texture}</p><h2>วิธีใช้</h2><p>${use}</p>
    <p><a class="btn" href="products.html">กลับไปหน้าสินค้า</a></p></div></div>`;
}
