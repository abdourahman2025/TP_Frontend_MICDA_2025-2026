// Carrousel
const slides = [...document.querySelectorAll('.slide')];
const thumbs = [...document.querySelectorAll('#thumbs button')].slice(0, 3);
let i = 0, timer;

function go(n) {
  i = (n + slides.length) % slides.length;
  slides.forEach((s, k) => s.classList.toggle('on', k === i));
  thumbs.forEach((t, k) => t.classList.toggle('on', k === i));
}
function auto() {
  clearInterval(timer);
  timer = setInterval(() => go(i + 1), 6000);
}
document.getElementById('next').onclick = () => { go(i + 1); auto(); };
document.getElementById('prev').onclick = () => { go(i - 1); auto(); };
thumbs.forEach((t, k) => t.onclick = () => { go(k); auto(); });
auto();

// Menu mobile
const b = document.getElementById('burger');
const nav = document.getElementById('nav');
b.onclick = () => {
  const o = nav.classList.toggle('open');
  b.setAttribute('aria-expanded', o);
};

// Compteurs animés
document.querySelectorAll('.stats b').forEach(el => {
  const t = +el.dataset.n;
  let v = 0;
  const s = setInterval(() => {
    v += Math.ceil(t / 30);
    if (v >= t) { v = t; clearInterval(s); }
    el.textContent = v;
  }, 40);
});