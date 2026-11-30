// wheel.js : วงล้อสุ่มรายชื่อ
const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const input = document.getElementById('entries');
const spinBtn = document.getElementById('spin');
const dlg = document.getElementById('result');
const history = document.getElementById('history');
const COLORS = ['#0f5c4d','#f4c430','#ef6f55','#1b7d69','#e9a23b','#3a9d8a','#d9553d','#7bc4b3'];
const LIGHT = [1, 4, 7]; // สีอ่อน ใช้ตัวอักษรเข้ม
const TAU = Math.PI * 2;
let items = [], rot = 0, spinning = false, winnerIdx = -1;

function readItems() {
  items = input.value.split('\n').map(s => s.trim()).filter(Boolean);
  if (!items.length) items = ['(ว่าง)'];
}
function draw() {
  const size = canvas.width, c = size / 2, r = c - 6, a = TAU / items.length;
  ctx.clearRect(0, 0, size, size);
  items.forEach((t, i) => {
    const s = rot + i * a, k = i % COLORS.length;
    ctx.beginPath(); ctx.moveTo(c, c); ctx.arc(c, c, r, s, s + a); ctx.closePath();
    ctx.fillStyle = COLORS[k]; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); ctx.translate(c, c); ctx.rotate(s + a / 2);
    ctx.fillStyle = LIGHT.includes(k) ? '#10302b' : '#fff';
    ctx.font = `600 ${Math.max(22, Math.min(44, 440 / items.length))}px Sarabun`;
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillText(t.length > 16 ? t.slice(0, 15) + '…' : t, r - 36, 0);
    ctx.restore();
  });
}
function spin() {
  if (spinning) return;
  readItems(); spinning = true; spinBtn.disabled = true;
  const start = rot, total = TAU * (5 + Math.random() * 3) + Math.random() * TAU;
  const dur = 5000, t0 = performance.now();
  function frame(now) {
    const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4);
    rot = start + total * e; draw();
    if (p < 1) return requestAnimationFrame(frame);
    spinning = false; spinBtn.disabled = false; finish();
  }
  requestAnimationFrame(frame);
}
function finish() {
  const a = TAU / items.length;
  const pos = ((-Math.PI / 2 - rot) % TAU + TAU) % TAU; // ลูกศรชี้ด้านบน
  winnerIdx = Math.floor(pos / a);
  document.getElementById('winner').textContent = items[winnerIdx];
  const li = document.createElement('li'); li.textContent = items[winnerIdx];
  history.prepend(li);
  dlg.showModal();
}
spinBtn.addEventListener('click', spin);
input.addEventListener('input', () => { readItems(); draw(); });
document.getElementById('shuffle').addEventListener('click', () => {
  readItems();
  for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }
  input.value = items.join('\n'); draw();
});
document.getElementById('clear-history').addEventListener('click', () => history.innerHTML = '');
document.getElementById('close').addEventListener('click', () => {
  if (document.getElementById('remove').checked && winnerIdx > -1) {
    items.splice(winnerIdx, 1); input.value = items.join('\n'); readItems(); draw();
  }
  dlg.close();
});
readItems(); draw();
