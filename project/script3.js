let hr = 0;
let min = 0;
let sec = 0;
let ms = 0;

let timer = null;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

function updateDisplay() {
    display.innerHTML =
        String(hr).padStart(2, "0") + ":" +
        String(min).padStart(2, "0") + ":" +
        String(sec).padStart(2, "0") + ":" +
        String(ms).padStart(2, "0");
}

function startWatch() {

    if (timer != null) return;

    timer = setInterval(function () {

        ms++;

        if (ms == 100) {
            ms = 0;
            sec++;
        }

        if (sec == 60) {
            sec = 0;
            min++;
        }

        if (min == 60) {
            min = 0;
            hr++;
        }

        updateDisplay();

    }, 10);
}

function stopWatch() {
    clearInterval(timer);
    timer = null;
}

function resetWatch() {
    stopWatch();

    hr = 0;
    min = 0;
    sec = 0;
    ms = 0;

    updateDisplay();
    laps.innerHTML = "";
}

function addLap() {
    let li = document.createElement("li");
    li.innerHTML = display.innerHTML;
    laps.appendChild(li);
}

startBtn.addEventListener("click", startWatch);
stopBtn.addEventListener("click", stopWatch);
resetBtn.addEventListener("click", resetWatch);
lapBtn.addEventListener("click", addLap);

updateDisplay();