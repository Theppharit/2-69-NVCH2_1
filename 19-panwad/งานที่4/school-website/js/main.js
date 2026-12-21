document.documentElement.classList.add('js');

// เมนูบนมือถือ
const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
}
btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

// กรองหลักสูตรตามระดับชั้น
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(f => f.addEventListener('click', () => {
  filters.forEach(x => x.setAttribute('aria-pressed', x === f));
  document.querySelectorAll('[data-level]').forEach(card => {
    card.hidden = f.dataset.filter !== 'all' && card.dataset.level !== f.dataset.filter;
  });
}));

// ช่องค้นหา: ซ่อนรายการที่ไม่ตรงคำค้น
document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.trim();
  document.querySelector('[data-filter="all"]').click();
  let found = 0;
  document.querySelectorAll('.programs li, .news li').forEach(item => {
    item.hidden = !item.textContent.includes(q);
    if (!item.hidden) found++;
  });
  document.getElementById('empty').hidden = found > 0;
});
