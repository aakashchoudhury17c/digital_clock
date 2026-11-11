
const timeDisplay = document.getElementById("time");
const dateDisplay = document.getElementById("date");
const formatBtn = document.getElementById("formatBtn");

let is24Hour = false;

function updateClock() {
    const now = new Date();

    const timeOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: !is24Hour
    };

    const dateOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    timeDisplay.textContent = now.toLocaleTimeString(
        undefined,
        timeOptions
    );

    dateDisplay.textContent = now.toLocaleDateString(
        undefined,
        dateOptions
    );
}

formatBtn.addEventListener("click", function () {
    is24Hour = !is24Hour;

    formatBtn.textContent = is24Hour
        ? "Switch to 12-Hour Format"
        : "Switch to 24-Hour Format";

    updateClock();
});

// Update the clock every second.
updateClock();
setInterval(updateClock, 1000);
