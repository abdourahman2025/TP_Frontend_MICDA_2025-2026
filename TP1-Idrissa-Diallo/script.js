// Sélection des éléments du DOM
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;

function showSlide(index) {
  slides[currentIndex].classList.remove('active');

  if (index >= slides.length) {
    currentIndex = 0; // Aller à la première image
  } else if (index < 0) {
    currentIndex = slides.length - 1; // Aller à la dernière image
  } else {
    currentIndex = index;
  }

  // Ajoute la classe active à la nouvelle slide
  slides[currentIndex].classList.add('active');
}

nextBtn.addEventListener('click', () => {
  showSlide(currentIndex + 1);
});

prevBtn.addEventListener('click', () => {
  showSlide(currentIndex - 1);
});



