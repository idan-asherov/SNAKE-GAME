// --- הגדרות בסיסיות ---
const boardDisplay = document.querySelector('.board');
const scoreDisplay = document.getElementById('scoreBoard');
const startBtn = document.getElementById('startBtn');
const header = document.querySelector('h1');
const snakeIcon = document.getElementById('snakeIcon');

const width = 20;
let squares = [];
let snake = [2, 1, 0]; 
let direction = 1;
let foodIndex = 0;
let score = 0;
let intervalTime = 200;
let timerId = 0;

// --- 1. עיצוב ראשוני דרך JS (Learning) ---
// אנחנו נותנים ללוח ולכותרת סטיילינג התחלתי ישירות מהקוד
function applyInitialStyles() {
    header.style.color = "#e94560";
    header.style.textShadow = "0 0 15px rgba(233, 69, 96, 0.8)";
    header.style.transition = "all 0.4s ease-in-out";
    
    boardDisplay.style.borderRadius = "8px";
    boardDisplay.style.transition = "border-color 0.3s ease";
}

// --- 2. בניית הלוח (DOM Style) ---
function createBoard() {
    for (let i = 0; i < width * width; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        // עיצוב דינמי למשבצות כדי ליצור גריד עדין
        square.style.border = "1px solid rgba(255, 255, 255, 0.02)";
        boardDisplay.appendChild(square);
        squares.push(square);
    }
}

// --- 3. לוגיקת אנימציה לאייקון (Advanced Styling) ---
let scale = 1;
let rotation = 0;
function animateSnakeIcon() {
    scale = 1 + Math.sin(Date.now() / 300) * 0.1; // אפקט נשימה
    rotation = Math.sin(Date.now() / 500) * 10;   // אפקט נדנוד
    
    snakeIcon.style.display = "inline-block";
    snakeIcon.style.transform = `scale(${scale}) rotate(${rotation}deg)`;
    snakeIcon.style.filter = "drop-shadow(0 0 8px #00d2ff)";
    
    requestAnimationFrame(animateSnakeIcon);
}

// --- 4. ניהול המשחק ---
function startGame() {
    // איפוס עיצובים
    header.style.transform = "scale(1)";
    boardDisplay.style.borderColor = "#e94560";

    // ניקוי לוח
    snake.forEach(index => squares[index].classList.remove('snake'));
    if(squares[foodIndex]) squares[foodIndex].classList.remove('food');
    clearInterval(timerId);
    
    score = 0;
    direction = 1;
    intervalTime = 200;
    snake = [2, 1, 0];
    scoreDisplay.innerText = "Score: " + score;
    
    snake.forEach(index => squares[index].classList.add('snake'));
    generateFood();
    timerId = setInterval(moveOutcome, intervalTime);
}

function moveOutcome() {
    // בדיקת פסילה
    if (
        (snake[0] + width >= (width * width) && direction === width) || 
        (snake[0] % width === width - 1 && direction === 1) ||         
        (snake[0] % width === 0 && direction === -1) ||                
        (snake[0] - width < 0 && direction === -width) ||               
        squares[snake[0] + direction].classList.contains('snake')      
    ) {
        // עיצוב "הפסד" דרך JS
        header.style.color = "#555";
        header.style.transform = "scale(0.8)";
        boardDisplay.style.borderColor = "#555";
        return clearInterval(timerId);
    }

    const tail = snake.pop();
    squares[tail].classList.remove('snake');
    snake.unshift(snake[0] + direction);
    
    if (squares[snake[0]].classList.contains('food')) {
        squares[snake[0]].classList.remove('food');
        squares[tail].classList.add('snake');
        snake.push(tail);
        generateFood();
        score++;
        scoreDisplay.innerText = "Score: " + score;
        
        // הבהוב של הלוח כשאוכלים (Styling Feedback)
        boardDisplay.style.borderColor = "#00d2ff";
        setTimeout(() => boardDisplay.style.borderColor = "#e94560", 150);

        clearInterval(timerId);
        intervalTime *= 0.95;
        timerId = setInterval(moveOutcome, intervalTime);
    }
    
    squares[snake[0]].classList.add('snake');
}

function generateFood() {
    do {
        foodIndex = Math.floor(Math.random() * squares.length);
    } while (squares[foodIndex].classList.contains('snake'));
    squares[foodIndex].classList.add('food');
}

function control(e) {
    if (e.keyCode === 39 && direction !== -1) direction = 1;
    else if (e.keyCode === 38 && direction !== width) direction = -width;
    else if (e.keyCode === 37 && direction !== 1) direction = -1;
    else if (e.keyCode === 40 && direction !== -width) direction = width;
}

document.addEventListener('keydown', control);
startBtn.addEventListener('click', startGame);

// הפעלה ראשונית
applyInitialStyles();
createBoard();
animateSnakeIcon();