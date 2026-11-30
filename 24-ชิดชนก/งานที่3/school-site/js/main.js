// เมนูมือถือ
const burger=document.querySelector('.burger'),menu=document.querySelector('.menu');
burger&&burger.addEventListener('click',()=>menu.classList.toggle('open'));
// แท็บ
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.tab,.tp').forEach(e=>e.classList.remove('on'));
  b.classList.add('on');document.getElementById(b.dataset.t).classList.add('on');
}));
