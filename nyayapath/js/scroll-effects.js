const bar = document.getElementById('progress');
const nav = document.querySelector('nav');

window.addEventListener('scroll', function () {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (window.scrollY / total) * 100 + '%';
  nav.classList.toggle('small', window.scrollY > 50);
});

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      setTimeout(function () { entry.target.classList.add('done'); }, 1200);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(function (el) {
  observer.observe(el);
});

(function () {
  const hero = document.getElementById('hero');
  const word = document.getElementById('rotator');
  if (!hero || !word) return;

  hero.addEventListener('mousemove', function (e) {
    const box = hero.getBoundingClientRect();
    hero.style.setProperty('--x', e.clientX - box.left + 'px');
    hero.style.setProperty('--y', e.clientY - box.top + 'px');
  });

  const words = ['the police', 'a court', 'a lawyer', 'free legal aid'];
  let i = 0;
  setInterval(function () {
    word.style.opacity = 0;
    setTimeout(function () {
      i = (i + 1) % words.length;
      word.textContent = words[i];
      word.style.opacity = 1;
    }, 300);
  }, 2500);
})();
