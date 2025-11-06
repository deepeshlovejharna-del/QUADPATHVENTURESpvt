// Dynamically update the year
document.getElementById("year").textContent = new Date().getFullYear();

// Simple countdown timer (3 hours from now)
let countDownTime = new Date().getTime() + (3 * 60 * 60 * 1000);

let timer = setInterval(function () {
  let now = new Date().getTime();
  let distance = countDownTime - now;

  if (distance < 0) {
    clearInterval(timer);
    document.getElementById("timer").innerHTML = "00:00:00";
    return;
  }

  let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("timer").innerHTML =
    (hours < 10 ? "0" + hours : hours) + ":" +
    (minutes < 10 ? "0" + minutes : minutes) + ":" +
    (seconds < 10 ? "0" + seconds : seconds);
}, 1000);
