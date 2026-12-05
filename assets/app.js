const config = window.MISHRI || {};
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const form = document.querySelector('#inquiry');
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

const phone = (config.whatsapp || '').replace(/\D/g, '');
const links = {
  email: config.email && 'mailto:' + config.email,
  whatsapp: phone && 'https://wa.me/' + phone,
  instagram: config.instagram
};
for (const [key, href] of Object.entries(links)) {
  if (!href) continue;
  const link = document.querySelector('[data-' + key + ']');
  link.href = href;
  link.hidden = false;
  link.parentElement.hidden = false;
}

const eventPicker = form.elements.namedItem('event');
function selectEvent(value) {
  if (Array.from(eventPicker.options).some(option => option.value === value)) {
    eventPicker.value = value;
  }
}
selectEvent(new URLSearchParams(location.search).get('event'));
for (const link of document.querySelectorAll('[data-event]')) {
  link.addEventListener('click', () => selectEvent(decodeURIComponent(link.dataset.event)));
}

if (config.formEndpoint || config.email) form.hidden = false;
if (!form.hidden || Object.values(links).some(Boolean)) {
  document.querySelector('#contact-unavailable').hidden = true;
}

const status = document.querySelector('#form-status');
const submit = form.querySelector('button[type="submit"]');
form.addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  if (!config.formEndpoint) {
    if (!config.email) return;
    const body = Object.entries(data)
      .filter(([, value]) => value)
      .map(([key, value]) => key + ': ' + value)
      .join('\n');
    location.href = links.email + '?subject=' + encodeURIComponent('Mishri consultation inquiry')
      + '&body=' + encodeURIComponent(body);
    status.textContent = 'Send the draft from your email app to complete your inquiry.';
    return;
  }

  submit.disabled = true;
  status.textContent = 'Sending…';
  try {
    const response = await fetch(config.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Inquiry rejected');
    form.reset();
    status.textContent = 'Thank you. Your inquiry has been received.';
  } catch {
    status.textContent = 'Your inquiry could not be sent. Please try again.';
  } finally {
    submit.disabled = false;
  }
});
