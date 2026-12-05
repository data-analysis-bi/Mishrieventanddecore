const url = new URL('index.html', location.href);
const section = document.currentScript.dataset.section;
url.search = location.search;
url.hash = location.hash === '#instagram' ? '#contact' : location.hash || section;
location.replace(url);
