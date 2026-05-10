const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("scoreBoard");

// Game Constants
const gridSize = 20;
const tileCount = canvas.width / gridSize;

// Game State
let score = 0;
let dx = gridSize; // Horizontal velocity
let dy = 0;        // Vertical velocity
let snake = [
    { x: gridSize * 5, y: gridSize * 5 },
    { x: gridSize * 4, y: gridSize * 5 },
    { x: gridSize * 3, y: gridSize * 5 }
];
let food = { x: 0, y: 0 };
let gameRunning = true;

// Initialize Game
function main() {
    if (didGameEnd()) {
        displayGameOver();
        return;
    }

    setTimeout(function onTick() {
        clearCanvas();
        drawFood();
        advanceSnake();
        drawSnake();
        main();
    }, 100); // Game Speed
}

// Create first food piece
createFood();
main();

// ---------------------------------------------------------
// Core Functions
// ---------------------------------------------------------

function clearCanvas() {
    ctx.fillStyle = "#16213e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawSnake() {
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#e94560" : "#0f3460"; // Head vs Body
        ctx.strokeStyle = "#ffffff";
        ctx.fillRect(part.x, part.y, gridSize - 2, gridSize - 2);
    });
}

function advanceSnake() {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    const didEatFood = snake[0].x === food.x && snake[0].y === food.y;
    if (didEatFood) {
        score += 10;
        scoreElement.innerHTML = `Score: ${score}`;
        createFood();
    } else {
        snake.pop();
    }
}

function didGameEnd() {
    for (let i = 4; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) return true;
    }
    const hitLeftWall = snake[0].x < 0;
    const hitRightWall = snake[0].x > canvas.width - gridSize;
    const hitTopWall = snake[0].y < 0;
    const hitBottomWall = snake[0].y > canvas.height - gridSize;

    return hitLeftWall || hitRightWall || hitTopWall || hitBottomWall;
}

function createFood() {
    food.x = Math.floor(Math.random() * tileCount) * gridSize;
    food.y = Math.floor(Math.random() * tileCount) * gridSize;
}

function drawFood() {
    ctx.fillStyle = "#2ecc71";
    ctx.fillRect(food.x, food.y, gridSize - 2, gridSize - 2);
}

function displayGameOver() {
    ctx.fillStyle = "white";
    ctx.font = "30px 'Bitcount Grid Double'";
    ctx.fillText("GAME OVER", canvas.width / 6.5, canvas.height / 2);
}

// ---------------------------------------------------------
// Input Logic
// ---------------------------------------------------------

function changeDirection(event) {
    const LEFT_KEY = 37;
    const RIGHT_KEY = 39;
    const UP_KEY = 38;
    const DOWN_KEY = 40;

    const keyPressed = event.keyCode;
    const goingUp = dy === -gridSize;
    const goingDown = dy === gridSize;
    const goingRight = dx === gridSize;
    const goingLeft = dx === -gridSize;

    if (keyPressed === LEFT_KEY && !goingRight) { dx = -gridSize; dy = 0; }
    if (keyPressed === UP_KEY && !goingDown) { dx = 0; dy = -gridSize; }
    if (keyPressed === RIGHT_KEY && !goingLeft) { dx = gridSize; dy = 0; }
    if (keyPressed === DOWN_KEY && !goingUp) { dx = 0; dy = gridSize; }
}

document.addEventListener("keydown", changeDirection);