const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;

// serpent
let snake = [
    { x: 200, y: 200 }
];

// nourriture
let food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
};

let direction = "RIGHT";
let loop;

// clavier
document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") direction = "LEFT";
    if (e.key === "ArrowRight") direction = "RIGHT";
    if (e.key === "ArrowUp") direction = "UP";
    if (e.key === "ArrowDown") direction = "DOWN";
});

function game() {

    let headX = snake[0].x;
    let headY = snake[0].y;

    // mouvement
    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;
    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;

    // manger
    if (headX === food.x && headY === food.y) {
        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };
    } else {
        snake.pop();
    }

    // nouvelle tête
    let newHead = { x: headX, y: headY };
    snake.unshift(newHead);

    // collision mur
    if (
        headX < 0 ||
        headY < 0 ||
        headX >= 400 ||
        headY >= 400
    ) {
        clearInterval(loop);
        showGameOver();
    }

    // dessin
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, 400, 400);

    // nourriture
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // serpent
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? "lime" : "green";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }
}

function showGameOver() {
    const gameOverContainer = document.getElementById("gameOverContainer");
    const scoreText = document.getElementById("scoreText");
    scoreText.textContent = `Score: ${snake.length - 1}`;
    gameOverContainer.classList.add("show");
}

function restartGame() {
    // réinitialiser le serpent
    snake = [{ x: 200, y: 200 }];
    
    // nouvelle nourriture
    food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };
    
    // réinitialiser la direction
    direction = "RIGHT";
    
    // cacher le game over
    const gameOverContainer = document.getElementById("gameOverContainer");
    gameOverContainer.classList.remove("show");
    
    // redémarrer le jeu
    loop = setInterval(game, 150);
}

loop = setInterval(game, 150);