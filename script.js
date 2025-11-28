// Tetris Game Constants
const GRID_WIDTH = 10;
const GRID_HEIGHT = 20;
const BLOCK_SIZE = 30;
const COLORS = [
    '#FF6B6B', // Red
    '#4ECDC4', // Teal
    '#45B7D1', // Blue
    '#FFA07A', // Salmon
    '#98D8C8', // Mint
    '#F7DC6F', // Yellow
    '#BB8FCE'  // Purple
];

// Tetromino shapes
const TETROMINOES = [
    { // I
        shape: [[1, 1, 1, 1]],
        color: COLORS[2]
    },
    { // O
        shape: [[1, 1], [1, 1]],
        color: COLORS[5]
    },
    { // T
        shape: [[0, 1, 0], [1, 1, 1]],
        color: COLORS[6]
    },
    { // S
        shape: [[0, 1, 1], [1, 1, 0]],
        color: COLORS[4]
    },
    { // Z
        shape: [[1, 1, 0], [0, 1, 1]],
        color: COLORS[0]
    },
    { // J
        shape: [[1, 0, 0], [1, 1, 1]],
        color: COLORS[1]
    },
    { // L
        shape: [[0, 0, 1], [1, 1, 1]],
        color: COLORS[3]
    }
];

// Game Variables
let canvas, ctx, nextCanvas, nextCtx;
let board = [];
let currentPiece = null;
let nextPiece = null;
let gameRunning = false;
let gamePaused = false;
let score = 0;
let lines = 0;
let level = 1;
let dropSpeed = 1000;
let dropCounter = 0;
let lastDropTime = Date.now();

// Initialize the game
function init() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    nextCanvas = document.getElementById('nextCanvas');
    nextCtx = nextCanvas.getContext('2d');

    // Initialize empty board
    board = Array(GRID_HEIGHT).fill(null).map(() => Array(GRID_WIDTH).fill(0));

    // Get next random piece
    nextPiece = getRandomPiece();

    // Add event listeners
    document.getElementById('startBtn').addEventListener('click', startGame);
    document.getElementById('pauseBtn').addEventListener('click', togglePause);
    document.addEventListener('keydown', handleKeyPress);
}

function startGame() {
    if (!gameRunning) {
        gameRunning = true;
        gamePaused = false;
        score = 0;
        lines = 0;
        level = 1;
        dropSpeed = 1000;
        board = Array(GRID_HEIGHT).fill(null).map(() => Array(GRID_WIDTH).fill(0));
        
        document.getElementById('startBtn').disabled = true;
        document.getElementById('pauseBtn').disabled = false;
        document.getElementById('score').textContent = '0';
        document.getElementById('lines').textContent = '0';
        document.getElementById('level').textContent = '1';

        nextPiece = getRandomPiece();
        spawnNewPiece();
        gameLoop();
    }
}

function togglePause() {
    if (gameRunning) {
        gamePaused = !gamePaused;
        document.getElementById('pauseBtn').textContent = gamePaused ? 'RESUME' : 'PAUSE';
        if (!gamePaused) {
            lastDropTime = Date.now();
            gameLoop();
        }
    }
}

function getRandomPiece() {
    const piece = JSON.parse(JSON.stringify(TETROMINOES[Math.floor(Math.random() * TETROMINOES.length)]));
    piece.x = Math.floor(GRID_WIDTH / 2) - Math.floor(piece.shape[0].length / 2);
    piece.y = 0;
    return piece;
}

function spawnNewPiece() {
    currentPiece = nextPiece;
    nextPiece = getRandomPiece();

    // Check if new piece collides (game over)
    if (collision(currentPiece, currentPiece.x, currentPiece.y)) {
        endGame();
        return;
    }
}

function collision(piece, x, y) {
    for (let row = 0; row < piece.shape.length; row++) {
        for (let col = 0; col < piece.shape[row].length; col++) {
            if (piece.shape[row][col]) {
                const newX = x + col;
                const newY = y + row;

                if (newX < 0 || newX >= GRID_WIDTH || newY >= GRID_HEIGHT) {
                    return true;
                }

                if (newY >= 0 && board[newY][newX]) {
                    return true;
                }
            }
        }
    }
    return false;
}

function lockPiece() {
    for (let row = 0; row < currentPiece.shape.length; row++) {
        for (let col = 0; col < currentPiece.shape[row].length; col++) {
            if (currentPiece.shape[row][col]) {
                const x = currentPiece.x + col;
                const y = currentPiece.y + row;
                if (y >= 0) {
                    board[y][x] = currentPiece.color;
                }
            }
        }
    }

    clearLines();
    spawnNewPiece();
}

function clearLines() {
    let linesCleared = 0;

    for (let row = GRID_HEIGHT - 1; row >= 0; row--) {
        if (board[row].every(cell => cell !== 0)) {
            board.splice(row, 1);
            board.unshift(Array(GRID_WIDTH).fill(0));
            linesCleared++;
            row++;
        }
    }

    if (linesCleared > 0) {
        lines += linesCleared;
        const points = [40, 100, 300, 1200];
        score += points[linesCleared - 1] * level;
        
        level = Math.floor(lines / 10) + 1;
        dropSpeed = Math.max(100, 1000 - (level - 1) * 50);

        document.getElementById('score').textContent = score;
        document.getElementById('lines').textContent = lines;
        document.getElementById('level').textContent = level;
    }
}

function rotate() {
    const rotated = rotateMatrix(currentPiece.shape);
    const newPiece = { ...currentPiece, shape: rotated };

    if (!collision(newPiece, newPiece.x, newPiece.y)) {
        currentPiece.shape = rotated;
    }
}

function rotateMatrix(matrix) {
    const rotated = [];
    for (let col = 0; col < matrix[0].length; col++) {
        const row = [];
        for (let r = matrix.length - 1; r >= 0; r--) {
            row.push(matrix[r][col]);
        }
        rotated.push(row);
    }
    return rotated;
}

function movePiece(dx) {
    const newX = currentPiece.x + dx;
    if (!collision(currentPiece, newX, currentPiece.y)) {
        currentPiece.x = newX;
    }
}

function dropPiece() {
    if (!collision(currentPiece, currentPiece.x, currentPiece.y + 1)) {
        currentPiece.y++;
    } else {
        lockPiece();
    }
}

function hardDrop() {
    while (!collision(currentPiece, currentPiece.x, currentPiece.y + 1)) {
        currentPiece.y++;
    }
    lockPiece();
}

function handleKeyPress(event) {
    if (!gameRunning || gamePaused) return;

    switch (event.key) {
        case 'ArrowLeft':
            event.preventDefault();
            movePiece(-1);
            break;
        case 'ArrowRight':
            event.preventDefault();
            movePiece(1);
            break;
        case 'ArrowUp':
            event.preventDefault();
            rotate();
            break;
        case 'ArrowDown':
            event.preventDefault();
            dropPiece();
            break;
        case ' ':
            event.preventDefault();
            hardDrop();
            break;
    }
}

function gameLoop() {
    if (!gameRunning || gamePaused) return;

    const now = Date.now();
    const elapsed = now - lastDropTime;

    if (elapsed > dropSpeed) {
        dropPiece();
        lastDropTime = now;
    }

    draw();
    requestAnimationFrame(gameLoop);
}

function draw() {
    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID_WIDTH; i++) {
        ctx.beginPath();
        ctx.moveTo(i * BLOCK_SIZE, 0);
        ctx.lineTo(i * BLOCK_SIZE, canvas.height);
        ctx.stroke();
    }
    for (let i = 1; i < GRID_HEIGHT; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * BLOCK_SIZE);
        ctx.lineTo(canvas.width, i * BLOCK_SIZE);
        ctx.stroke();
    }

    // Draw board
    for (let row = 0; row < GRID_HEIGHT; row++) {
        for (let col = 0; col < GRID_WIDTH; col++) {
            if (board[row][col]) {
                drawBlock(col * BLOCK_SIZE, row * BLOCK_SIZE, board[row][col]);
            }
        }
    }

    // Draw current piece
    if (currentPiece) {
        for (let row = 0; row < currentPiece.shape.length; row++) {
            for (let col = 0; col < currentPiece.shape[row].length; col++) {
                if (currentPiece.shape[row][col]) {
                    const x = (currentPiece.x + col) * BLOCK_SIZE;
                    const y = (currentPiece.y + row) * BLOCK_SIZE;
                    drawBlock(x, y, currentPiece.color);
                }
            }
        }
    }

    // Draw next piece preview
    drawNextPiece();
}

function drawBlock(x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x + 1, y + 1, BLOCK_SIZE - 2, BLOCK_SIZE - 2);

    // Add border for depth
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, BLOCK_SIZE - 2, BLOCK_SIZE - 2);

    // Add shadow
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 3, y + 3, BLOCK_SIZE - 6, BLOCK_SIZE - 6);
}

function drawNextPiece() {
    nextCtx.fillStyle = '#000';
    nextCtx.fillRect(0, 0, nextCanvas.width, nextCanvas.height);

    if (nextPiece) {
        const offsetX = (nextCanvas.width - nextPiece.shape[0].length * 20) / 2;
        const offsetY = (nextCanvas.height - nextPiece.shape.length * 20) / 2;

        for (let row = 0; row < nextPiece.shape.length; row++) {
            for (let col = 0; col < nextPiece.shape[row].length; col++) {
                if (nextPiece.shape[row][col]) {
                    const x = offsetX + col * 20;
                    const y = offsetY + row * 20;
                    nextCtx.fillStyle = nextPiece.color;
                    nextCtx.fillRect(x, y, 18, 18);
                    nextCtx.strokeStyle = '#fff';
                    nextCtx.lineWidth = 1;
                    nextCtx.strokeRect(x, y, 18, 18);
                }
            }
        }
    }
}

function endGame() {
    gameRunning = false;
    gamePaused = false;
    document.getElementById('startBtn').disabled = false;
    document.getElementById('pauseBtn').disabled = true;
    document.getElementById('pauseBtn').textContent = 'PAUSE';

    alert(`Game Over!\nFinal Score: ${score}\nLevel: ${level}\nLines: ${lines}`);
}

// Start the game when page loads
window.addEventListener('DOMContentLoaded', init);
