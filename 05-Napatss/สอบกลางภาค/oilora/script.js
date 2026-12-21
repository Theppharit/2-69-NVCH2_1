// แก้ข้อมูลจริงของร้านตรงนี้
const CONFIG = {
  pricePerLitre: 20, // ราคาสมมติ (บาท/ลิตร)
  email: 'hello@oilora.example',
  phone: '000-000-0000',
  area: 'ให้บริการตามพื้นที่ที่กำหนด',
  endpoint: '' // ใส่ URL รับฟอร์ม เช่น จาก Formspree
};

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    const serviceSelect = document.querySelector('select[name="service"]');
    serviceSelect.value = link.dataset.service;
  });
});

const form = document.getElementById('contactForm');
const message = document.getElementById('formMessage');
const sendBox = document.getElementById('sendBox');
const summary = document.getElementById('summary');
const submitBtn = form.querySelector('.submit-btn');

document.getElementById('contactDetail').innerHTML =
  `<a href="tel:${CONFIG.phone.replace(/-/g, '')}">โทร ${CONFIG.phone}</a><br>
   <a href="mailto:${CONFIG.email}">${CONFIG.email}</a><br>${CONFIG.area}`;

form.elements.phone.addEventListener('input', e => e.target.setCustomValidity(''));
form.addEventListener('input', () => {
  sendBox.hidden = true;
  message.textContent = '';
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) menuToggle.click();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const phone = form.elements.phone;
  const digits = phone.value.replace(/[\s-]/g, '');
  phone.setCustomValidity(/^0\d{8,9}$/.test(digits) ? '' : 'กรุณากรอกเบอร์โทร 9–10 หลัก ขึ้นต้นด้วย 0');
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  if (CONFIG.endpoint) {
    submitBtn.disabled = true;
    message.textContent = 'กำลังส่ง…';
    try {
      const res = await fetch(CONFIG.endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      message.textContent = 'ส่งคำขอแล้ว ทีมงานจะติดต่อกลับ';
    } catch {
      message.textContent = 'ส่งไม่สำเร็จ กรุณาลองใหม่ หรือติดต่อทางโทรศัพท์';
    }
    submitBtn.disabled = false;
    return;
  }

  summary.textContent = [
    'แจ้งขายน้ำมันใช้แล้ว (OILORA)',
    `ชื่อ: ${data.get('name')}`,
    `โทร: ${digits}`,
    `อีเมล: ${data.get('email') || '-'}`,
    `บริการ: ${data.get('service')}`,
    `ปริมาณ: ${data.get('amount')}`,
    `รายละเอียด: ${data.get('details')}`
  ].join('\n');
  document.getElementById('mailBtn').href =
    `mailto:${CONFIG.email}?subject=${encodeURIComponent('แจ้งขายน้ำมันใช้แล้ว')}&body=${encodeURIComponent(summary.textContent)}`;
  sendBox.hidden = false;
  message.textContent = 'ยังไม่ได้ส่ง: คัดลอกข้อความ หรือกดส่งทางอีเมล';
});

document.getElementById('copyBtn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(summary.textContent);
    message.textContent = 'คัดลอกแล้ว นำไปวางในแชตหรืออีเมลได้เลย';
  } catch {
    getSelection().selectAllChildren(summary);
    message.textContent = 'คัดลอกอัตโนมัติไม่ได้ กรุณากดค้างที่ข้อความแล้วคัดลอก';
  }
});

// เครื่องคำนวณราคา
const litres = document.getElementById('litres');
function updateCalc() {
  const n = Number(litres.value);
  document.getElementById('litresOut').textContent = n;
  document.getElementById('moneyOut').textContent = (n * CONFIG.pricePerLitre).toLocaleString('th-TH');
  document.getElementById('liquid').style.height = `${n}%`;
}
document.getElementById('rateNote').textContent =
  `คิดจากราคาตัวอย่าง ${CONFIG.pricePerLitre} บาท/ลิตร ราคาจริงขึ้นกับคุณภาพน้ำมัน`;
litres.addEventListener('input', updateCalc);
updateCalc();

document.getElementById('useLitres').addEventListener('click', () => {
  const n = Number(litres.value);
  form.elements.amount.selectedIndex = n < 5 ? 1 : n <= 20 ? 2 : n <= 50 ? 3 : 4;
  sendBox.hidden = true;
  document.getElementById('contact').scrollIntoView();
});

// ภาพเคลื่อนไหวเมื่อเลื่อนถึง
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!still && 'IntersectionObserver' in window) {
  const watcher = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
      watcher.unobserve(e.target);
      if (e.target.id === 'goal') {
        const start = performance.now();
        const tick = now => {
          const p = Math.max(0, Math.min((now - start) / 1500, 1));
          e.target.textContent = Math.round(500 * p);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      } else {
        e.target.animate(
          [{ opacity: 0, translate: '0 30px' }, { opacity: 1, translate: '0 0' }],
          { duration: 600, delay: i * 120, easing: 'ease-out', fill: 'backwards' });
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.value-card, .step, .service-card, #goal').forEach(el => watcher.observe(el));
}

// จำลองกระบวนการทำงานทีละขั้น
const stepBox = document.querySelector('.steps');
const stepCards = [...stepBox.querySelectorAll('.step')];
const statuses = ['กำลังรับน้ำมันเข้าถัง', 'กำลังตรวจหาสิ่งปนเปื้อน', 'โรงงานกำลังแปรรูป', 'กำลังขนส่งพลังงานไปใช้งาน'];
stepBox.insertAdjacentHTML('beforebegin', `
  <div class="flow">
    <button type="button" class="btn btn-primary" id="playBtn">เล่นการทำงาน</button>
    <p id="flowText" role="status">กดปุ่ม หรือกดที่การ์ดเพื่อดูแต่ละขั้น</p>
    <div class="pipe"><div class="pipe-fill"></div><span class="runner">💧</span></div>
  </div>`);
const playBtn = document.getElementById('playBtn');
let current = 0;
let timer = null;

function showStep(i) {
  current = i;
  stepCards.forEach((card, n) => {
    card.classList.toggle('active', n === i);
    card.classList.toggle('done', n < i);
  });
  const x = `${(i + 0.5) * 25}%`;
  document.querySelector('.pipe-fill').style.width = x;
  document.querySelector('.runner').style.left = x;
  document.getElementById('flowText').textContent = `ขั้นที่ ${i + 1}: ${statuses[i]}`;
}
function stopFlow() {
  clearInterval(timer);
  timer = null;
  playBtn.textContent = 'เล่นการทำงาน';
}
function startFlow(from) {
  stopFlow();
  showStep(from);
  timer = setInterval(() => showStep((current + 1) % stepCards.length), 2800);
  playBtn.textContent = 'หยุดชั่วคราว';
}

playBtn.addEventListener('click', () => timer ? stopFlow() : startFlow(current));
stepCards.forEach((card, i) => {
  card.tabIndex = 0;
  const pick = () => { stopFlow(); showStep(i); };
  card.addEventListener('click', pick);
  card.addEventListener('keydown', e => { if (e.key === 'Enter') pick(); });
});
document.querySelector('.hero a[href="#process"]').addEventListener('click', () => startFlow(0));

// เริ่มเล่นเองครั้งแรกเมื่อเลื่อนมาถึง
if (!still && 'IntersectionObserver' in window) {
  const starter = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    starter.disconnect();
    if (!timer) startFlow(0);
  }, { threshold: 0.4 });
  starter.observe(stepBox);
}
