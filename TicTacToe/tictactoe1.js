// URLs for the X and O images
const xImageURL = "https://img.freepik.com/premium-vector/twitter-new-x-logo-design-vector_1340851-70.jpg";
const oImageURL = "https://1000logos.net/wp-content/uploads/2020/08/Opera-Logo-2013.jpg";

// List of empty squares on the board
const freeSquares = [];

// Has someone already won?
let gameIsOver = false;

// Who is the player and who is the computer?
// Change this to 'O' if you want the user to be O instead.
let playerMark = 'X';
let computerMark = playerMark === 'X' ? 'O' : 'X';

// Put X or O image into a square
function putMark(square, mark) {
    const img = document.createElement('img');

    if (mark === 'X') {
        img.src = xImageURL;
    } else {
        img.src = oImageURL;
    }

    square.appendChild(img);

    // This square is used now: remove from freeSquares and stop clicks on it
    square.removeEventListener('click', handlePlayerClick);
    const index = freeSquares.indexOf(square);
    if (index !== -1) {
        freeSquares.splice(index, 1);
    }
}

// When the player clicks a square
function handlePlayerClick(event) {
    if (gameIsOver) {
        return;
    }

    const square = event.currentTarget;
    putMark(square, playerMark);

    if (checkForWinner()) {
        alert('You win!');
        gameIsOver = true;
        return;
    }
    
    // Check for draw
    if (freeSquares.length === 0) {
        alert("It's a draw!");
        gameIsOver = true;
        return;
    }

    computerMove();
}

// Let the computer choose a random free square
function computerMove() {
    if (gameIsOver) {
        return;
    }

    if (freeSquares.length === 0) {
        return; // no empty squares
    }

    const randomIndex = Math.floor(Math.random() * freeSquares.length);
    const square = freeSquares[randomIndex];

    putMark(square, computerMark);

    if (checkForWinner()) {
        alert('Computer wins!');
        gameIsOver = true;
        return;
    }
    
    // Check for draw
    if (freeSquares.length === 0) {
        alert("It's a draw!");
        gameIsOver = true;
    }
}

// Set up the board: remember all squares and add click events
const allSquares = document.querySelectorAll('#grid div');
for (const square of allSquares) {
    square.addEventListener('click', handlePlayerClick);
    freeSquares.push(square);
}

// Check if someone has three in a row
function checkForWinner() {
    // Get all 9 squares as an array
    const squares = Array.from(document.querySelectorAll('#grid div'));

    // Turn each square into 'X', 'O', or null
    const marks = squares.map(square => {
        const img = square.querySelector('img');

        if (!img) {
            return null;
        }

        if (img.src.includes('twitter-new-x-logo')) {
            return 'X';
        }

        if (img.src.includes('Opera-Logo')) {
            return 'O';
        }

        return null;
    });

    // All winning lines on the 3x3 board
    const lines = [
        [0, 1, 2], // top row
        [3, 4, 5], // middle row
        [6, 7, 8], // bottom row
        [0, 3, 6], // left column
        [1, 4, 7], // middle column
        [2, 5, 8], // right column
        [0, 4, 8], // main diagonal
        [2, 4, 6]  // other diagonal
    ];

    // Check each line for three of the same mark
    for (const [a, b, c] of lines) {
        const first = marks[a];

        if (first && first === marks[b] && first === marks[c]) {
            return true; // we found a winner
        }
    }

    // No winner
    return false;
}

