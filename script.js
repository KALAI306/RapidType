const words = [
  "aberration", "circuitous", "deleterious", "enervate", "fastidious",
  "gregarious", "harangue", "iconoclast", "juxtaposition", "knell",
  "lachrymose", "mendacious", "nefarious", "obfuscate", "parsimonious",
  "quixotic", "recalcitrant", "sagacious", "tantamount", "ubiquitous",
  "vociferous", "winsome", "xenophobia", "yearning", "zealous"
];

let score = 0;
let timeLeft = 0;
let currentWord = "";
let timer;
let gameStarted = false;

const wordDisplay = document.getElementById("word");
const inputBox = document.getElementById("input");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const gameOverDisplay = document.getElementById("game-over");

document.getElementById("startBtn").addEventListener("click", startGame);

function startGame() {
  const selectedTime = parseInt(document.getElementById("timeSelect").value);
  timeLeft = selectedTime;
  score = 0;
  gameStarted = true;

  document.getElementById("settings").style.display = "none";
  document.getElementById("game").style.display = "block";

  inputBox.value = "";
  inputBox.disabled = false;
  gameOverDisplay.style.display = "none";
  scoreDisplay.textContent = "Score: 0";

  showNewWord();

  clearInterval(timer);
  timer = setInterval(function () {
    timeLeft--;
    timerDisplay.textContent = "Time Left: " + timeLeft + "s";
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function showNewWord() {
  currentWord = getRandomWord();
  wordDisplay.textContent = currentWord;
}

function updateScore() {
  score++;
  scoreDisplay.textContent = "Score: " + score;
}

function endGame() {
  clearInterval(timer);
  wordDisplay.textContent = "";
  inputBox.disabled = true;
  gameOverDisplay.style.display = "block";
  gameOverDisplay.innerHTML = `⏱️ Time's Up!<br>🎯 Final Score: ${score}`;
}

inputBox.addEventListener("input", function () {
  if (inputBox.value.trim() === currentWord) {
    updateScore();
    inputBox.value = "";
    showNewWord();
  }
});
