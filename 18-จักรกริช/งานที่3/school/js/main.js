// เมนูมือถือ
const btn=document.querySelector('.menu-btn'),nav=document.querySelector('.nav');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});

// ค้นหา + กรองหมวดหมู่ (หน้าแรก)
const cards=[...document.querySelectorAll('#list .card')],q=document.getElementById('q'),chips=document.getElementById('chips');
let cat='all';
function filter(){
  const k=(q?.value||'').trim().toLowerCase();let n=0;
  cards.forEach(c=>{const ok=(cat==='all'||c.dataset.t===cat)&&c.textContent.toLowerCase().includes(k);c.hidden=!ok;if(ok)n++});
  document.getElementById('empty').hidden=n>0;
}
if(q){q.addEventListener('input',filter);
  chips.addEventListener('click',e=>{if(!e.target.dataset.f)return;cat=e.target.dataset.f;
    chips.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===e.target));filter()})}

// ตัวเลขนับขึ้น
const nums=document.querySelectorAll('[data-n]');
if(nums.length){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  const t=+e.target.dataset.n;let v=0;const s=Math.max(1,Math.round(t/50));
  const id=setInterval(()=>{v=Math.min(t,v+s);e.target.textContent=v.toLocaleString();if(v>=t)clearInterval(id)},30)}));
  nums.forEach(n=>io.observe(n))}

// ฟอร์มติดต่อ (ต้นแบบ ยังไม่ส่งข้อมูลจริง)
const f=document.getElementById('contact-form');
if(f)f.addEventListener('submit',e=>{e.preventDefault();document.getElementById('ok').hidden=false;f.reset()});
