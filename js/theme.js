(() => {
  const panel = document.querySelector('#theme');

  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    markChoice(panel, theme);
  }

  panel.addEventListener('click', event => {
    const button = event.target.closest('[data-choice]');
    if (!button) return;
    apply(button.dataset.choice);
    labPreferences.write('theme', button.dataset.choice);
  });

  apply(labPreferences.read('theme', 'light') === 'dark' ? 'dark' : 'light');
})();
