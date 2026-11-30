let active=new URLSearchParams(location.search).get("cat")||"ทั้งหมด";
function draw(){
  const list=active==="ทั้งหมด"?CHANNELS:CHANNELS.filter(c=>c.cat===active);
  $("#chips").innerHTML=["ทั้งหมด",...CATEGORIES.map(c=>c.name)].map(n=>`<button class="chip ${n===active?"on":""}" data-n="${n}">${n}</button>`).join("");
  $("#list").innerHTML=list.length?list.map(channelCard).join(""):`<p style="color:var(--muted)">ยังไม่มีช่องที่ออนไลน์ในหมวดนี้ ลองเลือกหมวดอื่น</p>`;
}
$("#chips").addEventListener("click",e=>{if(e.target.dataset.n){active=e.target.dataset.n;draw()}});
draw();renderLayout("browse");
