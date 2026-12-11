(() => {
  const key = 'hushchecker_language';
  const switcher = document.querySelector('.language-switch');
  if (!switcher) return;

  const buttons = Array.from(switcher.querySelectorAll('[data-language]'));
  const text = Array.from(document.querySelectorAll('[data-en]'), element => ({
    element,
    ru: element.textContent,
    en: element.dataset.en,
  }));
  const attributes = ['aria', 'alt', 'content'].flatMap(name => {
    const attribute = name === 'aria' ? 'aria-label' : name;
    return Array.from(document.querySelectorAll('[data-en-' + name + ']'), element => ({
      element,
      attribute,
      ru: element.getAttribute(attribute),
      en: element.getAttribute('data-en-' + name),
    }));
  });

  function selectLanguage(language) {
    document.documentElement.lang = language;
    text.forEach(item => { item.element.textContent = item[language]; });
    attributes.forEach(item => item.element.setAttribute(item.attribute, item[language]));
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  }

  let saved;
  try { saved = localStorage.getItem(key); } catch { /* The switcher works without storage. */ }
  const requested = new URLSearchParams(location.search).get('lang');
  if (['en', 'ru'].includes(requested)) saved = requested;
  selectLanguage(saved === 'en' ? 'en' : 'ru');
  if (requested === saved) {
    try { localStorage.setItem(key, saved); } catch { /* Storage may be disabled. */ }
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    const language = button.dataset.language;
    selectLanguage(language);
    if (location.protocol !== 'file:' && new URLSearchParams(location.search).has('lang')) {
      const url = new URL(location.href);
      url.searchParams.set('lang', language);
      history.replaceState(history.state, '', url);
    }
    try { localStorage.setItem(key, language); } catch { /* Keep the choice on this page. */ }
  }));
  switcher.hidden = false;
})();
