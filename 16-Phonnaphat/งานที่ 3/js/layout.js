// ส่วนที่ใช้ร่วมกันทุกหน้า: แถบเมนูและการ์ดวิดีโอ
const $ = s => document.querySelector(s);
const menu = [['index','หน้าแรก'],['live','ไลฟ์สด'],['upload','อัปโหลด'],['channel','ช่องของฉัน'],['earnings','รายได้']];
document.body.insertAdjacentHTML('afterbegin', `<header><a class="logo" href="index.html">ดูเพลิน</a>
<form action="index.html"><input name="q" type="search" placeholder="ค้นหาคลิปหรือช่อง" aria-label="ค้นหา"></form>
<nav>${menu.map(([p,t])=>`<a href="${p}.html" ${document.body.dataset.page===p?'aria-current="page"':''}>${t}</a>`).join('')}</nav></header>`);
function renderCards(list){
  $('#grid').innerHTML = list.map(v=>`<a class="card" href="watch.html?id=${v.id}"><span class="thumb" style="--h:${v.hue};--e:'${v.icon}'"><span class="time">${v.time}</span></span><div class="info"><span class="avatar" aria-hidden="true">${v.channel[0]}</span><div><h3>${v.title}</h3><small>${v.channel}<br>ดู ${v.views} ครั้ง</small></div></div></a>`).join('') || '<p>ไม่พบคลิป ลองคำค้นอื่น</p>';
}
function addLine(text){
  const li=document.createElement('li'); li.textContent=text; $('#list').append(li);
}
