const products = {
  bottle: { name: "กระบอกน้ำรักษ์โลก", price: 259 },
  bag: { name: "ถุงผ้าใช้ซ้ำ", price: 129 },
  brush: { name: "แปรงสีฟันไม้ไผ่", price: 89 },
  cutlery: { name: "ชุดช้อนส้อมพกพา", price: 159 },
  jar: { name: "ขวดแก้วอเนกประสงค์", price: 119 },
  wrap: { name: "ผ้าห่ออาหารใช้ซ้ำ", price: 149 }
};

const cart = {};
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");
let toastTimer;

function money(value) {
  return "฿" + value.toLocaleString("th-TH");
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function addToCart(id) {
  if (!products[id]) return;
  cart[id] = (cart[id] || 0) + 1;
  updateCart();
  showToast("เพิ่ม " + products[id].name + " ลงตะกร้าแล้ว");
}
function changeQuantity(id, amount) {
  if (!cart[id]) return;
  cart[id] += amount;
  if (cart[id] <= 0) delete cart[id];
  updateCart();
}
function updateCart() {
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const total = Object.entries(cart).reduce((sum, [id, qty]) => sum + products[id].price * qty, 0);
  cartCount.textContent = count;
  cartTotal.textContent = money(total);

  const entries = Object.entries(cart);
  if (!entries.length) {
    cartItems.innerHTML = '<div class="empty-cart">ตะกร้ายังว่างอยู่ 🌱<small>เลือกสินค้าที่ใช่สำหรับคุณได้เลย</small></div>';
    return;
  }
  cartItems.innerHTML = entries.map(([id, qty]) => `
    <div class="cart-item">
      <div><strong>${products[id].name}</strong><small>${money(products[id].price)} / ชิ้น</small></div>
      <div class="quantity-controls">
        <button type="button" data-change="${id}" data-amount="-1" aria-label="ลดจำนวน">−</button>
        <span>${qty}</span>
        <button type="button" data-change="${id}" data-amount="1" aria-label="เพิ่มจำนวน">+</button>
      </div>
    </div>`).join("");
}
function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("show");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("show");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-add]").forEach(button => {
  button.addEventListener("click", () => addToCart(button.dataset.add));
});
cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-change]");
  if (button) changeQuantity(button.dataset.change, Number(button.dataset.amount));
});
document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCart();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!Object.keys(cart).length) {
    showToast("กรุณาเลือกสินค้าก่อนดำเนินการสั่งซื้อ");
    return;
  }
  const summary = Object.entries(cart).map(([id, qty]) => `${products[id].name} x ${qty}`).join("\n");
  const total = Object.entries(cart).reduce((sum, [id, qty]) => sum + products[id].price * qty, 0);
  alert("สรุปรายการสินค้า (ตัวอย่าง)\n\n" + summary + "\n\nยอดรวม " + money(total) + "\n\nระบบนี้เป็นต้นแบบ ยังไม่ได้เชื่อมต่อการชำระเงินจริง");
});

document.querySelectorAll(".filter-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach(item => item.classList.remove("active"));
    chip.classList.add("active");
    const filter = chip.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  navLinks.classList.toggle("open", !expanded);
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = document.getElementById("formFeedback");
  feedback.className = "form-feedback";
  if (!form.checkValidity()) {
    form.reportValidity();
    feedback.textContent = "กรุณาตรวจสอบข้อมูลที่กรอกให้ถูกต้องและครบถ้วน";
    feedback.classList.add("error");
    return;
  }
  const name = document.getElementById("fullName").value.trim();
  feedback.textContent = `ขอบคุณคุณ${name} เราได้รับข้อความตัวอย่างของคุณแล้ว`;
  feedback.classList.add("success");
  form.reset();
});

// Initialize empty cart UI.
updateCart();
