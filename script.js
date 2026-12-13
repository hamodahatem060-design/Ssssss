const $ = (selector) => document.querySelector(selector);
const game = $("#game");
const battlefield = $("#battlefield");
const toast = $("#toast");

let coins = 248;
let gems = 12;
let castleHp = 1850;
let maxHp = 1850;
let wave = 3;
let speed = 1;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1100);
}

function updateResources() {
  $("#coins").textContent = coins.toLocaleString();
  $("#gems").textContent = gems;
  $("#healthText").textContent = castleHp.toLocaleString();
  $("#castleHp").style.width = `${Math.max(0, castleHp / maxHp * 100)}%`;
}

$("#attackButton").addEventListener("click", () => {
  const enemies = [...document.querySelectorAll(".enemy")];
  const targets = enemies.slice(-2);
  targets.forEach((enemy, index) => {
    const arrow = document.createElement("div");
    arrow.className = "arrow";
    arrow.style.left = `${battlefield.clientWidth * 0.5 - 20}px`;
    arrow.style.bottom = `${battlefield.clientHeight * 0.48 + index * 20}px`;
    battlefield.appendChild(arrow);

    const rect = enemy.getBoundingClientRect();
    const fieldRect = battlefield.getBoundingClientRect();
    const dx = rect.left - fieldRect.left - battlefield.clientWidth * 0.5;
    const dy = rect.top - fieldRect.top - battlefield.clientHeight * 0.48;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(-dy, dx) * 180 / Math.PI;

    arrow.animate([
      { transform: `rotate(${angle}deg) translateX(0)`, opacity: 1 },
      { transform: `rotate(${angle}deg) translateX(${distance}px)`, opacity: 1 }
    ], { duration: 350 / speed, easing: "ease-out" }).finished.then(() => {
      arrow.remove();
      enemy.classList.add("flash");
      const hp = enemy.querySelector(".hp span");
      hp.style.width = `${Math.max(18, parseFloat(hp.style.width || "72") - 19)}%`;
      setTimeout(() => enemy.classList.remove("flash"), 220);
    });
  });
  coins += 3;
  updateResources();
});

$("#upgradeButton").addEventListener("click", () => {
  if (coins < 120) {
    showToast("Need more coins!");
    return;
  }
  coins -= 120;
  maxHp += 250;
  castleHp = maxHp;
  updateResources();
  $(".castle").classList.add("flash");
  setTimeout(() => $(".castle").classList.remove("flash"), 400);
  showToast("Castle upgraded!");
});

$("#heroButton").addEventListener("click", () => {
  if (gems < 8) {
    showToast("Need more gems!");
    return;
  }
  gems -= 8;
  wave += 1;
  $("#wave").textContent = wave;
  updateResources();
  showToast("Hero unleashed!");
});

$("#gemButton").addEventListener("click", () => showToast("Gem shop"));

$("#speedButton").addEventListener("click", () => {
  speed = speed === 1 ? 2 : speed === 2 ? 3 : 1;
  $("#speedButton b").textContent = `×${speed}`;
  showToast(`Speed ×${speed}`);
});

setInterval(() => {
  castleHp = Math.max(0, castleHp - 2);
  updateResources();
  if (castleHp === 0) {
    castleHp = maxHp;
    wave += 1;
    $("#wave").textContent = wave;
    showToast("Wave cleared!");
  }
}, 1200);

updateResources();
