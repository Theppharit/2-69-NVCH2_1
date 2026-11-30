// ThinkOfYou homepage clone – basic interactions only (static, no backend)

const button = document.getElementById("createBtn");
const message = document.getElementById("ctaMessage");
const confetti = document.getElementById("confetti");
const postcard = document.getElementById("postcard");

const messages = [
  "Coming soon: your own postcard is on its way!",
  "The postcard builder isn't ready yet. Check back soon.",
  "Thinking of you too! The builder is coming soon."
];
const symbols = ["♥", "✿", "✦", "♡"];
const colors = ["#e8505b", "#ffb3c6", "#f4a261", "#c93a47"];
let clickCount = 0;

function launchConfetti(count = 28) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.fontSize = 14 + Math.random() * 22 + "px";
    piece.style.color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = 2.2 + Math.random() * 2 + "s";
    piece.style.animationDelay = Math.random() * 0.4 + "s";
    confetti.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

button.addEventListener("click", () => {
  message.textContent = messages[clickCount % messages.length];
  clickCount++;
  launchConfetti();
});

// Postcard gently tilts toward the pointer (desktop only)
if (window.matchMedia("(hover: hover) and (min-width: 721px)").matches) {
  postcard.addEventListener("mousemove", (e) => {
    const r = postcard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    postcard.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
  });
  postcard.addEventListener("mouseleave", () => {
    postcard.style.transform = "";
  });
}
