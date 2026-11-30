// ตั้งค่าชื่อเกม เมนู และข้อมูลทั้งหมดที่นี่ที่เดียว
window.SITE = {
  name: "NOVA STRIKE",
  tagline: "BATTLE IN STYLE",
  menu: [
    { label: "เกมเพลย์", children: [
      { label: "ตัวละคร", href: "pages/chars.html" },
      { label: "อาวุธ", href: "pages/weapons.html" },
      { label: "คู่หู", href: "pages/pets.html" },
      { label: "แผนที่", href: "pages/maps.html" } ] },
    { label: "ข่าวสาร", href: "pages/news.html" },
    { label: "SUPPORT", href: "pages/support.html" }
  ],
  news: [
    { id: 1, date: "09/11/2026", tag: "ประกาศ", title: "เปิดตัวสนามประลองใหม่พร้อมทัวร์นาเมนต์ใหญ่ส่งท้ายปี" },
    { id: 2, date: "16/10/2026", tag: "กิจกรรม", title: "อีเวนต์ธีมสยองขวัญ เริ่มแล้วเดือนนี้" },
    { id: 3, date: "12/10/2026", tag: "ประกาศ", title: "ปรับรูปแบบการแข่งขันซีซันหน้า" }
  ],
  chars:   ["Aria", "Bolt", "Cinder", "Dusk", "Echo", "Flux"].map(n => ({ name: n, desc: "ทักษะพิเศษของตัวละครนี้ (แก้ไขข้อความภายหลัง)" })),
  weapons: ["Rifle X1", "SMG Volt", "Shotgun Rhino", "Sniper Hawk"].map(n => ({ name: n, desc: "รายละเอียดอาวุธ (แก้ไขภายหลัง)" })),
  pets:    ["Mochi", "Blaze", "Pebble", "Zippy"].map(n => ({ name: n, desc: "สกิลของคู่หู (แก้ไขภายหลัง)" })),
  maps:    ["Harbor", "Frostline", "Neon City", "Dune Ridge"].map(n => ({ name: n, desc: "ข้อมูลแผนที่ (แก้ไขภายหลัง)" }))
};
