// ข้อมูลตัวอย่าง เปลี่ยนเป็นของจริงได้ที่นี่
const products = [
  {name:'Ember', type:'ชาย', note:'อำพัน พริกไทยดำ ไม้ซีดาร์', price:1290, color:'#e8781a'},
  {name:'Bloom', type:'หญิง', note:'กุหลาบ พีโอนี มัสก์ขาว', price:1190, color:'#e0527a'},
  {name:'Tide', type:'ยูนิเซ็กส์', note:'เกลือทะเล มะกรูด หญ้าแฝก', price:1390, color:'#1c9fb5'},
  {name:'Oud Night', type:'ยูนิเซ็กส์', note:'ไม้กฤษณา วานิลลา หนัง', price:1890, color:'#7a4bc2'},
  {name:'Velvet', type:'หญิง', note:'เชอร์รี อัลมอนด์ ทองกา', price:1490, color:'#b3203f'},
  {name:'Forest', type:'ชาย', note:'สน มอส กระวาน', price:1350, color:'#2f8f5b'},
  {name:'Sakura', type:'หญิง', note:'ซากุระ ลูกพีช มัสก์', price:1250, color:'#f28ab2'},
  {name:'Jasmine Dawn', type:'หญิง', note:'มะลิ กระดังงา ไม้จันทน์', price:1320, color:'#c9a227'},
  {name:'Vanilla Silk', type:'หญิง', note:'วานิลลา คาราเมล ดอกส้ม', price:1450, color:'#c98b52'},
  {name:'Steel', type:'ชาย', note:'ลาเวนเดอร์ แอปเปิลเขียว อำพัน', price:1290, color:'#5f7d99'},
  {name:'Leather Road', type:'ชาย', note:'หนัง ยาสูบ เครื่องเทศ', price:1690, color:'#8a4b2a'},
  {name:'Citrus Pop', type:'ยูนิเซ็กส์', note:'เลมอน ส้มยูซุ ขิง', price:990, color:'#d9a400'},
  {name:'Green Tea', type:'ยูนิเซ็กส์', note:'ชาเขียว มินต์ ตะไคร้', price:1090, color:'#6a9f3a'},
  {name:'Rain', type:'ยูนิเซ็กส์', note:'ไอฝน ใบไม้เปียก ซีดาร์', price:1390, color:'#4a68c4'}
];
const news = [['21 ธ.ค. 2569','เปิดตัวคอลเลกชันส่งท้ายปี'],['10 ธ.ค. 2569','วิธีฉีดน้ำหอมให้ติดทนในอากาศร้อน'],['1 ธ.ค. 2569','ชุดของขวัญมาแล้ว'],['15 พ.ย. 2569','รู้จัก Top, Middle และ Base note'],['2 พ.ย. 2569','Tide กลับมาเติมสต็อก'],['20 ต.ค. 2569','เวิร์กช็อปผสมกลิ่นครั้งแรก']];
const $ = id => document.getElementById(id);
const baht = n => '฿' + n.toLocaleString();

document.querySelectorAll('[data-news]').forEach(box => {
  box.innerHTML = news.slice(0, box.dataset.news).map(([d,t]) => `<article class="card"><div class="thumb"></div><small>${d}</small><h3>${t}</h3></article>`).join('');
});

if ($('hero')) {
  const slides = [['กลิ่นที่เป็นคุณ','น้ำหอมติดทน สำหรับวันที่อยากให้คนจำได้','#e8781a'],['คอลเลกชัน Bloom','ดอกไม้สดชื่น ใส่ได้ทุกวัน','#e0527a'],['Oud Night','ลุ่มลึกสำหรับค่ำคืนพิเศษ','#7a4bc2']];
  let i = 0;
  const show = n => {
    i = n; const [t,p,c] = slides[n];
    $('heroTitle').textContent = t; $('heroText').textContent = p;
    $('hero').style.setProperty('--c', c);
    document.body.style.setProperty('--flower', ['#f0b35a','#f4a6bd','#b59ae8'][n]);
    [...$('dots').children].forEach((d,k) => d.classList.toggle('on', k===n));
  };
  slides.forEach((_,k) => { const b = document.createElement('button'); b.ariaLabel = 'สไลด์ '+(k+1); b.onclick = () => show(k); $('dots').append(b); });
  show(0);
  $('prev').onclick = () => show((i + slides.length - 1) % slides.length);
  $('next').onclick = () => show((i + 1) % slides.length);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => show((i+1) % slides.length), 5000);

  const pick = p => {
    document.body.style.setProperty('--flower', p.color);
    $('pName').textContent = p.name; $('pNote').textContent = p.note; $('pPrice').textContent = baht(p.price);
    document.querySelector('.picker').style.setProperty('--c', p.color);
    [...$('tabs').children].forEach(b => b.classList.toggle('on', b.textContent===p.name));
  };
  products.forEach(p => { const b = document.createElement('button'); b.textContent = p.name; b.onclick = () => pick(p); $('tabs').append(b); });
  pick(products[0]);
  show(0);
}

if ($('products')) {
  let count = 0;
  const render = f => $('products').innerHTML = products.filter(p => f==='all' || p.type===f).map(p =>
    `<article class="card" style="--c:${p.color}"><div class="bottle"></div><h3>${p.name}</h3><p>${p.note}</p><p class="price">${baht(p.price)}</p><button class="btn add">ใส่ตะกร้า</button></article>`).join('');
  render('all');
  $('filters').onclick = e => {
    if (!e.target.dataset.f) return;
    [...$('filters').children].forEach(b => b.classList.toggle('on', b===e.target));
    render(e.target.dataset.f);
  };
  $('products').onclick = e => { if (e.target.matches('.add')) $('count').textContent = ++count; };
}

if ($('contact')) $('contact').onsubmit = e => { e.preventDefault(); $('sent').textContent = 'นี่เป็นเว็บตัวอย่าง ข้อความยังไม่ถูกส่งจริง'; e.target.reset(); };

const card = p => `<article class="card" style="--c:${p.color}"><div class="bottle"></div><h3>${p.name}</h3><p>${p.note}</p><p class="price">${baht(p.price)}</p><a class="btn" href="pages/shop.html">ดูที่ร้าน</a></article>`;
if ($('best')) $('best').innerHTML = products.slice(0,4).map(card).join('');

// ค่อย ๆ แสดงแต่ละส่วนเมื่อเลื่อนถึง
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target); } }));
  document.querySelectorAll('main section:not(.hero)').forEach(el => { el.classList.add('reveal','wait'); io.observe(el); });
}

if ($('login')) $('login').onsubmit = e => { e.preventDefault(); $('msg').textContent = 'หน้าตัวอย่าง ยังไม่มีระบบสมาชิก ข้อมูลไม่ถูกส่งหรือบันทึก'; e.target.reset(); };

// โปรยดอกไม้ทั่วหน้าหลัก สีเปลี่ยนตามกลิ่นที่เลือก
if ($('hero')) {
  const flower = `<svg viewBox="-12 -12 24 24">${[0,72,144,216,288].map(a => `<ellipse cy="-6" rx="4" ry="6" transform="rotate(${a})"/>`).join('')}<circle r="2.5" fill="#f3d999"/></svg>`;
  document.body.insertAdjacentHTML('beforeend', `<div class="bloom" aria-hidden="true">${Array.from({length:30}, (_,k) =>
    `<span style="left:${(k*31)%97}%;top:${(k*53)%95}%;width:${12+k%4*7}px;animation-duration:${11+k%6*2}s;animation-delay:-${k*1.7}s">${flower}</span>`).join('')}</div>`);
}
