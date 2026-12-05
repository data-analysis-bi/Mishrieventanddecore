const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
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

const copyInquiry = document.querySelector('#copy-inquiry');
const inquiryMessage = document.querySelector('#inquiry-message');
const copyStatus = document.querySelector('#copy-inquiry-status');

copyInquiry.hidden = false;
copyInquiry.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(inquiryMessage.value);
    copyStatus.textContent = 'Copied. Open Instagram and paste it into your message.';
  } catch {
    inquiryMessage.focus();
    inquiryMessage.select();
    copyStatus.textContent = 'The message is selected. Copy it using your device.';
  }
});
