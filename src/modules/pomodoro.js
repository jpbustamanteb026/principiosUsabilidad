export function configuracionPomodoro() {
  let timer;
  let minutes = 25;
  let seconds = 0;
  let pausa = true;
  let sesionesCompletadas = 0;
  let isWork = true;

  const focusTimeIcon = document.getElementById("focusTime");
  const shortTimeIcon = document.getElementById("shortTime");

  const timerElement = document.getElementById("timer");
  const playBtn = document.getElementById("playButton");
  const resetBtn = document.getElementById("resetButton");
  const skipButn = document.getElementById("skipButton");

  function startTime() {
    if (timer) clearInterval(timer);
    timer = setInterval(updateTimer, 1000);
  }

  function cambiarFase() {
    clearInterval(timer);
    pausa = true;
    playBtn.querySelector("img").src = "./public/assets/img/pomodoro/play.svg";

    focusTimeIcon.classList.remove("fase-activa");
    shortTimeIcon.classList.remove("fase-activa");

    if (isWork) {
      sesionesCompletadas++;
      actualizarDots();
      shortTimeIcon.classList.add("fase-activa");

      if (sesionesCompletadas >= 4) {
        alert("Ciclo completo, toma un descanso de 15 minutos.");
        minutes = 15;
        seconds = 0;
        sesionesCompletadas = 0;
      } else {
        alert("Buen trabajo, toma un descanso de 5 minutos.");
        minutes = 5;
        seconds = 0;
      }
      isWork = false;
    } else {
      focusTimeIcon.classList.add("fase-activa");
      alert("Empieza sesión");
      minutes = 25;
      seconds = 0;
      isWork = true;
      actualizarDots();
    }
    timerElement.textContent = formatTime(minutes, seconds);
  }

  function selectorShortTime() {
    clearInterval(timer);
    pausa = true;

    focusTimeIcon.classList.remove("fase-activa");
    shortTimeIcon.classList.remove("fase-activa");

    shortTimeIcon.classList.add("fase-activa");

    minutes = 5;
    seconds = 0;
    isWork = false;

    timerElement.textContent = formatTime(minutes, seconds);
  }

  function selectorFocusTime() {
    clearInterval(timer);
    pausa = false;

    focusTimeIcon.classList.remove("fase-activa");
    shortTimeIcon.classList.remove("fase-activa");

    focusTimeIcon.classList.add("fase-activa");

    minutes = 25;
    seconds = 0;
    isWork = true;

    timerElement.textContent = formatTime(minutes, seconds);
  }

  function updateTimer() {
    if (!pausa) {
      if (minutes === 0 && seconds === 0) {
        cambiarFase();
        return;
      }
      if (seconds > 0) {
        seconds--;
      } else {
        seconds = 59;
        minutes--;
      }
      timerElement.textContent = formatTime(minutes, seconds);
    }
  }

  function formatTime(m, s) {
    return `${String(m).padStart(2, "0")} : ${String(s).padStart(2, "0")}`;
  }

  function actualizarDots() {
    const contenedor = document.getElementById("numberTime");
    contenedor.innerHTML = "";

    for (let i = 0; i < 4; i++) {
      const dot = document.createElement("div");
      dot.classList.add("dot");

      if (i < sesionesCompletadas) {
        dot.classList.add("dot-active");
      }

      contenedor.appendChild(dot);
    }
  }

  function toggleTimer() {
    pausa = !pausa;
    const img = playBtn.querySelector("img");

    if (pausa) {
      clearInterval(timer);
      img.src = "./public/assets/img/pomodoro/play.svg";
    } else {
      startTime();
      img.src = "./public/assets/img/pomodoro/pause.svg";
    }
  }

  function reiniciar() {
    clearInterval(timer);
    minutes = 25;
    seconds = 0;
    pausa = true;
    timerElement.textContent = formatTime(minutes, seconds);
    playBtn.querySelector("img").src = "./public/assets/img/pomodoro/play.svg";
  }

  playBtn.addEventListener("click", toggleTimer);
  resetBtn.addEventListener("click", reiniciar);
  skipButn.addEventListener("click", cambiarFase);
  shortTimeIcon.addEventListener("click", selectorShortTime);
  focusTimeIcon.addEventListener("click", selectorFocusTime);

  timerElement.textContent = formatTime(minutes, seconds);
  actualizarDots();
  focusTimeIcon.classList.add("fase-activa");
}
