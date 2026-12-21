$("#popular").innerHTML=COURSES.slice(0,8).map(courseCard).join("");
$("#cats").innerHTML=CATS.map(catCard).join("");
const board=a=>a.map((r,i)=>`<li><span>${i+1}</span><b>${r[0]}</b><em>${r[1]}</em></li>`).join("");
$("#top-st").innerHTML=board(TOP_STUDENTS);$("#top-tc").innerHTML=board(TOP_TEACHERS);
renderLayout("home");
