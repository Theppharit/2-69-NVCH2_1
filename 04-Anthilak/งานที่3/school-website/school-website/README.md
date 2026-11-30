# เว็บไซต์โรงเรียน (Static: HTML / CSS / JS)

เลย์เอาต์อ้างอิงแนวหน้าแรกของ YouTube: แถบบน + ช่องค้นหา, เมนูซ้ายที่ย่อ/ขยายได้, แถบตัวกรอง (chips) และกริดการ์ด
ใช้เฉพาะโครงเลย์เอาต์ ชื่อ โลโก้ และสีเป็นของโรงเรียนเอง

## วิธีเปิดดู
เปิดไฟล์ `index.html` ด้วยเบราว์เซอร์ได้เลย (ไม่ต้องติดตั้งอะไร)
หรือรันเซิร์ฟเวอร์ภายในเครื่อง: `python3 -m http.server 8000` แล้วเข้า http://localhost:8000

## โครงสร้างไฟล์
```
school-website/
├── index.html               หน้าแรก
├── pages/
│   ├── about.html           เกี่ยวกับโรงเรียน
│   ├── academics.html       หลักสูตรการเรียน
│   ├── news.html            ข่าวและกิจกรรม (ค้นหา/กรองหมวด)
│   ├── gallery.html         แกลเลอรี
│   ├── admissions.html      รับสมัครนักเรียน
│   └── contact.html         ติดต่อเรา
└── assets/
    ├── css/
    │   ├── base.css         สี/ตัวแปร (Design Tokens), รีเซ็ต, ตัวอักษร
    │   ├── layout.css       Header, Sidebar, พื้นที่เนื้อหา, Responsive
    │   └── components.css   ปุ่ม การ์ด ตาราง แท็บ ฟอร์ม Modal Footer ฯลฯ
    ├── js/
    │   ├── theme.js         โหมดสว่าง/มืด (โหลดใน <head>)
    │   ├── data.js          ข้อมูลโรงเรียน ข่าว แกลเลอรี  ← แก้เนื้อหาที่นี่
    │   └── main.js          สร้าง Header/Sidebar/Footer + ค้นหา/กรอง/แท็บ/Modal
    └── img/
        └── logo.svg         ตราโรงเรียน (แทนที่ด้วยโลโก้จริง)
```

## วิธีปรับแต่ง
| ต้องการ | แก้ที่ |
|---|---|
| ชื่อ/คำขวัญ/ที่อยู่/เบอร์โทร | `assets/js/data.js` → `window.SCHOOL` |
| สีประจำโรงเรียน | `assets/css/base.css` → `--primary`, `--accent` |
| ข่าวและกิจกรรม | `assets/js/data.js` → `window.SCHOOL_NEWS` |
| รูปในแกลเลอรี | `assets/js/data.js` → `window.SCHOOL_GALLERY` |
| รูปจริงแทนอีโมจิ | เพิ่ม `img: "assets/img/xxx.jpg"` ในแต่ละรายการ |
| เพิ่ม/ลบหน้าในเมนู | `assets/js/main.js` → `NAV` |
| โลโก้ | แทนที่ `assets/img/logo.svg` |

## หมายเหตุการสร้างหน้าใหม่
คัดลอกหน้าใดหน้าหนึ่งใน `pages/` แล้วเปลี่ยน `data-page="..."` ให้ตรงกับ `id` ใน `NAV`
(หน้าใน `pages/` ใช้ `data-root="../"` ส่วน `index.html` ใช้ `data-root=""`)

## ข้อควรรู้
- เนื้อหา ตัวเลข และชื่อบุคลากรทั้งหมดเป็นข้อมูลตัวอย่าง ต้องแทนที่ด้วยข้อมูลจริง
- Header/Sidebar/Footer สร้างด้วย JavaScript จึงแก้เมนูครั้งเดียวมีผลทุกหน้า
- ฟอร์มติดต่อเป็นตัวอย่าง ยังไม่ส่งข้อมูลไปที่ใด ต้องเชื่อมบริการรับฟอร์มหรือ Backend ภายหลัง
- ฟอนต์ Noto Sans Thai โหลดจาก Google Fonts (ต้องออนไลน์ มีฟอนต์สำรองของระบบ)
