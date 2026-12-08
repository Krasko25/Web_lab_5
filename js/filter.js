(() => {
  const panel = document.querySelector('#filter');
  const items = panel.querySelectorAll('[data-category]');
  const status = panel.querySelector('.filter-count');
  let category = 'all';

  function render() {
    let visible = 0;
    for (const item of items) {
      item.hidden = category !== 'all' && item.dataset.category !== category;
      if (!item.hidden) visible++;
    }
    markChoice(panel, category);
    status.textContent = labText('Показано ' + visible + ' из ' + items.length, 'Showing ' + visible + ' of ' + items.length);
  }

  panel.querySelector('.filter-options').addEventListener('click', event => {
    const button = event.target.closest('[data-choice]');
    if (!button) return;
    category = button.dataset.choice;
    render();
  });
  document.addEventListener('lab:language', render);
  render();
})();
