(() => {
  const form = document.querySelector('#random-form');
  const minimum = form.querySelector('#minimum');
  const maximum = form.querySelector('#maximum');
  const output = form.querySelector('#random-result');
  const error = form.querySelector('#range-error');
  form.noValidate = true;

  function validate() {
    const min = minimum.valueAsNumber;
    const max = maximum.valueAsNumber;
    if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max)) {
      return labText('Введите два целых числа в безопасном диапазоне JavaScript.', 'Enter two safe integers.');
    }
    if (min > max) {
      return labText('Нижняя граница должна быть меньше верхней или равна ей.', 'The minimum must be less than or equal to the maximum.');
    }
    if (!Number.isSafeInteger(max - min + 1)) {
      return labText('Уменьшите диапазон чисел.', 'Choose a smaller range.');
    }
    return '';
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    error.textContent = validate();
    if (error.textContent) {
      output.value = '—';
      return;
    }
    const min = minimum.valueAsNumber;
    const count = maximum.valueAsNumber - min + 1;
    output.value = String(min + Math.floor(Math.random() * count));
  });
  form.addEventListener('input', () => {
    error.textContent = '';
    output.value = '—';
  });
  document.addEventListener('lab:language', () => {
    if (error.textContent) error.textContent = validate();
  });
})();
