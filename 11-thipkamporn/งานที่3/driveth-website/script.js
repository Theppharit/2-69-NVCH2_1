// Form submission
const form = document.getElementById("registerForm");
const formSuccess = document.getElementById("formSuccess");
const appRef = document.getElementById("appRef");
const confirmPhone = document.getElementById("confirmPhone");
const resetFormBtn = document.getElementById("resetFormBtn");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = document.getElementById("phone").value.trim();
  const randomId = Math.floor(100000 + Math.random() * 900000);
  appRef.textContent = `DTH-${randomId}`;
  confirmPhone.textContent = phone;
  form.classList.add("hidden");
  formSuccess.classList.remove("hidden");
});

resetFormBtn.addEventListener("click", () => {
  form.reset();
  formSuccess.classList.add("hidden");
  form.classList.remove("hidden");
});

// Earnings Calculator
const calcCity = document.getElementById("calcCity");
const calcCar = document.getElementById("calcCar");
const calcHours = document.getElementById("calcHours");
const calcDays = document.getElementById("calcDays");
const hoursVal = document.getElementById("hoursVal");
const daysVal = document.getElementById("daysVal");
const weeklyEarnings = document.getElementById("weeklyEarnings");
const monthlyEarnings = document.getElementById("monthlyEarnings");

function updateEarnings() {
  const cityMult = parseFloat(calcCity.value);
  const hourlyRate = parseFloat(calcCar.value);
  const hours = parseInt(calcHours.value, 10);
  const days = parseInt(calcDays.value, 10);

  hoursVal.textContent = hours;
  daysVal.textContent = days;

  const weekly = Math.round(hourlyRate * cityMult * hours * days);
  const monthly = weekly * 4;

  weeklyEarnings.textContent = `฿${weekly.toLocaleString("th-TH")}`;
  monthlyEarnings.textContent = `฿${monthly.toLocaleString("th-TH")}`;
}

[calcCity, calcCar, calcHours, calcDays].forEach((el) => {
  el.addEventListener("input", updateEarnings);
});
updateEarnings();

// Tabs
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    tabContents.forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Checklist Progress
const chkItems = document.querySelectorAll(".chk-item");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

function updateProgress() {
  const total = chkItems.length;
  const checked = document.querySelectorAll(".chk-item:checked").length;
  const pct = Math.round((checked / total) * 100);
  progressText.textContent = `${checked} / ${total} รายการ (${pct}%)`;
  progressFill.style.width = `${pct}%`;
}

chkItems.forEach((item) => item.addEventListener("change", updateProgress));
updateProgress();

// FAQ Accordion
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.parentElement.classList.toggle("open");
  });
});
