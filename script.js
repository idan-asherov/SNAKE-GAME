const width = 20;
const height = 20;
const board = document.querySelector('.board');
const startBtn = document.getElementById('startBtn');

board.style.gridTemplateColumns = `repeat(${width}, 1fr)`;

let squares = [];
let snake = [6, 5, 4, 3, 2, 1, 0]; 
let direction = 1;
let timerId = 0;

function createBoard() {
    for (let i = 0; i < width * height; i++) {
        const div = document.createElement("div");
        div.classList.add('square');
        div.innerHTML = i; 
        board.appendChild(div);
        squares.push(div);
    }
    snakeColor();
}

function snakeColor() {
    const divs = board.querySelectorAll('.square');
    divs.forEach(div => div.classList.remove('snake', 'head'));

    snake.forEach((num, index) => {
        if (divs[num]) {
            divs[num].classList.add('snake');
            if (index === 0) divs[num].classList.add('head');
        }
    });
}

function move() {
    const head = snake[0] + direction;

    // --- הבדיקה של המורה (שורות 33-34) ---
    if (head < 0 || head >= width * height) {
        alert("GAME OVER! You hit the wall.");
        return clearInterval(timerId);
    }

    snake.unshift(head);
    snake.pop();
    snakeColor();
}

function startGame() {
    clearInterval(timerId);
    snake = [6, 5, 4, 3, 2, 1, 0]; // איפוס מיקום
    direction = 1;
    timerId = setInterval(move, 200); 
}

createBoard();
startBtn.addEventListener('click', startGame);

document.addEventListener('keydown', (e) => {
    if (e.keyCode === 39) direction = 1;
    if (e.keyCode === 37) direction = -1;
    if (e.keyCode === 38) direction = -width;
    if (e.keyCode === 40) direction = width;
});
