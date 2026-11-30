$("#featured").innerHTML=CHANNELS.slice(0,8).map(channelCard).join("");
$("#cats").innerHTML=CATEGORIES.map(catCard).join("");
const board=a=>a.map((r,i)=>`<li><span>${i+1}</span><b>${r[0]}</b><em>${r[1]}</em></li>`).join("");
$("#top-ch").innerHTML=board(TOP_CHANNELS);$("#top-gf").innerHTML=board(TOP_GIFTERS);
renderLayout("home");
