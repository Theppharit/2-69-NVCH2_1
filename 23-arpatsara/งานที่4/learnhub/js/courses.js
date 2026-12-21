let active=new URLSearchParams(location.search).get("cat")||"ทั้งหมด";
function draw(){
  const list=active==="ทั้งหมด"?COURSES:COURSES.filter(c=>c.cat===active);
  $("#chips").innerHTML=["ทั้งหมด",...CATS.map(c=>c.name)].map(n=>`<button class="chip ${n===active?"on":""}" data-n="${n}">${n}</button>`).join("");
  $("#list").innerHTML=list.map(courseCard).join("");
}
$("#chips").addEventListener("click",e=>{if(e.target.dataset.n){active=e.target.dataset.n;draw()}});
draw();renderLayout("courses");
