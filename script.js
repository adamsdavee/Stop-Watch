let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

const display = document.getElementById("display");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");
const themeToggle = document.getElementById("theme-toggle");


function formatTime(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = ms % 1000;

  const h = hours.toString().padStart(2, "0");
  const m = minutes.toString().padStart(2, "0");
  const s = seconds.toString().padStart(2, "0");
  const msDisplay = milliseconds.toString().padStart(3, "0");

  return `${h}:${m}:${s}.${msDisplay}`;
}

function updateDisplay() {
  const now = Date.now();
  elapsedTime = now - startTime;
  display.textContent = formatTime(elapsedTime);
}


startButton.addEventListener("click", () => {
  if (timerInterval) return; // Prevent multiple intervals
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(updateDisplay, 10);
});

stopButton.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

resetButton.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsedTime = 0;
  display.textContent = "00:00:00.000";
});

themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark", themeToggle.checked);
});
