let seconds = 3600;
let interval = null;
const timer = document.getElementById('timer');
const status = document.getElementById('status');
const count = document.getElementById('count');
const boxes = document.querySelectorAll('.check input');

function show() {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  timer.textContent = m + ':' + s;
}

document.getElementById('start').addEventListener('click', function () {
  if (interval) return;
  interval = setInterval(function () {
    seconds--;
    show();
    if (seconds <= 0) {
      clearInterval(interval);
      status.textContent = 'The first hour is over. Keep going with the remaining steps.';
    }
  }, 1000);
});

boxes.forEach(function (box) {
  box.addEventListener('change', function () {
    box.closest('.check').classList.toggle('ticked', box.checked);
    const done = document.querySelectorAll('.check input:checked').length;
    count.textContent = done + ' of 5 steps done.';
  });
});
