const c=CHANNELS[+new URLSearchParams(location.search).get("id")]||CHANNELS[0];
document.title=c.name+" | StreamHub";
$("#info").innerHTML=`${avatar(c)}<div><b>${c.title}</b><br><span style="color:var(--muted)">${c.name} · ${c.cat} · ${fmt(c.views)} คนดู</span></div><button class="btn primary" style="margin-left:auto">ติดตาม</button>`;
$("#player").style.background=grad(c.hue);
const msgs=$("#msgs");
function add(u,t){msgs.insertAdjacentHTML("beforeend",`<p><b>${u}</b> ${t.replace(/</g,"&lt;")}</p>`);msgs.scrollTop=msgs.scrollHeight}
[["mod_ploy","ยินดีต้อนรับเข้าห้องแชท"],["guest88","สู้ๆ ครับ!"]].forEach(m=>add(...m));
$("#chat-form").addEventListener("submit",e=>{e.preventDefault();const i=$("#chat-in");if(i.value.trim())add("คุณ",i.value);i.value=""});
renderLayout("");
