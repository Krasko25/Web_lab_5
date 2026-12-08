const labPreferences = {
  read(key, fallback) {
    try {
      return localStorage.getItem('js-lab-' + key) || fallback;
    } catch {
      return fallback;
    }
  },

  write(key, value) {
    try {
      localStorage.setItem('js-lab-' + key, value);
    } catch {
      return;
    }
  }
};

function labText(russian, english) {
  return document.documentElement.lang === 'en' ? english : russian;
}

function markChoice(container, value) {
  for (const button of container.querySelectorAll('[data-choice]')) {
    button.setAttribute('aria-pressed', String(button.dataset.choice === value));
  }
}
