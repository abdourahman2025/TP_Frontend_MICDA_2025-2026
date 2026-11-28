// Textes affichés dans la fenêtre « En savoir plus »
const infos = {
  "Dakar": "Capitale du Sénégal, Dakar est une ville animée entre océan et marchés colorés. À voir : l'île de Gorée, le monument de la Renaissance africaine et la corniche.",
  "Le Lac Rose": "Le lac Retba doit sa couleur à des micro-organismes qui vivent dans son eau très salée. Les ramasseurs de sel y travaillent toute l'année.",
  "La Casamance": "Au sud du pays, la Casamance est faite de mangroves, de rizières et de villages traditionnels. C'est une région idéale pour la nature et la rencontre."
};

const modal = new bootstrap.Modal(document.getElementById("modalLieu"));

document.querySelectorAll(".btn-savoir").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const lieu = bouton.dataset.lieu;
    document.getElementById("modalTitre").textContent = lieu;
    document.getElementById("modalTexte").textContent = infos[lieu];
    modal.show();
  });
});

// Lien actif dans la navbar selon la section visible
const liens = document.querySelectorAll(".nav-link");
const sections = [...liens].map((l) => document.querySelector(l.getAttribute("href")));

window.addEventListener("scroll", () => {
  const position = window.scrollY + 120;
  let actif = 0;
  sections.forEach((section, i) => {
    if (section && section.offsetTop <= position) actif = i;
  });
  liens.forEach((l, i) => l.classList.toggle("active", i === actif));
});

// Année automatique dans le footer
document.getElementById("annee").textContent = new Date().getFullYear();
