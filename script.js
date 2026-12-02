$(document).ready(function () {
  // Gestion du lien actif dans la navbar
  $(".navbar-nav .nav-link").on("click", function () {
    $(".navbar-nav .nav-link")
      .removeClass("active btn btn-primary text-dark fw-semibold px-3 py-1 rounded-1")
      .addClass("text-white");

    $(this)
      .removeClass("text-white")
      .addClass("active btn btn-primary text-dark fw-semibold px-3 py-1 rounded-1");
  });

  // Action au clic sur "En savoir plus"
  $(".btn-detail").on("click", function (e) {
    e.preventDefault();
    const lieu = $(this).data("lieu");
    alert("Bienvenue ! Vous explorez la destination : " + lieu);
  });
});