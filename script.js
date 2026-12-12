
document.getElementById('burger').onclick = () =>
  document.getElementById('menu').classList.toggle('ouvert');

const slides = document.querySelectorAll('.slide');
let actuelle = 0;
function afficher(i) {
  slides[actuelle].classList.remove('visible');
  actuelle = (i + slides.length) % slides.length;
  slides[actuelle].classList.add('visible');
}
document.querySelector('.gauche').onclick = () => afficher(actuelle - 1);
document.querySelector('.droite').onclick = () => afficher(actuelle + 1);
setInterval(() => afficher(actuelle + 1), 5000);

document.getElementById('haut').onclick = () => window.scrollTo({ top: 0 });
