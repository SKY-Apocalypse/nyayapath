const tabButtons = document.querySelectorAll('.tabs button');
const panels = document.querySelectorAll('.panel');

tabButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    tabButtons.forEach(function (b) { b.classList.remove('on'); });
    panels.forEach(function (p) { p.classList.remove('on'); });
    btn.classList.add('on');
    document.getElementById(btn.dataset.panel).classList.add('on');
  });
});

const stops = document.querySelectorAll('.stop');
stops.forEach(function (stop, index) {
  stop.addEventListener('click', function () {
    stop.classList.toggle('open');
  });
  stop.querySelector('button').addEventListener('click', function (e) {
    e.stopPropagation();
    stops.forEach(function (s, i) {
      s.classList.toggle('past', i < index);
      s.classList.toggle('here', i === index);
    });
  });
});

const journey = document.querySelector('.journey');
const marker = document.querySelector('.marker');
const fill = document.querySelector('.fill');

function moveMarker() {
  const box = journey.getBoundingClientRect();
  let p = (window.innerHeight / 2 - box.top) / box.height;
  p = Math.max(0, Math.min(1, p));
  marker.style.top = p * box.height + 'px';
  fill.style.height = p * box.height + 'px';
}
window.addEventListener('scroll', moveMarker);
moveMarker();
