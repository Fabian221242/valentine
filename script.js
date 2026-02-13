const screens = document.querySelectorAll(".screen");

function showScreen(id) {
  screens.forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* Start navigation */
document.getElementById("yesBtn").addEventListener("click", () => showScreen("yesScreen"));
document.getElementById("noBtn").addEventListener("click", () => showScreen("noScreen"));
document.getElementById("tryAgain").addEventListener("click", () => showScreen("start"));

/* Gifts navigation */
document.getElementById("gift1Btn").addEventListener("click", () => showScreen("gift1"));
document.getElementById("gift2Btn").addEventListener("click", () => showScreen("gift2"));
document.getElementById("gift3Btn").addEventListener("click", () => showScreen("gift3"));

document.getElementById("toGift2").addEventListener("click", () => showScreen("gift2"));
document.getElementById("toGift3").addEventListener("click", () => showScreen("gift3"));

document.querySelectorAll("[data-back]").forEach(btn => {
  btn.addEventListener("click", () => showScreen(btn.dataset.back));
});

/* Gift 3 image preview */
const input = document.getElementById("photoInput");
const preview = document.getElementById("preview");
const placeholder = document.getElementById("placeholder");

input.addEventListener("change", () => {
  const file = input.files?.[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  preview.src = url;
  preview.style.display = "block";
  placeholder.style.display = "none";
});

/* NO button dodge */
const noWrap = document.getElementById("noWrap");
const noBtn = document.getElementById("noBtn");
const startButtons = document.getElementById("startButtons");

function clamp(v, min, max){ return Math.max(min, Math.min(max, v)); }

function moveNoButtonAwayFrom(x, y){
  const area = startButtons.getBoundingClientRect();
  const wrap = noWrap.getBoundingClientRect();

  const maxX = Math.max(0, area.width - wrap.width);
  const maxY = 70;

  let nx = Math.random() * maxX;
  let ny = (Math.random() * maxY) - maxY/2;

  const fx = x - area.left;
  const fy = y - area.top;

  const dx = nx - fx;
  const dy = ny - fy;
  const dist = Math.hypot(dx, dy);

  if (dist < 120){
    nx = clamp(fx + (dx >= 0 ? 150 : -150), 0, maxX);
    ny = clamp(fy + (dy >= 0 ? 55 : -55), -maxY/2, maxY/2);
  }

  nx = clamp(nx + (Math.random()*24 - 12), 0, maxX);
  ny = clamp(ny + (Math.random()*18 - 9), -maxY/2, maxY/2);

  noWrap.style.transform = `translate(${nx}px, ${ny}px)`;
}

noBtn.addEventListener("pointerenter", (e) => {
  moveNoButtonAwayFrom(e.clientX, e.clientY);
});

noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  const t = e.touches[0];
  moveNoButtonAwayFrom(t.clientX, t.clientY);
}, { passive:false });

/* Floating hearts */
const floatLayer = document.getElementById("floatLayer");
const hearts = ["❤","💗","💖","💞","💕"];

function spawnHeart() {
  const h = document.createElement("div");
  h.className = "float-heart";
  h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  h.style.left = (Math.random() * 100) + "vw";
  h.style.setProperty("--drift", (Math.random() * 90 - 45) + "px");
  h.style.animationDuration = (6 + Math.random() * 7) + "s";
  h.style.fontSize = (14 + Math.random() * 18) + "px";
  floatLayer.appendChild(h);
  setTimeout(() => h.remove(), 15000);
}
setInterval(spawnHeart, 650);
