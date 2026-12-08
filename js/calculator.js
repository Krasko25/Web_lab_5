(() => {
  const panel = document.querySelector('#calculator');
  const output = panel.querySelector('#calc-value');
  const history = panel.querySelector('#calc-history');
  const symbols = { add: '+', subtract: '−', multiply: '×', divide: '÷' };
  const operations = {
    add: (left, right) => left + right,
    subtract: (left, right) => left - right,
    multiply: (left, right) => left * right,
    divide: (left, right) => left / right
  };
  let entry = '0';
  let left = null;
  let operator = '';
  let awaitingRight = false;
  let replace = true;
  let expression = '';
  let error = false;

  function format(text) {
    return document.documentElement.lang === 'ru' ? text.replaceAll('.', ',') : text;
  }

  function render() {
    output.textContent = error ? labText('Ошибка', 'Error') : format(entry);
    output.classList.toggle('compact', output.textContent.length > 10);
    history.textContent = format(expression);
    panel.querySelector('[data-key="decimal"]').textContent = format('.');
  }

  function reset() {
    entry = '0';
    left = null;
    operator = '';
    awaitingRight = false;
    replace = true;
    expression = '';
    error = false;
  }

  function storeNumber(value) {
    error = !Number.isFinite(value);
    entry = error ? '0' : String(Number(value.toPrecision(12)));
  }

  function evaluate() {
    expression = left + ' ' + symbols[operator] + ' ' + entry + ' =';
    storeNumber(operations[operator](left, Number(entry)));
    left = null;
    operator = '';
    awaitingRight = false;
    replace = true;
  }

  function input(key) {
    if (error) reset();
    if (key === 'clear') {
      reset();
    } else if (/^\d$/.test(key) || key === 'decimal') {
      if (replace) {
        entry = '0';
        if (!operator) expression = '';
      }
      replace = false;
      awaitingRight = false;
      if (key === 'decimal') {
        if (!entry.includes('.')) entry += '.';
      } else if (entry.replace(/[-.]/g, '').length < 12) {
        entry = entry.replace(/^(-?)0$/, '$1') + key;
      }
    } else if (key in operations) {
      if (operator && !awaitingRight) evaluate();
      if (!error) {
        left = Number(entry);
        operator = key;
        awaitingRight = true;
        expression = entry + ' ' + symbols[key];
        replace = true;
      }
    } else if (key === 'equals' && operator) {
      evaluate();
    } else if (key === 'sign' || key === 'percent') {
      if (!operator) expression = '';
      if (awaitingRight) entry = '0';
      awaitingRight = false;
      if (key === 'sign') entry = entry.startsWith('-') ? entry.slice(1) : '-' + entry;
      else storeNumber(Number(entry) / 100);
      replace = key === 'percent' || entry.includes('e');
    } else if (key === 'backspace' && !replace) {
      entry = entry.slice(0, -1);
      if (!entry || entry === '-') entry = '0';
    }
    render();
  }

  panel.addEventListener('click', event => {
    const button = event.target.closest('[data-key]');
    if (button) input(button.dataset.key);
  });
  const shortcuts = {
    '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide', '%': 'percent',
    '.': 'decimal', ',': 'decimal', '=': 'equals', Enter: 'equals',
    Escape: 'clear', Delete: 'clear', Backspace: 'backspace'
  };
  panel.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Enter' && event.target.closest('button')) return;
    const key = /^\d$/.test(event.key) ? event.key : shortcuts[event.key];
    if (!key) return;
    event.preventDefault();
    input(key);
  });
  document.addEventListener('lab:language', render);
  render();
})();
