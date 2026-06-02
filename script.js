// Cache DOM elements
const divs = document.querySelectorAll('.parent-div div');
const statusElement = document.getElementById('status');
const resetBtn = document.getElementById('reset-btn');

let turn = 0; // 0 = Player X, 1 = Player O
let player1moves = []; // X's moves (1-indexed)
let player2moves = []; // O's moves (1-indexed)
let gameActive = true;

// Complete list of all 8 winning combinations in Tic-Tac-Toe
const winningmoves = [
    [1, 2, 3], // Row 1
    [4, 5, 6], // Row 2
    [7, 8, 9], // Row 3
    [1, 4, 7], // Column 1
    [2, 5, 8], // Column 2
    [3, 6, 9], // Column 3
    [1, 5, 9], // Diagonal 1
    [3, 5, 7]  // Diagonal 2
];

/**
 * Checks if the current state of the board matches any winning combinations
 * or result in a draw, updating the UI accordingly.
 * @returns {boolean} True if the game is over, false otherwise.
 */
function checkWinner() {
    for (let pattern of winningmoves) {
        const p1win = pattern.every(num => player1moves.includes(num));
        const p2win = pattern.every(num => player2moves.includes(num));

        if (p1win) {
            highlightWinningCells(pattern);
            showWinner('X');
            return true;
        }

        if (p2win) {
            highlightWinningCells(pattern);
            showWinner('O');
            return true;
        }
    }

    // Check for a draw
    if (player1moves.length + player2moves.length === 9) {
        showDraw();
        return true;
    }

    return false;
}

/**
 * Highlights the winning trio of cells by applying a CSS class.
 * @param {number[]} pattern - The indices of winning cells (1-indexed).
 */
function highlightWinningCells(pattern) {
    pattern.forEach(num => {
        divs[num - 1].classList.add('winning-cell');
    });
}

/**
 * Declares the winner and styles the status banner.
 * @param {string} player - The winning player ('X' or 'O').
 */
function showWinner(player) {
    gameActive = false;
    statusElement.innerText = `Player ${player} Wins!`;
    statusElement.className = 'win-status';
    if (player === 'X') {
        statusElement.classList.add('x-turn');
    } else {
        statusElement.classList.add('o-turn');
    }
}

/**
 * Declares a draw and updates the status banner.
 */
function showDraw() {
    gameActive = false;
    statusElement.innerText = "It's a Draw!";
    statusElement.className = '';
}

/**
 * Updates the status banner to prompt the active player.
 */
function updateTurnIndicator() {
    if (turn === 0) {
        statusElement.innerText = "Player X's Turn";
        statusElement.className = 'x-turn';
    } else {
        statusElement.innerText = "Player O's Turn";
        statusElement.className = 'o-turn';
    }
}

// Add event listeners to the grid cells
divs.forEach((d) => {
    d.addEventListener('click', () => {
        // Prevent clicks if game is over or cell is already occupied
        if (!gameActive || d.innerText !== '') return;

        const cellIndex = [...divs].indexOf(d) + 1;

        if (turn === 0) {
            d.innerText = 'x';
            d.classList.add('x-player');
            player1moves.push(cellIndex);
            
            if (!checkWinner()) {
                turn = 1;
                updateTurnIndicator();
            }
        } else {
            d.innerText = 'o';
            d.classList.add('o-player');
            player2moves.push(cellIndex);

            if (!checkWinner()) {
                turn = 0;
                updateTurnIndicator();
            }
        }
    });
});

// Add event listener to the reset button
resetBtn.addEventListener('click', () => {
    turn = 0;
    player1moves = [];
    player2moves = [];
    gameActive = true;
    
    divs.forEach(d => {
        d.innerText = '';
        d.className = ''; // Clears player styles and winning highlights
    });
    
    updateTurnIndicator();
});