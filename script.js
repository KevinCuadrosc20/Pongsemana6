const canvas = document.getElementById('pong');
const context = canvas.getContext('2d');

const portada = document.getElementById('portada');
const introSound = document.getElementById('introSound');
const collisionSound = document.getElementById('collisionSound');
const victorySound = document.getElementById('victorySound');

let gameState = 'start';
let currentLevel = 1;
const WINNING_SCORE = 5;


const paddleWidth = 10, paddleHeight = 100;
const paddleSpeed = 20;
const ballSize = 10;
let leftPaddleY = canvas.height/2 - paddleHeight/2;
let rightPaddleY = canvas.height/2 - paddleHeight/2;
let ballX = canvas.width/2;
let ballY = canvas.height/2;
let ballSpeedX = 4;
let ballSpeedY = 2;
let leftPlayerScore = 0;
let rightPlayerScore = 0;

function drawGameOverScreen() {
    context.fillStyle = '#000';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#fff';
    context.font = '40px sans-serif';
    context.textAlign = 'center';
    context.fillText('Felicitaciones', canvas.width / 2, canvas.height / 2 - 40);
    context.font = '25px sans-serif';
    context.fillText('Kevin Cuadros Casanova', canvas.width / 2, canvas.height / 2 + 10);
    context.textAlign = 'left';
}


function draw(){
    context.clearRect(0,0, canvas.width, canvas.height);
    context.fillStyle='#fff';
    context.fillRect(10, leftPaddleY, paddleWidth, paddleHeight);
    context.fillRect(canvas.width -20, rightPaddleY, paddleWidth, paddleHeight);
    context.beginPath();
    context.arc(ballX, ballY, ballSize, 0, Math.PI * 2, false);
    context.fill();
    context.closePath();
    context.font = '35px sans-serif';
    context.fillText(leftPlayerScore, canvas.width / 4, 50);
    context.fillText(rightPlayerScore, canvas.width * 3 / 4, 50);
    context.font = '20px sans-serif';
    context.fillText(`Nivel: ${currentLevel}`, canvas.width / 2 - 40, 40);
}

function update(){
    ballX += ballSpeedX;
    ballY += ballSpeedY;

    if(ballY <= 0 || ballY >= canvas.height){
        ballSpeedY = -ballSpeedY;
        collisionSound.play();
    }

    if(ballX <= 20 && ballY >= leftPaddleY && ballY <= leftPaddleY + paddleHeight){
        ballSpeedX = -ballSpeedX;
        collisionSound.play();
    }
    if(ballX >= canvas.width - 20 && ballY >= rightPaddleY && ballY <= rightPaddleY + paddleHeight){
        ballSpeedX = -ballSpeedX;
        collisionSound.play();
    }
    
    function resetBallAndCheckScore() {
        if (leftPlayerScore >= WINNING_SCORE || rightPlayerScore >= WINNING_SCORE) {
            if (currentLevel === 1) {
                currentLevel = 2;
                leftPlayerScore = 0;
                rightPlayerScore = 0;
                ballSpeedX = 6;
                ballSpeedY = 4;
            } else {
                gameState = 'gameOver';
                victorySound.play();
            }
        }
        ballX = canvas.width / 2;
        ballY = canvas.height / 2;
        ballSpeedX = -ballSpeedX;
    }

    if (ballX < 0) {
        rightPlayerScore++;
        resetBallAndCheckScore();
    } else if (ballX > canvas.width) {
        leftPlayerScore++;
        resetBallAndCheckScore();
    }

    document.onkeydown = function(e){
        switch(e.key){
            case 'w':
                if(leftPaddleY > 0) leftPaddleY -= paddleSpeed;
                break;
            case 's':
                if(leftPaddleY < canvas.height - paddleHeight) leftPaddleY += paddleSpeed;
                break;
            case 'ArrowUp':
                if(rightPaddleY > 0) rightPaddleY -= paddleSpeed;
                break;
            case 'ArrowDown':
                if(rightPaddleY < canvas.height - paddleHeight) rightPaddleY += paddleSpeed;
                break;
        }
    }
}

function gameLoop(){
    if (gameState === 'playing') {
        update();
        draw();
    } else if (gameState === 'gameOver') {
        drawGameOverScreen();
        return;
    }
    
    requestAnimationFrame(gameLoop);
}


let audioInitialized = false; 

document.addEventListener('keydown', function(e) {
    
    if (!audioInitialized && gameState === 'start') {
        audioInitialized = true;
        introSound.play();
    }

    
    if (e.key === 'Enter' && gameState === 'start') {
        introSound.pause(); 
        portada.style.display = 'none';
        canvas.style.display = 'block';
        gameState = 'playing';
    }
});

gameLoop();

