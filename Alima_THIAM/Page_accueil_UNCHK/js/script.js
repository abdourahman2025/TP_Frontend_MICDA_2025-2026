// ===== 2. Carrousel =====
const slides = document.querySelectorAll(".slide");  // toutes les images
let indexActuel = 0;                                  // numéro de l'image affichée

function afficherSlide(index) {
    slides[indexActuel].classList.remove("active");   // cache l'image actuelle
    indexActuel = (index + slides.length) % slides.length;  // revient au début après la dernière
    slides[indexActuel].classList.add("active");      // affiche la nouvelle
}

document.getElementById("suivant").addEventListener("click", function () {
    afficherSlide(indexActuel + 1);
});

document.getElementById("precedent").addEventListener("click", function () {
    afficherSlide(indexActuel - 1);
});

// Défilement automatique toutes les 5 secondes
setInterval(function () {
    afficherSlide(indexActuel + 1);
}, 5000);

// ===== 7. Compteurs animés =====
const nombres = document.querySelectorAll(".nombre");

function animerCompteur(element) {
    const cible = Number(element.dataset.cible);  // lit l'attribut data-cible
    const duree = 2000;                            // 2 secondes
    const debut = performance.now();

    function etape(maintenant) {
        const progression = Math.min((maintenant - debut) / duree, 1);  // de 0 à 1
        const valeur = Math.floor(progression * cible);
        element.textContent = valeur.toLocaleString("fr-FR");  // 73797 → « 73 797 »
        if (progression < 1) {
            requestAnimationFrame(etape);  // continue l'animation
        }
    }
    requestAnimationFrame(etape);
}

// Lance l'animation seulement quand les compteurs apparaissent à l'écran
const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
        if (entree.isIntersecting) {
            animerCompteur(entree.target);
            observateur.unobserve(entree.target);  // une seule fois
        }
    });
});

nombres.forEach(function (n) {
    observateur.observe(n);
});

// ===== 9. Bouton « remonter en haut » =====
document.getElementById("haut").addEventListener("click", function (e) {
    e.preventDefault();                                 // empêche le saut brusque du lien
    window.scrollTo({ top: 0, behavior: "smooth" });   // remonte en douceur
});