// Front page carousel: auto-advances every 6 s, pauses on hover/focus, respects reduced motion.
document.querySelectorAll('.carousel').forEach(function (root) {
  var slides = root.querySelectorAll('.slide');
  var dots = root.querySelectorAll('.carousel-dots button');
  if (slides.length < 2) return;
  var i = 0, timer = null;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(n) {
    slides[i].classList.remove('is-active');
    if (dots[i]) dots[i].removeAttribute('aria-current');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-active');
    if (dots[i]) dots[i].setAttribute('aria-current', 'true');
  }
  function start() { if (!reduce) { stop(); timer = setInterval(function () { show(i + 1); }, 6000); } }
  function stop() { if (timer) clearInterval(timer); timer = null; }

  root.querySelector('.prev').addEventListener('click', function () { show(i - 1); start(); });
  root.querySelector('.next').addEventListener('click', function () { show(i + 1); start(); });
  dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); start(); }); });
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);
  start();
});
