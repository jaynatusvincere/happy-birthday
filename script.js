const audio = document.getElementById("song");
const mainCard = document.getElementById("mainCard");
const opening = document.getElementById("opening");
const openBtn = document.getElementById("openBtn");

// SHOW KONTEN + AUTO MUSIK
openBtn.addEventListener("click", () => {
  opening.style.display = "none";
  mainCard.style.display = "block";
  audio.volume = 1;
  audio.play().catch(() => {}); // memastikan tidak error autoplay
  setInterval(createLove, 550);
});

// LOVE JATUH
function createLove() {
  const love = document.createElement("div");
  love.classList.add("love");
  love.innerHTML = "💗";
  love.style.left = Math.random() * 100 + "vw";
  love.style.fontSize = Math.random() * 15 + 15 + "px";
  document.body.appendChild(love);
  setTimeout(() => love.remove(), 4000);
}