document.addEventListener('DOMContentLoaded', () => {
  const gameBoard = document.getElementById('game-board');
  const startButton = document.getElementById('start-button');
  const scoreBoard = document.getElementById('score-board');
  const highScoreBoard = document.getElementById('high-score-board');
  const difficultySelect = document.getElementById('difficulty');
  const timerDisplay = document.getElementById('timer');
  const messageDisplay = document.getElementById('message');

  const hitSound = new Audio('sounds/hit.wav');
  const bgMusic = new Audio('sounds/bg-music.wav');
  bgMusic.loop = true;

  let score = 0;
  let highScore = localStorage.getItem('highScore') || 0;
  highScoreBoard.textContent = `High Score: ${highScore}`;

  let lastHole;
  let timeUp = false;
  let difficulty = 'easy';
  let countdown;
  let timeLeft = 20; 

  const difficulties = {
    easy: { minTime: 1000, maxTime: 1500 },
    medium: { minTime: 600, maxTime: 1000 },
    hard: { minTime: 300, maxTime: 600 }
  };

  function createBoard() {
    gameBoard.innerHTML = '';
    for (let i = 0; i < 9; i++) {
      const hole = document.createElement('div');
      hole.classList.add('hole');
      const mole = document.createElement('div');
      mole.classList.add('mole');
      hole.appendChild(mole);
      hole.addEventListener('click', () => whack(hole));
      gameBoard.appendChild(hole);
    }
  }

  function randomTime(min, max) {
    return Math.round(Math.random() * (max - min) + min);
  }

  function randomHole(holes) {
    const idx = Math.floor(Math.random() * holes.length);
    const hole = holes[idx];
    if (hole === lastHole) return randomHole(holes);
    lastHole = hole;
    return hole;
  }

  function peep() {
    const time = randomTime(difficulties[difficulty].minTime, difficulties[difficulty].maxTime);
    const holes = document.querySelectorAll('.hole');
    const hole = randomHole(holes);
    hole.classList.add('up');
    setTimeout(() => {
      hole.classList.remove('up');
      if (!timeUp) peep();
    }, time);
  }

  function startGame() {
    score = 0;
    scoreBoard.textContent = 'Score: 0';
    messageDisplay.textContent = '';
    timeUp = false;
    timeLeft = 10;
    timerDisplay.textContent = `Time: ${timeLeft}s`;

    clearInterval(countdown);
    countdown = setInterval(updateTimer, 1000);

    bgMusic.play();
    peep();

    setTimeout(() => endGame(), timeLeft * 1000);
  }

  function updateTimer() {
    timeLeft--;
    timerDisplay.textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) clearInterval(countdown);
  }

  function endGame() {
    timeUp = true;
    bgMusic.pause();
    messageDisplay.textContent = '⏰ Game Over!';
    if (score > highScore) {
      highScore = score;
      localStorage.setItem('highScore', highScore);
      highScoreBoard.textContent = `High Score: ${highScore}`;
    }
  }

  function whack(hole) {
    if (!hole.classList.contains('up')) return;
    score++;
    scoreBoard.textContent = `Score: ${score}`;
    hitSound.currentTime = 0;
    hitSound.play();
    hole.classList.remove('up');
  }

  difficultySelect.addEventListener('change', (e) => {
    difficulty = e.target.value;
  });

  startButton.addEventListener('click', startGame);

  createBoard();
});
