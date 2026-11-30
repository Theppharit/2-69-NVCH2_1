// Page-specific behaviour. Each block only runs if its elements exist.
// Template category filter
const chips=document.querySelectorAll("[data-filter]");
chips.forEach(c=>c.addEventListener("click",()=>{
  chips.forEach(x=>x.classList.toggle("on",x===c));
  const f=c.dataset.filter;
  document.querySelectorAll(".thumb[data-cat]").forEach(t=>{t.hidden=f!=="all"&&t.dataset.cat!==f});
}));
// Pricing monthly/yearly toggle
const prices={month:{pro:"฿299",team:"฿599"},year:{pro:"฿199",team:"฿449"}};
document.querySelectorAll("[data-billing]").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll("[data-billing]").forEach(x=>x.classList.toggle("on",x===b));
  const p=prices[b.dataset.billing];
  document.querySelectorAll("[data-plan]").forEach(el=>el.firstChild.textContent=p[el.dataset.plan]);
}));
