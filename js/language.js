(() => {
  const panel = document.querySelector('#language');
  const texts = Array.from(document.querySelectorAll('[data-en]'), element => ({
    element,
    russian: element.textContent,
    english: element.dataset.en
  }));
  const attributes = [];
  for (const [selector, name, key] of [
    ['[data-label-en]', 'aria-label', 'labelEn'],
    ['[data-placeholder-en]', 'placeholder', 'placeholderEn']
  ]) {
    for (const element of document.querySelectorAll(selector)) {
      attributes.push({ element, name, russian: element.getAttribute(name), english: element.dataset[key] });
    }
  }

  function apply(language) {
    document.documentElement.lang = language;
    for (const { element, russian, english } of texts) {
      element.textContent = labText(russian, english);
    }
    for (const { element, name, russian, english } of attributes) {
      element.setAttribute(name, labText(russian, english));
    }
    document.title = labText('JS Lab · Лабораторная работа № 5', 'JS Lab · Lab 05');
    markChoice(panel, language);
    document.dispatchEvent(new Event('lab:language'));
  }

  panel.addEventListener('click', event => {
    const button = event.target.closest('[data-choice]');
    if (!button) return;
    apply(button.dataset.choice);
    labPreferences.write('language', button.dataset.choice);
  });

  apply(labPreferences.read('language', 'ru') === 'en' ? 'en' : 'ru');
})();
