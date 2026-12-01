document.addEventListener("DOMContentLoaded", () => {
    // 1. Surligne automatiquement le bouton de la page active dans le menu
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    navLinks.forEach(link => {
        link.classList.remove("active", "bg-primary", "text-dark", "fw-semibold", "rounded");
        link.classList.add("text-white");

        if (link.getAttribute("href") === currentPage) {
            link.classList.remove("text-white");
            link.classList.add("active", "bg-primary", "text-dark", "fw-semibold", "rounded");
        }
    });

    // 2. Affiche une confirmation lors de l'envoi du formulaire sur contact.html
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Merci ! Votre message a bien été envoyé.");
            contactForm.reset();
        });
    }
});
