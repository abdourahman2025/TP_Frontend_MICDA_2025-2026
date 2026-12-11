//Menu burger 
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  const ouvert = nav.classList.toggle("open");
  burger.classList.toggle("open", ouvert);
  burger.setAttribute("aria-expanded", ouvert);
});


nav.querySelectorAll("a").forEach(lien => {
  lien.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.classList.remove("open");
  });
});

// slider
const slides = document.querySelectorAll(".slide");
const dotsBox = document.getElementById("dots");
let index = 0;
let timer;

// Création des points de navigation
slides.forEach((_, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", "Diapositive " + (i + 1));
  b.addEventListener("click", () => { afficher(i); relancer(); });
  dotsBox.appendChild(b);
});
const dots = dotsBox.querySelectorAll("button");

function afficher(n) {
  index = (n + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("active", i === index));
  dots.forEach((d, i) => d.classList.toggle("active", i === index));
}
function relancer() {
  clearInterval(timer);
  timer = setInterval(() => afficher(index + 1), 5000);
}

document.getElementById("next").addEventListener("click", () => { afficher(index + 1); relancer(); });
document.getElementById("prev").addEventListener("click", () => { afficher(index - 1); relancer(); });

afficher(0);
relancer();

//  Compteurs animés 
const compteurs = document.querySelectorAll(".count");

function animer(el) {
  const cible = +el.dataset.target;
  const duree = 1500;
  const debut = performance.now();
  function etape(t) {
    const p = Math.min((t - debut) / duree, 1);
    el.textContent = Math.floor(p * cible).toLocaleString("fr-FR");
    if (p < 1) requestAnimationFrame(etape);
  }
  requestAnimationFrame(etape);
}

const observateur = new IntersectionObserver((entrees, obs) => {
  entrees.forEach(e => {
    if (e.isIntersecting) { animer(e.target); obs.unobserve(e.target); }
  });
}, { threshold: 0.5 });

compteurs.forEach(c => observateur.observe(c));