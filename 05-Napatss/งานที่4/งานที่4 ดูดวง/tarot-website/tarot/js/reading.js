const TOPICS = {love:"ความรัก",work:"การงาน",money:"การเงิน",study:"การเรียน",health:"สุขภาพ"};
const key = new URLSearchParams(location.search).get("topic");
const topic = Object.hasOwn(TOPICS, key) ? TOPICS[key] : "ภาพรวม";
const POS = ["อดีต","ปัจจุบัน","อนาคต"];
const $ = id => document.getElementById(id);
let picked = 0;
let chosen = [];

function start() {
  picked = 0;
  chosen = [];
  $("title").textContent = "เปิดไพ่เรื่อง" + topic;
  $("status").textContent = "เลือกไพ่ 3 ใบ (0/3)";
  $("slots").innerHTML = $("result").innerHTML = $("deck").innerHTML = "";
  $("deck").hidden = false;
  $("again").hidden = true;
  const deck = [...CARDS];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  deck.forEach((card, i) => {
    const b = document.createElement("button");
    b.className = "back";
    b.style.animationDelay = i * 0.03 + "s";
    b.textContent = "☾";
    b.setAttribute("aria-label", "ไพ่ใบที่ " + (i + 1));
    b.onclick = () => pick(b, card);
    $("deck").append(b);
  });
}

function pick(button, [name, icon, meaning]) {
  if (picked >= 3) return;
  button.disabled = true;
  const pos = POS[picked++];
  chosen.push({ name, meaning });
  $("slots").insertAdjacentHTML("beforeend", `<div class="card"><b>${icon}</b>${name}<small>${pos}</small></div>`);
  $("result").insertAdjacentHTML("beforeend", `<h3>${pos}: ${name}</h3><p>${meaning}</p>`);
  $("status").textContent = `เลือกไพ่ 3 ใบ (${picked}/3)`;
  if (picked === 3) {
    $("deck").hidden = true;
    $("again").hidden = false;
    $("status").textContent = "คำทำนายของคุณ";
    summarize();
  }
}
// สรุปจากไพ่ 3 ใบที่สุ่มได้
function summarize() {
  const [past, now, next] = chosen;
  $("result").insertAdjacentHTML("beforeend", `<section class="summary">
    <h2>สรุปคำทำนายเรื่อง${topic}</h2>
    <p>ที่ผ่านมา (${past.name}): ${past.meaning}</p>
    <p>ตอนนี้ (${now.name}): ${now.meaning}</p>
    <p>ต่อจากนี้ (${next.name}): ${next.meaning}</p>
    <p><strong>ข้อคิด:</strong> นำบทเรียนจากไพ่${past.name} มาใช้กับสถานการณ์ของไพ่${now.name} เพื่อเตรียมรับสิ่งที่ไพ่${next.name}บอกไว้</p>
  </section>`);
}
$("again").onclick = start;
start();
