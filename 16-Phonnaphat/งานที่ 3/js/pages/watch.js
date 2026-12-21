const v=VIDEOS.find(x=>x.id==new URLSearchParams(location.search).get('id'))||VIDEOS[0];
$('#title').textContent=v.title;
$('#meta').textContent=`${v.channel} ดู ${v.views} ครั้ง`;
$('#player').style.setProperty('--h',v.hue);
$('#play').onclick=e=>e.target.textContent=e.target.textContent==='เล่น'?'หยุด':'เล่น';
for(const [id,a,b] of [['#like','ถูกใจ','ถูกใจแล้ว'],['#sub','ติดตาม','ติดตามแล้ว']])
  $(id).onclick=e=>e.target.textContent=e.target.classList.toggle('on')?b:a;
$('#form').onsubmit=e=>{e.preventDefault();addLine(e.target[0].value);e.target.reset();};
renderCards(VIDEOS.filter(x=>x!==v).slice(0,3));
$('#player').style.setProperty('--e',`'${v.icon}'`);
