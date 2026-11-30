const grid = document.getElementById("grid");
function render(list) {
  grid.innerHTML = list.map(p => `
    <article class="pin">
      <div class="img" style="height:${p.h}px;background:${p.color}"></div>
      <button class="save">บันทึก</button>
      <div class="title">${p.title}</div>
      <div class="by">${p.by}</div>
    </article>`).join("");
}
render(PINS);

grid.addEventListener("click", e => {
  if (!e.target.classList.contains("save")) return;
  const b = e.target, done = b.classList.toggle("done");
  b.textContent = done ? "บันทึกแล้ว" : "บันทึก";
  b.style.opacity = done ? 1 : "";
});

document.getElementById("q").addEventListener("input", e => {
  const q = e.target.value.trim();
  render(PINS.filter(p => p.title.includes(q)));
});

document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
  document.querySelectorAll(".chip").forEach(x => x.classList.remove("on"));
  c.classList.add("on");
  const k = c.dataset.k;
  render(k ? PINS.filter(p => p.title.includes(k)) : PINS);
}));
