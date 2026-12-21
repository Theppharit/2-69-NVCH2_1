const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

let cart = [];
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
document.querySelectorAll('.add-button').forEach(button => {
  button.addEventListener('click', () => {
    cart.push({name: button.dataset.product, price: Number(button.dataset.price)});
    cartCount.textContent = cart.length;
    cartTotal.textContent = 'รวม ฿' + cart.reduce((sum, item) => sum + item.price, 0).toLocaleString('th-TH');
    button.textContent = 'เพิ่มแล้ว ✓';
    setTimeout(() => button.textContent = 'เพิ่มลงรายการ +', 1200);
  });
});

const form = document.getElementById('orderForm');
const result = document.getElementById('formResult');
form.addEventListener('submit', event => {
  event.preventDefault();
  result.className = 'form-result';
  result.textContent = '';
  if (!form.checkValidity()) {
    form.reportValidity();
    result.classList.add('error');
    result.textContent = 'กรุณาตรวจสอบข้อมูลให้ครบถ้วนและถูกต้อง';
    return;
  }
  const data = new FormData(form);
  const selected = data.get('product');
  const orderList = cart.length ? cart.map(item => item.name).join(', ') : selected;
  result.classList.add('success');
  result.innerHTML = '<strong>ส่งข้อมูลเรียบร้อยแล้ว!</strong><br>ขอบคุณคุณ ' +
    escapeHtml(data.get('name')) + ' เราได้รับข้อมูลเกี่ยวกับ ' + escapeHtml(orderList) +
    ' แล้ว (ตัวอย่างเว็บไซต์: ข้อมูลยังไม่ได้ส่งไปยังระบบร้านค้าจริง)';
  form.reset();
});
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
}
