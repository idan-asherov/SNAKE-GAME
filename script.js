// --- 1. הגדרות ומשתנים ---
const width = 20;
const height = 20;
const board = document.querySelector('.board');
const startBtn = document.getElementById('startBtn');
const scoreDisplay = document.querySelector('#scoreBoard span');
const speedDisplay = document.querySelector('#speedBoard span');

// שליפת אלמנטי הסאונד מה-HTML
const eatSound = document.getElementById('eatSound'); 
const gameOverSound = document.getElementById('gameOverSound');

board.style.gridTemplateColumns = `repeat(${width}, 1fr)`;

let squares = [];
let snake = [6, 5, 4, 3, 2, 1, 0]; 
let head = snake[0];
let currentDirection = "right"; 
let timerId = 0;
let isGameOver = false;
let randomPos = 0;

let score = 0;
let gameSpeed = 200; 

// מערכי גבולות
const leftBoundaries = [];
const rightBoundaries = [];
for (let i = 0; i < height; i++) {
    leftBoundaries.push(i * width);
    rightBoundaries.push(i * width + 19);
}

// --- 2. פונקציות השמעת קול ---
function playEatSound() {
    eatSound.currentTime = 0; 
    eatSound.volume = 0.5;
    eatSound.play().catch(e => console.log("Audio play blocked:", e));
}

function playGameOverSound() {
    gameOverSound.currentTime = 0;
    gameOverSound.volume = 0.6;
    gameOverSound.play().catch(e => console.log("Audio play blocked:", e));
}

// --- 3. בניית הלוח וצביעתו ---
function createBoard() {
    for (let i = 0; i < width * height; i++) {
        const div = document.createElement("div");
        div.classList.add('square');
        board.appendChild(div);
        squares.push(div);
    }
}

function snakeColor() {
    squares.forEach(div => div.classList.remove('snake', 'head'));
    snake.forEach((num, index) => {
        if (squares[num]) {
            squares[num].classList.add('snake');
            if (index === 0) squares[num].classList.add('head');
        }
    });
}

// --- 4. לוגיקת האוכל ---
function setRandom() {
    randomPos = Math.floor(Math.random() * width * height); 
    if (snake.includes(randomPos)) {
        setRandom(); 
    } else {
        squares.forEach(div => div.classList.remove('apple'));
        squares[randomPos].classList.add('apple');
    }
}

// --- 5. תנועה, אכילה ופסילה ---
function move(dir) {
    if (isGameOver) return;

    if (dir === "up" && currentDirection === 'down') return;
    if (dir === "down" && currentDirection === 'up') return;
    if (dir === "right" && currentDirection === 'left') return;
    if (dir === "left" && currentDirection === 'right') return;

    currentDirection = dir;
    let nextHead = head;

    if (dir === "up") nextHead -= width;
    else if (dir === "down") nextHead += width;
    else if (dir === "right") nextHead += 1;
    else if (dir === "left") nextHead -= 1;

    // בדיקת פסילה
    if (
        !squares[nextHead] || 
        (dir === "right" && rightBoundaries.includes(head)) || 
        (dir === "left" && leftBoundaries.includes(head)) ||
        snake.includes(nextHead)
    ) {
        isGameOver = true;
        playGameOverSound(); // 🔊 השמעת צליל הפסד מיד עם הנגיעה בקיר/עצמו
        clearInterval(timerId);
        
        // השהייה קלה של ה-alert כדי שהשחקן יספיק לשמוע את הסאונד מתחיל
        setTimeout(() => {
            alert('GAME OVER');
        }, 10);
        return;
    }

    head = nextHead;
    snake.unshift(head); 

    // בדיקת אכילה
    if (head === randomPos) {
        playEatSound(); // 🔊 השמעת צליל אכילה
        
        score++;
        scoreDisplay.innerHTML = score;
        
        if (gameSpeed > 40) {
            gameSpeed -= 10;
            speedDisplay.innerHTML = `${gameSpeed}ms`;
        }
        
        clearInterval(timerId);
        timerId = setInterval(() => move(currentDirection), gameSpeed);
        
        setRandom(); 
    } else {
        snake.pop(); 
    }
    
    snakeColor();
}

// --- 6. אתחול ושליטה ---
function startGame() {
    clearInterval(timerId);
    isGameOver = false;
    score = 0;
    gameSpeed = 200; 
    scoreDisplay.innerHTML = score;
    speedDisplay.innerHTML = `${gameSpeed}ms`;
    
    // "עירור" שני קבצי הסאונד בלחיצה הראשונה לעקיפת חסימות דפדפן
    [eatSound, gameOverSound].forEach(sound => {
        sound.play().then(() => {
            sound.pause();
            sound.currentTime = 0;
        }).catch(() => {});
    });

    snake = [6, 5, 4, 3, 2, 1, 0];
    head = snake[0];
    currentDirection = "right";
    
    setRandom();
    snakeColor();
    timerId = setInterval(() => move(currentDirection), gameSpeed);
}

document.addEventListener('keydown', (e) => {
    if (e.key === "ArrowRight") move("right");
    if (e.key === "ArrowLeft") move("left");
    if (e.key === "ArrowUp") move("up");
    if (e.key === "ArrowDown") move("down");
});

createBoard();
startBtn.addEventListener('click', startGame);