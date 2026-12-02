// Menu mobile
document.getElementById('burger').onclick = () =>
  document.getElementById('menu').classList.toggle('open');

// Slider (images de la bannière)
const slides = document.querySelectorAll('.slide');
let cur = 0, timer;
function go(n) {
  cur = (n + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === cur));
  clearInterval(timer);
  timer = setInterval(() => go(cur + 1), 5000);
}
document.getElementById('prev').onclick = () => go(cur - 1);
document.getElementById('next').onclick = () => go(cur + 1);
go(0);

// Compteurs animés
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.n, t0 = performance.now();
    (function step(t) {
      const p = Math.min((t - t0) / 1500, 1);
      el.textContent = Math.floor(end * p).toLocaleString('fr-FR');
      if (p < 1) requestAnimationFrame(step);
    })(t0);
    obs.unobserve(el);
  });
}, { threshold: .4 });
document.querySelectorAll('[data-n]').forEach(c => obs.observe(c));
