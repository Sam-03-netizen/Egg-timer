const bellSound = new Audio("bell.mp3");
bellSound.volume = 0.6;

const eggImage = document.getElementById("egg");
const screens = document.querySelectorAll(".screen");
const startBtn = document.getElementById("start-btn");
const eggOptions = document.querySelectorAll(".egg-option");
const timeDisplay = document.getElementById("time");
const restartBtn = document.getElementById("restart-btn");
const eggTop = document.querySelector(".egg.top");
const eggBottom = document.querySelector(".egg.bottom");


let time;
let timer;

function showScreen(id) {
  screens.forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

startBtn.addEventListener("click", () => {
  showScreen("menu-screen");
});

eggOptions.forEach(option => {
  option.addEventListener("click", () => {
    time = Number(option.dataset.time);

    const eggType = option.dataset.egg;
    eggImage.src = `assets/${eggType}.png`;

    showScreen("cook-screen");
    startTimer();
  });
});


function startTimer() {
  updateDisplay();
  timer = setInterval(() => {
    if (time <= 0) {
      clearInterval(timer);

      // vibration
      if (navigator.vibrate) navigator.vibrate(200);

      // bell
      bellSound.pause();
      bellSound.currentTime = 0;
      bellSound.play();

      // WAIT so user hears bell
      setTimeout(() => {
        showScreen("done-screen");

        // let screen render first
        setTimeout(() => {
          playEggAnimation();
        }, 300);

      }, 800); // <-- this delay fixes the "too fast" feeling

      return;
    }


    time--;
    updateDisplay();

  }, 1000);
}

function playEggAnimation() {
  const eggCrack = document.querySelector(".egg-crack");
  const yolk = document.querySelector(".yolk");
  const doneText = document.querySelector(".done-text");
  const sparkles = document.querySelectorAll(".sparkle");

  // RESET STATES
  eggCrack.style.animation = "";
  eggTop.style.animation = "";
  eggBottom.style.animation = "";
  yolk.style.animation = "";
  yolk.style.opacity = 0;
  doneText.classList.remove("show");

  sparkles.forEach(s => {
    s.style.animation = "";
  });

  // 1️⃣ SHAKE
  eggCrack.style.animation = "shake 1s ease-in-out";

  // 2️⃣ CRACK
  setTimeout(() => {
    eggTop.style.animation = "crackTop 0.9s ease-out forwards";
    eggBottom.style.animation = "crackBottom 0.9s ease-out forwards";
  }, 1100);

  // 3️⃣ YOLK POP
  setTimeout(() => {
    yolk.style.animation = "yolkPop 0.8s ease-out forwards";

    // start idle AFTER pop
    setTimeout(() => {
      yolk.style.animation = "yolkIdle 2s ease-in-out infinite";
    }, 900);
  }, 2200);

  // 4️⃣ SPARKLES
  setTimeout(() => {
    sparkles.forEach(s => {
      s.style.animation = "sparkle 0.6s ease-out";
    });
  }, 2200);

  // 5️⃣ TEXT APPEARS LAST
  setTimeout(() => {
    doneText.classList.add("show");
  }, 3000);
}



function updateDisplay() {
  const min = Math.floor(time / 60);
  const sec = time % 60;
  timeDisplay.textContent = `${min}:${sec.toString().padStart(2, "0")}`;
}



restartBtn.addEventListener("click", () => {
  showScreen("start-screen");
});
