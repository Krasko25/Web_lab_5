(() => {
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.querySelector('#nav-toggle');
  const links = sidebar.querySelectorAll('.nav-link');

  function setOpen(open) {
    sidebar.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  function highlight() {
    const hash = location.hash || '#overview';
    for (const link of links) {
      const current = link.hash === hash;
      link.classList.toggle('active', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  toggle.addEventListener('click', () => setOpen(!sidebar.classList.contains('open')));
  sidebar.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sidebar.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.addEventListener('hashchange', highlight);
  highlight();
})();
