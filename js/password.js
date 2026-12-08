(() => {
  const field = document.querySelector('#password-input');
  const toggle = document.querySelector('#password-toggle');

  function render() {
    const visible = field.type === 'text';
    toggle.setAttribute('aria-pressed', String(visible));
    toggle.setAttribute('aria-label', labText('Показать пароль', 'Show password'));
    toggle.title = visible ? labText('Скрыть пароль', 'Hide password') : labText('Показать пароль', 'Show password');
    toggle.querySelector('use').setAttribute('href', visible ? '#i-eyeoff' : '#i-eye');
  }

  toggle.addEventListener('click', () => {
    field.type = field.type === 'password' ? 'text' : 'password';
    render();
  });
  document.addEventListener('lab:language', render);
  render();
})();
