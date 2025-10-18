const car = document.getElementById('car');
const jeep = document.getElementById('jeep');
const startBtn = document.getElementById('str');
const stopBtn = document.getElementById('stp');
const restartBtn = document.getElementById('rest');
const timeDisplay = document.getElementById('time');

// 🚦 signal lights
const redLight = document.getElementById('red');
const yellowLight = document.getElementById('yellow');
const greenLight = document.getElementById('green');

let carPosition = 0;
let jeepPosition = 0;
let gameInterval = null;
let timerInterval = null;
let signalTimeout = null;
let elapsedTime = 0;
let gameRunning = false;

// ✅ Signal light function
function changeSignal(color) {
  redLight.classList.remove('on');
  yellowLight.classList.remove('on');
  greenLight.classList.remove('on');

  if (color === 'red') redLight.classList.add('on');
  else if (color === 'yellow') yellowLight.classList.add('on');
  else if (color === 'green') greenLight.classList.add('on');
}

// 🚀 Start Game
function startGame() {
  if (gameRunning) return; // prevent multiple clicks
  gameRunning = true;

  // 1️⃣ Signal Green
  changeSignal('green');

  // 2️⃣ Start car movement
  gameInterval = setInterval(() => {
    carPosition += 5;
    jeepPosition += 4;

    car.style.left = carPosition + 'px';
    jeep.style.left = jeepPosition + 'px';

    if (carPosition > window.innerWidth) carPosition = -100;
    if (jeepPosition > window.innerWidth) jeepPosition = -150;
  }, 50);

  // 3️⃣ Timer start
  timerInterval = setInterval(() => {
    elapsedTime += 0.1;
    timeDisplay.textContent = elapsedTime.toFixed(1);
  }, 100);

  // 4️⃣ After 10 seconds → Red signal & stop cars
  signalTimeout = setTimeout(() => {
    changeSignal('red');
    stopCars();
  }, 10000); // 10 seconds
}

// ✋ Stop function (user button)
function stopGame() {
  stopCars();
  clearInterval(timerInterval);
  clearTimeout(signalTimeout);
  gameRunning = false;
  timerInterval = null;
  signalTimeout = null;
}

// 🛑 Stop cars (used for red signal or manual stop)
function stopCars() {
  clearInterval(gameInterval);
  gameInterval = null;
}

// 🔁 Restart function
function restartGame() {
  stopGame();
  carPosition = 0;
  jeepPosition = 0;
  elapsedTime = 0;
  timeDisplay.textContent = '0.0';
  car.style.left = carPosition + 'px';
  jeep.style.left = jeepPosition + 'px';
  changeSignal('red');
  startGame();
}

// 🎮 Button Listeners
startBtn.addEventListener('click', startGame);
stopBtn.addEventListener('click', stopGame);
restartBtn.addEventListener('click', restartGame);
