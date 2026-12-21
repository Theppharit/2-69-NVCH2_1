# ใบไม้คลิก (BaimaiClick) 🌱

แพลตฟอร์มปลูกต้นไม้และชดเชยคาร์บอนสำหรับองค์กรขนาดเล็ก (SME) ที่ออกแบบมาให้เริ่มต้นได้ง่าย โปร่งใส ตรวจสอบได้จริง และมีเครื่องมือสื่อสารทางการตลาดพร้อมใช้

## โครงสร้างโปรเจกต์

```text
baimaiclick-website/
├── index.html      # หน้าเว็บไซต์หลัก (HTML5 + Tailwind CSS + Vanilla JS)
├── README.md       # เอกสารอธิบายโปรเจกต์และการอัปโหลดขึ้น GitHub
└── .gitignore      # ไฟล์ละเว้นสำหรับ Git
```

## คุณสมบัติหลักของเว็บไซต์

1. **Responsive Navigation Bar:** รองรับการแสดงผลทั้ง Desktop และ Mobile (Hamburger Menu)
2. **Hero Section & Digital Tree Passport:** แสดงสถิติความน่าเชื่อถือและตัวอย่างการติดตามพิกัด GPS ต้นไม้จริง
3. **Interactive Carbon Calculator:** เครื่องมือประเมินปริมาณคาร์บอนเบื้องต้นตามประเภทธุรกิจ จำนวนพนักงาน และค่าไฟฟ้าต่อเดือน พร้อมเชื่อมข้อมูลไปยังฟอร์มสมัครอัตโนมัติ
4. **Anti-Greenwashing & SME Packages:** เปรียบเทียบแพ็กเกจรายเดือน (Micro, Growth, POS Sync) และคำถามที่พบบ่อย (FAQ)
5. **Action Form & Validation:** ฟอร์มลงทะเบียนขอรับคำปรึกษาและใบเสนอราคาพร้อมระบบตรวจสอบข้อมูลเบื้องต้น

## วิธีนำขึ้น GitHub และเปิดใช้งาน GitHub Pages

1. สร้าง Repository ใหม่บน GitHub (เช่น `baimaiclick-website`)
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้นไปยัง Repository
3. ไปที่เมนู **Settings** > **Pages** ของ Repository
4. ในหัวข้อ **Build and deployment** เลือก Branch เป็น `main` และโฟลเดอร์ `/ (root)` แล้วกด **Save**
5. รอประมาณ 1–2 นาที เว็บไซต์จะพร้อมใช้งานผ่านลิงก์ `https://<username>.github.io/baimaiclick-website/`
