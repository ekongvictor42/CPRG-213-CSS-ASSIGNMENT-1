let days = document.querySelectorAll(".day-selector li");
let full = document.getElementById("full");
let half = document.getElementById("half");
let clearButton = document.getElementById("clear-button");
let cost = document.getElementById("calculated-cost");

let dayCount = 0;
let rate = 35;

days.forEach(function (day) {
    day.addEventListener("click", function () {
        if (!day.classList.contains("clicked")) {
            day.classList.add("clicked");
            dayCount = dayCount + 1;
            updateTotal();
        }
    });
});

full.addEventListener("click", function () {
    rate = 35;
    full.classList.add("clicked");
    half.classList.remove("clicked");
    updateTotal();
});

half.addEventListener("click", function () {
    rate = 20;
    half.classList.add("clicked");
    full.classList.remove("clicked");
    updateTotal();
});

clearButton.addEventListener("click", function () {
    days.forEach(function (day) {
        day.classList.remove("clicked");
    });
    dayCount = 0;
    cost.textContent = 0;
});

function updateTotal() {
    let total = dayCount * rate;
    cost.textContent = total;
}
