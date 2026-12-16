// Keep keyboard and assistive navigation instant, including Escape during entry.
document.addEventListener('pointerdown', () => {
  document.documentElement.classList.add('pointer-input');
}, true);
document.addEventListener('keydown', () => {
  document.documentElement.classList.remove('pointer-input');
}, true);

const gesture = document.querySelector('#instructions span');
if (gesture && matchMedia('(pointer: coarse)').matches) gesture.textContent = 'Double-tap';
