// Language switch for standalone pages (expo.html). Shares the saved choice with index.html.
(function () {
  let lang = 'en';
  try { lang = localStorage.getItem('lang') || 'en'; } catch (e) {}

  function apply(l) {
    const t = TRANSLATIONS[l];
    if (!t) return;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      if (t[el.dataset.i18n] !== undefined) el.textContent = t[el.dataset.i18n];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      if (t[el.dataset.i18nHtml] !== undefined) el.innerHTML = t[el.dataset.i18nHtml];
    });
    document.documentElement.lang = l;
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === l));
    lang = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
  }

  document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => apply(b.dataset.lang)));
  if (lang !== 'en') apply(lang);
})();
