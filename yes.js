const music = document.getElementById("music");
const container = document.querySelector(".container");
const loveSection = document.getElementById("love-section");
const typeText = document.getElementById("typeText");
const options = document.getElementById("options");
const hint = document.getElementById("hint");

const loveTitle = document.getElementById("love-title");
const loveListItems = document.querySelectorAll("#love-list li");

const openLetterBtn = document.getElementById("open-letter");
const letterOverlay = document.getElementById("letter-overlay");
const closeLetterBtn = document.getElementById("close-letter");

/* ---------- MÚSICA ---------- */
window.addEventListener("load", () => {
  const savedTime = localStorage.getItem("musicTime");
  music.volume = 0.09;

  if (savedTime) {
    music.currentTime = parseFloat(savedTime);
  }

  music.play().catch(() => {
    console.log("Autoplay bloqueado hasta interacción");
  });
});

/* ---------- TEXTO INICIAL ---------- */
const text = "Would you like to be my Valentine? 💌";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    typeText.textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, 70);
  } else {
    options.classList.remove("hidden");
    hint.classList.remove("hidden");
    options.style.opacity = 1;
    hint.style.opacity = 1;
  }
}

setTimeout(typeEffect, 600);

/* ---------- CLICK EN OPCIONES ---------- */
document.querySelectorAll("#options button").forEach(btn => {
  btn.addEventListener("click", () => {
    // guardar tiempo de música
    localStorage.setItem("musicTime", music.currentTime);

    // transición de pantallas
    container.style.display = "none";
    loveSection.classList.remove("hidden");

    startLoveScene();
  });
});

/* ---------- ESCENA FINAL ---------- */
function startLoveScene() {
  const title = "Te amo en todos los idiomasss!!";
  let i = 0;
  loveTitle.textContent = "";

  function typeTitle() {
    if (i < title.length) {
      loveTitle.textContent += title.charAt(i);
      i++;
      setTimeout(typeTitle, 80);
    } else {
      showLoveList();
    }
  }

  typeTitle();
}

function showLoveList() {
  loveListItems.forEach((li, index) => {
    setTimeout(() => {
      li.style.opacity = 1;
      li.style.transform = "translateY(0)";
    }, index * 300);
  });
}

/* ---------- CARTA ---------- */
openLetterBtn.addEventListener("click", () => {
  letterOverlay.classList.remove("hidden");
  letterOverlay.classList.add("active");
});

closeLetterBtn.addEventListener("click", () => {
  letterOverlay.classList.remove("active");

  setTimeout(() => {
    letterOverlay.classList.add("hidden");
  }, 400);
});
