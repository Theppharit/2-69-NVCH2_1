const progress = document.createElement("div");
progress.className = "scroll-progress";
progress.setAttribute("aria-hidden", "true");
document.body.prepend(progress);

const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${percent}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

const revealTargets = document.querySelectorAll(
  ".intro-grid, .section-heading, .product-card, .exchange-art, .exchange-copy, .impact-grid > div, .step, .contact-copy, .contact-form"
);
revealTargets.forEach((element, index) => {
  element.classList.add("reveal");
  element.style.transitionDelay = `${(index % 3) * 90}ms`;
});
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("is-visible"));
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".heart").forEach(button => {
  button.addEventListener("click", () => {
    const saved = button.classList.toggle("saved");
    button.textContent = saved ? "♥" : "♡";
    button.setAttribute("aria-label", saved ? "ยกเลิกบันทึกสินค้า" : "บันทึกสินค้า");
  });
});

const serviceSelect = document.getElementById("service");
const messageField = document.getElementById("message");

document.querySelectorAll(".rent-button").forEach(button => {
  button.addEventListener("click", () => {
    serviceSelect.value = "เช่าเสื้อผ้า / Rental";
    messageField.value = `สนใจเช่าสินค้า: ${button.dataset.item}`;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    document.getElementById("fullname").focus({ preventScroll: true });
  });
});

document.getElementById("exchangeCta").addEventListener("click", () => {
  serviceSelect.value = "แลกเปลี่ยนเสื้อผ้า / Exchange";
});

const form = document.getElementById("actionForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", event => {
  event.preventDefault();
  status.className = "form-status";

  if (!form.checkValidity()) {
    form.reportValidity();
    status.textContent = "กรุณาตรวจสอบข้อมูลให้ถูกต้องและกรอกช่องที่จำเป็นให้ครบ / Please check the required fields.";
    status.classList.add("error");
    return;
  }

  const name = document.getElementById("fullname").value.trim();
  const service = serviceSelect.value;
  status.textContent = `ขอบคุณคุณ ${name}! รับคำขอ${service}ตัวอย่างเรียบร้อยแล้ว / Thank you! Your demo request has been received.`;
  form.reset();
});
