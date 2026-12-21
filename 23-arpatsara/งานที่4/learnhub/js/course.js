const c=COURSES[+new URLSearchParams(location.search).get("id")]||COURSES[0];
document.title=c.title+" | LearnHub";
const done=Math.round(c.lessons*c.progress/100);let cur=Math.min(done,c.lessons-1);
function draw(){
  $("#player").style.background=grad(c.hue);$("#player").innerHTML=`${icon(c.cat,"bg-icon")}<div class="play"><svg viewBox="0 0 24 24"><path d="M9 6.5v11l9-5.5z" fill="currentColor"/></svg></div><span>บทที่ ${cur+1}: พื้นที่เล่นวิดีโอ</span>`;
  $("#info").innerHTML=`<h2>${c.title}</h2><p>${c.teacher} · ${c.level} · ${c.lessons} บทเรียน</p><button class="btn primary" id="next" style="margin-top:12px">เรียนจบบทนี้</button>`;
  $("#list").innerHTML=Array.from({length:c.lessons},(_,i)=>`<button class="lesson ${i<done?"done":""} ${i===cur?"on":""}" data-i="${i}">บทที่ ${i+1}</button>`).join("");
}
document.addEventListener("click",e=>{
  if(e.target.dataset.i!==undefined){cur=+e.target.dataset.i;draw()}
  if(e.target.id==="next"){c.progress=Math.round((cur+1)/c.lessons*100);cur=Math.min(cur+1,c.lessons-1);location.hash="";draw()}
});
draw();renderLayout("");
