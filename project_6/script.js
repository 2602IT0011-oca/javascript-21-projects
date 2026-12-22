const timerValue = document.querySelector("#timer-value");
const timerDisplay = document.querySelector("#timer-display");
const startBtn = document.querySelector("#start-btn");
const stopBtn = document.querySelector("#stop-btn");
const resetBtn = document.querySelector("#reset-btn");

let totalSeconds = 0;
let intervalId = 0;

startBtn.addEventListener("click", () => {
    if (intervalId > 0) {
        return;
    }
    if (totalSeconds === 0) {
        if (!timerValue.checkValidity()) {
            return;
        }
        totalSeconds = timerValue.value * 60;
    }

    timerDisplay.textContent = `${String(Math.floor(totalSeconds / 60)).padStart(2, "0")} : ${String(totalSeconds % 60).padStart(2, "0")}`;

    intervalId = setInterval(() => {
        totalSeconds--;

        if (totalSeconds <= 50) {
            document.body.style.backgroundColor = "red";
        }

        timerDisplay.textContent = `${String(Math.floor(totalSeconds / 60)).padStart(2, "0")} : ${String(Math.floor(totalSeconds % 60)).padStart(2, "0")}`;
        if (totalSeconds === 0) {
            clearInterval(intervalId);
            intervalId = 0;
        }
    }, 1000);
});

stopBtn.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = 0;
});

resetBtn.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = 0;
    timerValue.value = 0;
    totalSeconds = 0;
    timerDisplay.textContent = `${String(Math.floor(totalSeconds / 60)).padStart(2, "0")} : ${String(totalSeconds % 60).padStart(2, "0")}`;
});
