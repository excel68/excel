// Get elements
const minutesDisplay = document.getElementById("minutes");
const secondsDisplay = document.getElementById("seconds");
const minutesInput = document.getElementById("minutes-input");
const form = document.querySelector("form");
const stopBtn = document.getElementById("stop-btn");

let countdown;
let totalSeconds = 0;

// Start Timer
form.addEventListener("submit", function (e) {
    e.preventDefault();

    clearInterval(countdown);

    let minutes = Number(minutesInput.value);

    if (minutes <= 0) {
        alert("Please enter a valid number of minutes.");
        return;
    }

    totalSeconds = minutes * 60;

    updateDisplay();

    countdown = setInterval(function () {
        totalSeconds--;

        updateDisplay();

        if (totalSeconds <= 0) {
            clearInterval(countdown);
            alert("Time's up!");
        }
    }, 1000);
});

// Stop Timer
stopBtn.addEventListener("click", function () {
    clearInterval(countdown);
});

// Update Display
function updateDisplay() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    minutesDisplay.textContent = String(minutes).padStart(2, "0");
    secondsDisplay.textContent = String(seconds).padStart(2, "0");
}