let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapsContainer = document.getElementById("laps");

// FORMAT TIME
function formatTime(ms) {
  let totalSeconds = Math.floor(ms / 1000);
  let hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  let seconds = totalSeconds % 60;

  return (
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
  );
}

// UPDATE DISPLAY
function updateDisplay() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;
  display.textContent = formatTime(elapsedTime);
}

// START / PAUSE
startPauseBtn.addEventListener("click", () => {
  if (!isRunning) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateDisplay, 1000);
    startPauseBtn.textContent = "Pause";
    isRunning = true;
  } else {
    clearInterval(timerInterval);
    startPauseBtn.textContent = "Start";
    isRunning = false;
  }
});

// RESET
resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  startTime = 0;
  elapsedTime = 0;
  isRunning = false;
  display.textContent = "00:00:00";
  startPauseBtn.textContent = "Start";
  lapsContainer.innerHTML = "";
});

// LAP
lapBtn.addEventListener("click", () => {
  if (!isRunning) return;

  const li = document.createElement("li");
  li.textContent = formatTime(elapsedTime);
  lapsContainer.appendChild(li);
});