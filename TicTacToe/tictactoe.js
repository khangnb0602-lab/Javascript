// ── Configuration ──────────────────────────────────────────────

const IMAGE_URL = {
  X: "https://img.freepik.com/premium-vector/twitter-new-x-logo-design-vector_1340851-70.jpg",
  O: "https://1000logos.net/wp-content/uploads/2020/08/Opera-Logo-2013.jpg",
};

const PLAYER = "X";
const COMPUTER = "O";

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// ── DOM references ────────────────────────────────────────────

const cells = document.querySelectorAll(".cell");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");

// ── Game state ────────────────────────────────────────────────

let board = Array(9).fill(null);
let gameOver = false;

// ── Core logic ────────────────────────────────────────────────

function placeMark(index, mark) {
  board[index] = mark;

  const img = document.createElement("img");
  img.src = IMAGE_URL[mark];
  cells[index].appendChild(img);
  cells[index].classList.add("taken");
}

function getWinner() {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function isBoardFull() {
  return board.every((cell) => cell !== null);
}

function endGame(message, className) {
  gameOver = true;
  statusEl.textContent = message;
  statusEl.className = className;
  restartBtn.classList.remove("hidden");
}

// ── Smart AI ──────────────────────────────────────────────────

function findBestMove() {
  const free = board
    .map((val, i) => (val === null ? i : -1))
    .filter((i) => i !== -1);

  // 1. Win if possible
  for (const i of free) {
    board[i] = COMPUTER;
    if (getWinner() === COMPUTER) {
      board[i] = null;
      return i;
    }
    board[i] = null;
  }

  // 2. Block opponent's winning move
  for (const i of free) {
    board[i] = PLAYER;
    if (getWinner() === PLAYER) {
      board[i] = null;
      return i;
    }
    board[i] = null;
  }

  // 3. Take center if available
  if (board[4] === null) return 4;

  // 4. Random from remaining
  return free[Math.floor(Math.random() * free.length)];
}

// ── Turn handling ─────────────────────────────────────────────

function handleResult() {
  const winner = getWinner();

  if (winner === PLAYER) {
    endGame("You win!", "win");
    return true;
  }
  if (winner === COMPUTER) {
    endGame("You lose!", "lose");
    return true;
  }
  if (isBoardFull()) {
    endGame("It's a draw!", "draw");
    return true;
  }
  return false;
}

function computerTurn() {
  if (gameOver) return;

  const move = findBestMove();
  if (move === undefined) return;

  placeMark(move, COMPUTER);
  handleResult();
}

function onCellClick(event) {
  if (gameOver) return;

  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (board[index] !== null) return;

  placeMark(index, PLAYER);
  if (!handleResult()) {
    computerTurn();
  }
}

// ── Initialization ────────────────────────────────────────────

function startGame() {
  board = Array(9).fill(null);
  gameOver = false;

  statusEl.textContent = "";
  statusEl.className = "";
  restartBtn.classList.add("hidden");

  cells.forEach((cell) => {
    cell.innerHTML = "";
    cell.classList.remove("taken");
    cell.addEventListener("click", onCellClick);
  });
}

restartBtn.addEventListener("click", startGame);
startGame();
