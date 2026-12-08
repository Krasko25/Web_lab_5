(() => {
  const panel = document.querySelector('#slider');
  const slides = Array.from(panel.querySelectorAll('.slide'));
  const dots = panel.querySelectorAll('[data-slide]');
  const direction = panel.querySelector('#slide-direction');
  const step = panel.querySelector('#slide-step');
  const speed = panel.querySelector('#slide-speed');
  const status = panel.querySelector('#slide-status');
  let current = 0;

  function wrap(index) {
    return (index % slides.length + slides.length) % slides.length;
  }

  function announce() {
    status.textContent = (current + 1) + ' / ' + slides.length + ' · ' + slides[current].textContent.trim();
  }

  function move(distance) {
    if (!distance) return;
    const start = current;
    current = wrap(start + distance);
    for (const [index, slide] of slides.entries()) {
      for (const animation of slide.getAnimations()) animation.cancel();
      slide.classList.toggle('active-slide', index === current);
      slide.setAttribute('aria-hidden', String(index !== current));
      dots[index].setAttribute('aria-pressed', String(index === current));
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const sign = Math.sign(distance);
      for (let offset = 0; offset <= Math.abs(distance); offset++) {
        const position = offset * sign;
        slides[wrap(start + position)].animate([
          { transform: 'translateX(' + position * 100 + '%)', visibility: 'visible' },
          { transform: 'translateX(' + (position - distance) * 100 + '%)', visibility: 'visible' }
        ], { duration: Number(speed.value), easing: 'ease-in-out' });
      }
    }
    panel.querySelector('#slide-number').textContent = String(current + 1).padStart(2, '0');
    announce();
  }

  function advance(sign) {
    move(sign * Number(direction.value) * Number(step.value));
  }

  panel.querySelector('#slide-prev').addEventListener('click', () => advance(-1));
  panel.querySelector('#slide-next').addEventListener('click', () => advance(1));
  for (const dot of dots) {
    dot.addEventListener('click', () => move(Number(dot.dataset.slide) - current));
  }
  document.addEventListener('lab:language', announce);
  announce();
})();
