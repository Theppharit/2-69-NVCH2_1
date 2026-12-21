const q=(new URLSearchParams(location.search).get('q')||'').toLowerCase();
const found=VIDEOS.filter(v=>(v.title+v.channel).toLowerCase().includes(q));
$('#chips').innerHTML=['ทั้งหมด',...CATS].map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('');
$('#chips').onclick=e=>{
  if(e.target.tagName!=='BUTTON') return;
  [...$('#chips').children].forEach(b=>b.classList.toggle('on',b===e.target));
  const c=e.target.textContent;
  renderCards(found.filter(v=>c==='ทั้งหมด'||v.cat===c));
};
renderCards(found);
