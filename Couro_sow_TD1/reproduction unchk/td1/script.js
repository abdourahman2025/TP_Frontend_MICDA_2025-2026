const searchBtn = document.getElementById('searchBtn');
const searchBox = document.getElementById('searchBox');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const searchMessage = document.getElementById('searchMessage');

searchBtn.addEventListener('click', () => {
  searchBox.hidden = !searchBox.hidden;
  if (!searchBox.hidden) searchInput.focus();
});

closeSearch.addEventListener('click', () => {
  searchBox.hidden = true;
  searchMessage.textContent = '';
});

document.getElementById('searchSubmit').addEventListener('click', () => {
  const text = searchInput.value.trim();
  searchMessage.textContent = text ? `Recherche simulée : ${text}` : 'Écris un mot à rechercher.';
});

document.getElementById('menuBtn').addEventListener('click', () => {
  alert('Menu du site');
});

document.getElementById('prevBtn').addEventListener('click', () => {
  alert('Il n’y a qu’une seule bannière dans cette version.');
});

document.getElementById('nextBtn').addEventListener('click', () => {
  alert('Il n’y a qu’une seule bannière dans cette version.');
});
