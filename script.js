let noClicks = 0;
let musicStarted = false;



const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const bear = document.getElementById("bear");
const music = document.getElementById("music");



document.getElementById("noBtn").addEventListener("click", function() {
  document.getElementById("mainTitle").style.display = "none";
  document.getElementById("mainText").style.display = "none";
});


const yesMessages = [
  "Yes 💖",
  "¿Estás seguraaaaa? 🥺",
  "dalee, decí que sii 💕",
  "ves como sooos 😭",
  "siii, dalee ❤️"
];

function startMusic() {
  if (!musicStarted) {
    music.volume = 0.09; // volumen suave
    music.play();
    musicStarted = true;
  }
}

noBtn.addEventListener("click", () => {
  startMusic();
  noClicks++;

  bear.src = "assets/img/sad-bear.mp4";
  bear.load();
  bear.play();

  const scale = 1 + noClicks * 0.25;
  yesBtn.style.transform = `scale(${scale})`;

  const index = Math.min(noClicks, yesMessages.length - 1);
  yesBtn.textContent = yesMessages[index];
});

yesBtn.addEventListener("click", () => {
  // guardar segundo actual de la canción
  if (music) {
    localStorage.setItem("musicTime", music.currentTime);
  }

  window.location.href = "yes.html";
});

