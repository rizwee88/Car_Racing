var startBtn = document.getElementById('str');
var stopBtn = document.getElementById('stp');
var restartBtn = document.getElementById('rest');

var redLight = document.getElementById('red');
var yellowLight = document.getElementById('yellow');
var greenLight = document.getElementById('green');

var timeDisplay = document.getElementById('time');
var car = document.getElementById('car');
var jeep = document.getElementById('jeep');

var timer = 0;
var interval;
var animationId;
var carMoving = false;
var lightTimeouts = [];


function moveCar() {
    var left = parseInt(window.getComputedStyle(car).left) || 0;
    var jeepLeft = parseInt(window.getComputedStyle(jeep).left) || 0;

    car.style.left = (left + 5) + 'px';
    jeep.style.left = (jeepLeft + 5) + 'px';

    animationId = requestAnimationFrame(moveCar);
}


function startTimer() {
    interval = setInterval(() => {
        timer += 0.1;
        timeDisplay.textContent = timer.toFixed(1);
    }, 100);
}
function turnOnLight(light) {
    redLight.style.backgroundColor = '#333';
    yellowLight.style.backgroundColor = '#333';
    greenLight.style.backgroundColor = '#333';

    if (light === 'red') redLight.style.backgroundColor = 'red';
    else if (light === 'yellow') yellowLight.style.backgroundColor = 'yellow';
    else if (light === 'green') greenLight.style.backgroundColor = 'green';
}


startBtn.addEventListener('click', () => {

    if (carMoving) return;

    carMoving = true;
    startTimer();
    turnOnLight('green');
    moveCar();


    lightTimeouts.push(setTimeout(() => {
        turnOnLight('red');
        stopCar();
    }, 10000));


    lightTimeouts.push(setTimeout(() => {
        turnOnLight('yellow');
    }, 20000));


    lightTimeouts.push(setTimeout(() => {
        turnOnLight('green');
        if (!carMoving) {
            carMoving = true;
            moveCar();
        }
    }, 23000));
});


function stopCar() {
    cancelAnimationFrame(animationId);
    clearInterval(interval);
    carMoving = false;
}


stopBtn.addEventListener('click', () => {
    stopCar();
    lightTimeouts.forEach(timeout => clearTimeout(timeout));
});


restartBtn.addEventListener('click', () => {
    stopCar();
    lightTimeouts.forEach(timeout => clearTimeout(timeout));
    lightTimeouts = [];
    timer = 0;
    timeDisplay.textContent = '0.0';
    car.style.left = '0px';
    jeep.style.left = '0px';
    turnOnLight(null);
    carMoving = false;
});
