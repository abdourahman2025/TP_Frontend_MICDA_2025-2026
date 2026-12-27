// Menu mobile : ouverture/fermeture
const mobileToggle = document.getElementById("mobileToggle");
const mainNav = document.getElementById("mainNav");

mobileToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("show");
  mobileToggle.setAttribute("aria-expanded", String(isOpen));
  mobileToggle.textContent = isOpen ? "✕" : "☰";
});

// Menus déroulants
document.querySelectorAll(".dropdown-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const parent = button.closest(".nav-item");
    const wasOpen = parent.classList.contains("open");
    document.querySelectorAll(".nav-item.open").forEach((item) => item.classList.remove("open"));
    if (!wasOpen) parent.classList.add("open");
  });
});

// Afficher/masquer la recherche
const searchToggle = document.getElementById("searchToggle");
const searchPanel = document.getElementById("searchPanel");
searchToggle.addEventListener("click", () => {
  searchPanel.classList.toggle("show");
  if (searchPanel.classList.contains("show")) {
    document.getElementById("searchInput").focus();
  }
});

// Démonstration : la recherche n'interroge pas le vrai site.
document.getElementById("searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const query = document.getElementById("searchInput").value.trim();
  if (!query) {
    alert("Entrez un mot à rechercher.");
    return;
  }
  alert(`Maquette pédagogique : la recherche « ${query} » n'est pas connectée au site officiel.`);
});

// Bouton MENU : ramener l'utilisateur en haut de la page
document.getElementById("allMenu").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Fermer les menus déroulants lorsqu'on clique ailleurs
document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-item")) {
    document.querySelectorAll(".nav-item.open").forEach((item) => item.classList.remove("open"));
  }
});
