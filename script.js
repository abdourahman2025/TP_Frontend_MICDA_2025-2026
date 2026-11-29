//  Menu mobile 
const btnMenu = document.getElementById('btn-menu');
const nav = document.getElementById('nav');
btnMenu.addEventListener('click', () => nav.classList.toggle('ouvert'));

const slides = document.querySelectorAll('#carrousel .slide');
let courant = 0;
let minuteur;

function afficher(n) {
  slides[courant].classList.remove('actif');
  courant = (n + slides.length) % slides.length;   // revient au début/à la fin
  slides[courant].classList.add('actif');
}

function demarrer() {
  minuteur = setInterval(() => afficher(courant + 1), 5000);  // 5 secondes
}
function arreter() { clearInterval(minuteur); }

document.getElementById('suiv').addEventListener('click', () => { afficher(courant + 1); arreter(); demarrer(); });
document.getElementById('prec').addEventListener('click', () => { afficher(courant - 1); arreter(); demarrer(); });

// Pause quand la souris est sur le carrousel
const carrousel = document.getElementById('carrousel');
carrousel.addEventListener('mouseenter', arreter);
carrousel.addEventListener('mouseleave', demarrer);

demarrer();
//  Bouton « retour en haut » 
const haut = document.getElementById('haut');
window.addEventListener('scroll', () => {
  haut.classList.toggle('visible', window.scrollY > 300);
});
haut.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

//  Barre de recherche 
document.getElementById('btn-recherche').addEventListener('click', () => {
  const terme = prompt('Rechercher sur le site :');
  if (terme) alert('Recherche : ' + terme);
});