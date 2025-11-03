const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

const minuteDisplay = document.getElementById('minute');
const secondDisplay = document.getElementById('second');
const millisecondDisplay = document.getElementById('millisecond');

let timerInterval = null;
let elapsedTime = 0;
let startTime = 0;
let isRunning = false;
const SPEED = 3;

function startTimer() {
    
    if (!isRunning){
        startTime = Date.now() - elapsedTime;

        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();

            const ticks = Math.floor(elapsedTime / 1000);
            const displayedTotalSeconds = ticks * SPEED;
            
            if (displayedTotalSeconds >= 30) {      
                clearInterval(timerInterval);
                isRunning = false;
            }

        }, 10);

        isRunning = true;
        
        function updateDisplay() {
            const currentTime = Date.now();
            elapsedTime = currentTime - startTime;

            const ticks = Math.floor(elapsedTime / 1000);
            const displayedTotalSeconds = ticks * SPEED;

            let minute = Math.floor(displayedTotalSeconds / 60) % 60;
            let second = displayedTotalSeconds % 60;
            let millisecond = Math.floor((elapsedTime % 1000) / 10);

            minuteDisplay.textContent = String(minute).padStart(2, '0');
            secondDisplay.textContent = String(second).padStart(2, '0');
            millisecondDisplay.textContent = String(millisecond).padStart(2, '0');
        }
    }
}

function stopTimer() {
    if (isRunning){
        clearInterval(timerInterval);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
    }
}

function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    isRunning = false;
    startTime = 0;

    minuteDisplay.textContent = '00';
    secondDisplay.textContent = '00';
    millisecondDisplay.textContent = '00';
}

if (startBtn) {
    startBtn.addEventListener('click', startTimer);
}

if (stopBtn) {
    stopBtn.addEventListener('click', stopTimer);
}

if (resetBtn) {
    resetBtn.addEventListener('click', resetTimer);
}