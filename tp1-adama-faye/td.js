const imagesDiaporama = [
    {
        src: "images/image.png",
        alt: "Rapport de synthèse sur l'intelligence artificielle dans l'enseignement supérieur sénégalais"
    },
    {
        src: "images/Capture d’écran (688).png",
        alt: "Challenge numérique de l'UN-CHK"
    },
    {
        src: "images/Capture d’écran (689).png",
        alt: "Appel à candidatures pour le Master en Legaltech et pratique du droit"
    },
    {
        src: "images/Capture d’écran (690).png",
        alt: "Appel à candidatures pour la formation continue"
    },
    {
        src: "images/Capture d’écran (691).png",
        alt: "Cérémonie de lancement du rapport sur l'intelligence artificielle"
    },
    {
        src: "images/Capture d’écran (692).png",
        alt: "Campagne de sensibilisation Octobre Rose de l'UN-CHK"
    }
];

const imageDiaporama = document.querySelector(".diapositive");
const boutonPrecedent = document.querySelector(".flecheprecedente");
const boutonSuivant = document.querySelector(".flechesuivante");
const diaporama = document.querySelector(".diaporama");

if (imageDiaporama && boutonPrecedent && boutonSuivant && diaporama) {
    let indexImage = 0;
    let minuterie;

    function afficherImage(index) {
        indexImage = (index + imagesDiaporama.length) % imagesDiaporama.length;
        imageDiaporama.src = imagesDiaporama[indexImage].src;
        imageDiaporama.alt = imagesDiaporama[indexImage].alt;
    }

    function demarrerDefilement() {
        window.clearInterval(minuterie);
        minuterie = window.setInterval(() => {
            afficherImage(indexImage + 1);
        }, 3000);
    }

    boutonPrecedent.addEventListener("click", () => {
        afficherImage(indexImage - 1);
        demarrerDefilement();
    });

    boutonSuivant.addEventListener("click", () => {
        afficherImage(indexImage + 1);
        demarrerDefilement();
    });

    diaporama.addEventListener("mouseenter", () => window.clearInterval(minuterie));
    diaporama.addEventListener("mouseleave", demarrerDefilement);
    diaporama.addEventListener("focusin", () => window.clearInterval(minuterie));
    diaporama.addEventListener("focusout", demarrerDefilement);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        demarrerDefilement();
    }
}

// Sous-menus déroulants : ouverture au clic (utile sur écran tactile)
document.querySelectorAll(".deroulant").forEach((deroulant) => {
    const lien = deroulant.querySelector(":scope > a");

    lien.addEventListener("click", (evenement) => {
        evenement.preventDefault();
        document.querySelectorAll(".deroulant.ouvert").forEach((autre) => {
            if (autre !== deroulant) {
                autre.classList.remove("ouvert");
                autre.querySelector(":scope > a").setAttribute("aria-expanded", "false");
            }
        });
        const ouvert = deroulant.classList.toggle("ouvert");
        lien.setAttribute("aria-expanded", ouvert);
    });
});

// Fermer les sous-menus quand on clique ailleurs ou qu'on appuie sur Échap
function fermerSousMenus() {
    document.querySelectorAll(".deroulant.ouvert").forEach((deroulant) => {
        deroulant.classList.remove("ouvert");
        deroulant.querySelector(":scope > a").setAttribute("aria-expanded", "false");
    });
}

document.addEventListener("click", (evenement) => {
    if (!evenement.target.closest(".deroulant")) {
        fermerSousMenus();
    }
});

document.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape") {
        fermerSousMenus();
        document.activeElement.blur();
    }
});

// Halo vert qui suit le curseur avec un léger retard
const curseur = document.querySelector(".curseur");

if (curseur && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let sourisX = 0;
    let sourisY = 0;
    let haloX = 0;
    let haloY = 0;
    const sansAnimation = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.addEventListener("mousemove", (evenement) => {
        sourisX = evenement.clientX;
        sourisY = evenement.clientY;
        curseur.classList.add("visible");
    });

    document.addEventListener("mouseleave", () => curseur.classList.remove("visible"));

    function suivreSouris() {
        // 0.2 = vitesse de rattrapage (1 = colle exactement à la souris)
        const vitesse = sansAnimation ? 1 : 0.2;
        haloX += (sourisX - haloX) * vitesse;
        haloY += (sourisY - haloY) * vitesse;
        curseur.style.left = haloX + "px";
        curseur.style.top = haloY + "px";
        requestAnimationFrame(suivreSouris);
    }

    suivreSouris();
}

// Menu mobile : les boutons « Menu » et hamburger ouvrent/ferment la navigation
const enTete = document.querySelector(".menu");
const boutonHamburger = document.querySelector(".hamburger");
const boutonsMenu = document.querySelectorAll(".etiquette, .hamburger");

boutonsMenu.forEach((bouton) => {
    bouton.addEventListener("click", () => {
        const ouvert = enTete.classList.toggle("menuouvert");
        boutonHamburger.setAttribute("aria-expanded", ouvert);
        boutonHamburger.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
        if (!ouvert) {
            fermerSousMenus();
        }
    });
});

function fermerGrandMenu() {
    enTete.classList.remove("menuouvert");
    boutonHamburger.setAttribute("aria-expanded", "false");
    boutonHamburger.setAttribute("aria-label", "Ouvrir le menu");
}

document.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape" && enTete.classList.contains("menuouvert")) {
        fermerGrandMenu();
    }
});

// Barre de recherche : la loupe l'ouvre / la ferme
const boutonRecherche = document.querySelector(".recherche");
const champRecherche = document.querySelector("#champrecherche");

function fermerRecherche() {
    enTete.classList.remove("rechercheouverte");
    boutonRecherche.setAttribute("aria-expanded", "false");
}

boutonRecherche.addEventListener("click", () => {
    const ouverte = enTete.classList.toggle("rechercheouverte");
    boutonRecherche.setAttribute("aria-expanded", ouverte);
    if (ouverte) {
        fermerGrandMenu(); // on ne garde qu'un seul panneau ouvert
        champRecherche.focus();
    }
});

// Ouvrir le grand menu ferme la recherche
boutonsMenu.forEach((bouton) => {
    bouton.addEventListener("click", fermerRecherche);
});

document.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape") {
        fermerRecherche();
    }
});

document.addEventListener("click", (evenement) => {
    if (!enTete.contains(evenement.target)) {
        fermerRecherche();
    }
});

// Fermer le grand menu quand on clique en dehors de l'en-tête
document.addEventListener("click", (evenement) => {
    if (enTete.classList.contains("menuouvert") && !enTete.contains(evenement.target)) {
        fermerGrandMenu();
    }
});
