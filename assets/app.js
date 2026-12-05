const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const dialog = document.querySelector('#lightbox');
document.querySelector('#year').textContent = new Date().getFullYear();

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

const filters = document.querySelectorAll('.filters button');
const tiles = document.querySelectorAll('.tile');
for (const button of filters) {
  button.addEventListener('click', () => {
    for (const filter of filters) filter.setAttribute('aria-pressed', String(filter === button));
    for (const tile of tiles) {
      tile.hidden = button.dataset.filter !== 'All' && tile.dataset.category !== button.dataset.filter;
    }
  });
}

const preview = dialog.querySelector('img');
for (const tile of tiles) {
  tile.addEventListener('click', () => {
    preview.src = tile.dataset.image;
    preview.alt = tile.dataset.caption;
    dialog.querySelector('p').textContent = tile.dataset.caption;
    dialog.showModal();
  });
}
dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
