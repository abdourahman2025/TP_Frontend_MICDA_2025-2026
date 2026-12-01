
const slides = document.querySelectorAll(".slide");
let index = 0;

function afficherImage(numero) {
    slides[index].classList.remove("active");

    index = (numero + slides.length) % slides.length;

    slides[index].classList.add("active");
}

function imageSuivante() {
    afficherImage(index + 1);
}

function imagePrecedente() {
    afficherImage(index - 1);
}

setInterval(imageSuivante, 6000);



// Bouton hamburger
const boutonHamburger = document.querySelector(".bouton-hamburger");
const menuNavigation = document.querySelector("#menuNavigation");

// Ouvrir ou fermer le menu
boutonHamburger.addEventListener("click", function () {
    menuNavigation.classList.toggle("menu-cache");
});




/* Animation des chiffres UN-CHK */
const compteurs = document.querySelectorAll(".compteur");
const sectionChiffres = document.querySelector(".chiffres");

let animationLancee = false;

function animerChiffres() {
    if (animationLancee || !sectionChiffres) return;

    const position = sectionChiffres.getBoundingClientRect();

    if (position.top < window.innerHeight) {
        animationLancee = true;

        compteurs.forEach((compteur) => {
            const cible = Number(compteur.dataset.cible);
            const duree = 2000;
            const debut = performance.now();

            function mettreAJour(maintenant) {
                const progression = Math.min(
                    (maintenant - debut) / duree,
                    1
                );

                const valeur = Math.floor(cible * progression);
                compteur.textContent = valeur.toLocaleString("fr-FR");

                if (progression < 1) {
                    requestAnimationFrame(mettreAJour);
                }
            }

            requestAnimationFrame(mettreAJour);
        });
    }
}

window.addEventListener("scroll", animerChiffres);
window.addEventListener("load", animerChiffres);

