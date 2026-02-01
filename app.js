const timerMinutes = document.getElementById('timer-minutes');
const timerSeconds = document.getElementById('timer-seconds');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const modeBtns = document.querySelectorAll('.mode-btn');
const completedCountDisp = document.getElementById('completed-count');

const modes = {
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 15
};

let currentMode = 'pomodoro';
let timeLeft = modes[currentMode] * 60;
let timerId = null;
let isRunning = false;
let completedSessions = 0;

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    
    timerMinutes.textContent = minutes.toString().padStart(2, '0');
    timerSeconds.textContent = seconds.toString().padStart(2, '0');
    
    // Update browser tab title
    document.title = `${timerMinutes.textContent}:${timerSeconds.textContent} - ZenFocus`;
}

function startTimer() {
    if (isRunning) {
        clearInterval(timerId);
        startBtn.textContent = 'Start';
        isRunning = false;
    } else {
        isRunning = true;
        startBtn.textContent = 'Pause';
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();
            
            if (timeLeft <= 0) {
                clearInterval(timerId);
                handleTimerComplete();
            }
        }, 1000);
    }
}

function handleTimerComplete() {
    isRunning = false;
    startBtn.textContent = 'Start';
    
    if (currentMode === 'pomodoro') {
        completedSessions++;
        completedCountDisp.textContent = completedSessions;
        alert('Focus session complete! Take a break.');
    } else {
        alert('Break over! Time to focus.');
    }
    
    resetTimer();
}

function resetTimer() {
    clearInterval(timerId);
    isRunning = false;
    startBtn.textContent = 'Start';
    timeLeft = modes[currentMode] * 60;
    updateDisplay();
}

function switchMode(e) {
    const newMode = e.target.dataset.mode;
    if (newMode === currentMode) return;
    
    currentMode = newMode;
    
    // Update UI
    modeBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Change accent color based on mode (optional flair)
    const accentColors = {
        pomodoro: '#7c4dff',
        shortBreak: '#00c853',
        longBreak: '#2979ff'
    };
    document.documentElement.style.setProperty('--accent-color', accentColors[newMode]);
    
    resetTimer();
}

// Event Listeners
startBtn.addEventListener('click', startTimer);
resetBtn.addEventListener('click', resetTimer);
modeBtns.forEach(btn => btn.addEventListener('click', switchMode));

// Initialize
updateDisplay();
