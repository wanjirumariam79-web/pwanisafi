// Language preference and mobile navigation.
const $ = (id) => document.getElementById(id);

let lang = 'en';
try {
  lang = localStorage.getItem('ps-language') || 'en';
} catch (e) {}

const tr = (en, sw) => (lang === 'sw' ? sw : en);

function applyLanguage() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-sw]').forEach((el) => {
    if (!el.dataset.en) el.dataset.en = el.textContent;
    el.textContent = tr(el.dataset.en, el.dataset.sw);
  });
  $('language').textContent = tr('SW', 'EN');
  document.dispatchEvent(new Event('languagechange'));
}

$('language').addEventListener('click', () => {
  lang = tr('sw', 'en');
  try {
    localStorage.setItem('ps-language', lang);
  } catch (e) {}
  applyLanguage();
});

$('menu').addEventListener('click', () => {
  const open = $('nav').classList.toggle('open');
  $('menu').setAttribute('aria-expanded', String(open));
});

// A missing photo never produces a broken image icon.
document.querySelectorAll('[data-photo]').forEach((el) => {
  const img = new Image();
  img.onload = () => el.classList.add('loaded');
  img.src = 'assets/images/' + el.dataset.photo;
});

applyLanguage();