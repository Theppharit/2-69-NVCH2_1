/* หน้าลงขาย: ฟอร์ม + ตัวอย่างการ์ดแบบสด + บันทึกลง localStorage */
(function () {
  const form = document.getElementById("sellForm");
  const preview = document.getElementById("preview");

  function readForm() {
    const f = new FormData(form);
    const type = f.get("type");
    const price = Number(f.get("price")) || 0;
    return {
      id: Date.now(),
      type,
      title: (f.get("title") || "").toString().trim() || "ชื่อสินค้าของคุณ",
      price,
      cond: f.get("cond"),
      size: f.get("size"),
      seller: "ร้านของฉัน",
      loc: "กรุงเทพฯ",
      posted: "เมื่อสักครู่",
      color: f.get("color"),
      bg: "#e8e2d6",
      desc: (f.get("desc") || "").toString().trim() || "ยังไม่มีรายละเอียด"
    };
  }

  const update = () => { preview.innerHTML = productCard(readForm()).replace(/href="[^"]*"/, 'href="#" tabindex="-1"'); };
  form.addEventListener("input", update);
  update();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const item = readForm();
    if (item.title === "ชื่อสินค้าของคุณ" || !item.price) { toast("กรอกชื่อสินค้าและราคาก่อนลงขาย"); return; }
    if (saveMyListing(item)) {
      toast("ลงขายแล้ว");
      setTimeout(() => { location.href = ROOT + "index.html"; }, 700);
    } else {
      toast("บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง");
    }
  });
})();
