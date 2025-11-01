const board = document.querySelector(".game-board");
const movesCounter = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const popup = document.getElementById("popup");
const finalScore = document.getElementById("final-score");

let icons = [
  "🍎","🍌","🍇","🍊","🍉","🍓","🥝","🍒",
  "🍍","🥥","🥭","🍋","🍑","🍐","🥕","🌽",
  "🍆","🥔","🥦","🥬","🍄","🥜","🥯","🍪",
  "🍫","🍿","🍩","🍰","🧁","🍭","🍔","🍟"
];

let cards = [];
let firstCard, secondCard;
let lockBoard = false;
let moves = 0;
let timer = 0;
let timerInterval;

function startGame(level) {
  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("game-container").classList.remove("hidden");

  let size;
  if (level === "easy") size = 4;
  else if (level === "medium") size = 6;
  else size = 8;

  setupBoard(size);
}

function setupBoard(size) {
  let totalPairs = (size * size) / 2;
  cards = [...icons.slice(0, totalPairs), ...icons.slice(0, totalPairs)];
  shuffle(cards);

  board.innerHTML = "";
  board.style.gridTemplateColumns = `repeat(${size}, 100px)`;

  cards.forEach(icon => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.icon = icon;
    card.textContent = "?";
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });

  moves = 0;
  movesCounter.textContent = `Moves: ${moves}`;
  timer = 0;
  timerDisplay.textContent = "Time: 0s";

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timer++;
    timerDisplay.textContent = `Time: ${timer}s`;
  }, 1000);
}

// Shuffle cards
function shuffle(array) {
  array.sort(() => Math.random() - 0.5);
}

// Flip card logic
function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.textContent = this.dataset.icon;
  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  moves++;
  movesCounter.textContent = `Moves: ${moves}`;

  checkMatch();
}

// Check for match
function checkMatch() {
  if (firstCard.dataset.icon === secondCard.dataset.icon) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    resetBoard();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.textContent = "?";
      secondCard.textContent = "?";
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetBoard();
    }, 1000);
  }
}

// Reset selection
function resetBoard() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;

  if (document.querySelectorAll(".matched").length === cards.length) {
    clearInterval(timerInterval);
    setTimeout(() => showWinPopup(), 500);
  }
}

// Show popup with confetti 🎉
function showWinPopup() {
  popup.classList.remove("hidden");
  finalScore.textContent = `You won in ${moves} moves and ${timer} seconds!`;

  // Confetti animation
  confetti({
    particleCount: 150,
    spread: 100,
    origin: { y: 0.6 }
  });
}

// Restart game
function restartGame() {
  popup.classList.add("hidden");
  document.getElementById("game-container").classList.add("hidden");
  document.getElementById("start-screen").classList.remove("hidden");
}
