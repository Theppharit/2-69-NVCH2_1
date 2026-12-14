const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('navLinks');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));
document.querySelectorAll('.add-btn').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('productSelect').value=btn.dataset.product;document.getElementById('order').scrollIntoView({behavior:'smooth'});}));
document.getElementById('orderForm').addEventListener('submit',function(e){
 e.preventDefault();
 if(!this.reportValidity()) return;
 const data=new FormData(this);
 const msg=document.getElementById('formMessage');
 msg.textContent=`ส่งคำสั่งซื้อเบื้องต้นสำเร็จ! ขอบคุณคุณ${data.get('fullname')} ทีมงานจะติดต่อกลับเพื่อยืนยันคำสั่งซื้อ`;
 this.reset();
});
