const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 400;
canvas.height = 600;

const bird = {
    x: 50,
    y: 200,
    width: 30,
    height: 30,
    gravity: 0.5,
    lift: -15,
    velocity: 0
};

const pipes = [];

function drawBird() {
    ctx.fillStyle = 'yellow';
    ctx.fillRect(bird.x, bird.y, bird.width, bird.height);
}

function drawPipes() {
    ctx.fillStyle = 'green';
    pipes.forEach(pipe => {
        ctx.fillRect(pipe.x, pipe.y, pipe.width, pipe.height);
        ctx.fillRect(pipe.x, canvas.height - pipe.height, pipe.width, pipe.height);
    });
}

function updateBird() {
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    if (bird.y + bird.height > canvas.height || bird.y < 0) {
        resetGame();
    }
}

function addPipe() {
    const gap = 150;
    const pipeHeight = Math.random() * (canvas.height / 2 - gap / 2) + (gap / 2);
    const pipe = {
        x: canvas.width,
        y: 0,
        width: 50,
        height: pipeHeight
    };
    pipes.push(pipe);
}

function movePipes() {
    pipes.forEach(pipe => {
        pipe.x -= 2;
        if (pipe.x + pipe.width < 0) {
            pipes.shift();
        }
    });
}

function checkCollision() {
    pipes.forEach(pipe => {
        if (bird.x < pipe.x + pipe.width && bird.x + bird.width > pipe.x &&
            (bird.y < pipe.height || bird.y + bird.height > canvas.height - pipe.height)) {
            resetGame();
        }
    });
}

function resetGame() {
    bird.x = 50;
    bird.y = 200;
    bird.velocity = 0;
    pipes.length = 0;
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBird();
    drawPipes();
    updateBird();
    movePipes();
    checkCollision();
    requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        bird.velocity = bird.lift;
    }
});

resetGame();
gameLoop();
