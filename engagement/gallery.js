const gallery = document.querySelector('.collage');
const board = gallery.querySelector('.board');
const viewer = document.querySelector('#viewer');
let lastTap;
let drag;
let topLayer = 0;

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const returns = new Map();
let glide;

function stopGlide() {
  cancelAnimationFrame(glide);
}

// A short, decelerating coast for the board. Prints stay exactly where dropped.
function coast({ samples }) {
  const first = samples[0];
  const last = samples.at(-1);
  const elapsed = last.time - first.time;
  if (reducedMotion.matches || elapsed < 8 || performance.now() - last.time > 60) return;
  const vx = (first.x - last.x) / elapsed;
  const vy = (first.y - last.y) / elapsed;
  const x = gallery.scrollLeft;
  const y = gallery.scrollTop;
  const start = performance.now();
  const duration = 240;
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    // Integrate velocity falling from release speed to zero.
    const distance = duration * (1 - (1 - t) ** 3) / 3;
    gallery.scrollTo(x + vx * distance, y + vy * distance);
    if (t < 1) glide = requestAnimationFrame(tick);
  }
  glide = requestAnimationFrame(tick);
}

function bounds(print) {
  const x = (276 - print.offsetWidth) / 2;
  const y = (306 - print.offsetHeight) / 2;
  return { x, y, right: board.clientWidth - 276 + x, bottom: board.clientHeight - 306 + y };
}

function place(print, x, y) {
  print.style.left = x + 'px';
  print.style.top = y + 'px';
}

// Freeze the visible position before taking control of a returning print.
function catchPrint(print) {
  const animation = returns.get(print);
  if (!animation) return;
  const [x, y = 0] = getComputedStyle(print).translate.split(' ').map(parseFloat);
  place(print, print.offsetLeft + (x || 0), print.offsetTop + y);
  animation.cancel();
  returns.delete(print);
}

function release() {
  if (!drag) return;
  const { print, nextX, nextY } = drag;
  if (print) {
    print.classList.remove('held');
    if (nextX !== undefined) place(print, nextX, nextY);
    print.style.translate = '';
  }
  drag = null;
}

document.addEventListener('keydown', stopGlide);
gallery.addEventListener('wheel', stopGlide, { passive: true });
reducedMotion.addEventListener('change', () => {
  stopGlide();
  for (const animation of returns.values()) animation.cancel();
  returns.clear();
});

function openPhoto(print) {
  const figure = viewer.querySelector('figure');
  figure.classList.toggle('landscape', print.classList.contains('landscape'));
  figure.classList.toggle('blue-title', print.classList.contains('blue-title'));
  figure.replaceChildren(...Array.from(print.children, child => child.cloneNode(true)));
  viewer.setAttribute('aria-label', figure.querySelector('img').alt);
  viewer.showModal();
}

viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});

document.querySelector('#reset').addEventListener('click', event => {
  stopGlide();
  release();
  lastTap = null;
  topLayer = 0;
  for (const print of board.children) {
    if (!print.style.left && !returns.has(print)) {
      print.style.zIndex = '';
      continue;
    }
    catchPrint(print);
    const left = print.offsetLeft;
    const top = print.offsetTop;
    print.style.left = print.style.top = print.style.zIndex = '';
    if (!event.detail || reducedMotion.matches) continue;
    const x = left - print.offsetLeft;
    const y = top - print.offsetTop;
    if (!x && !y) continue;
    const animation = print.animate([{ translate: x + 'px ' + y + 'px' }, { translate: '0px 0px' }], {
      duration: 260, easing: getComputedStyle(print).getPropertyValue('--ease-out').trim(),
    });
    returns.set(print, animation);
    animation.onfinish = () => {
      if (returns.get(print) === animation) returns.delete(print);
    };
  }
});

gallery.addEventListener('pointerdown', (event) => {
  if (drag || !event.isPrimary || event.button !== 0) return;
  const print = event.target.closest('.print');
  (print || gallery).focus({ preventScroll: true });
  stopGlide();
  if (print) {
    catchPrint(print);
    print.style.zIndex = ++topLayer;
    print.classList.add('held');
  }
  gallery.setPointerCapture(event.pointerId);
  drag = {
    id: event.pointerId, print, x: event.clientX, y: event.clientY,
    left: gallery.scrollLeft, top: gallery.scrollTop,
    limits: print && bounds(print),
    samples: [{ x: event.clientX, y: event.clientY, time: event.timeStamp }],
    printX: print?.offsetLeft, printY: print?.offsetTop,
  };
});

gallery.addEventListener('pointermove', (event) => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 4) return;
  drag.moved = true;
  if (drag.print) {
    const { limits, printX, printY } = drag;
    drag.nextX = Math.max(limits.x, Math.min(limits.right, printX + dx + gallery.scrollLeft - drag.left));
    drag.nextY = Math.max(limits.y, Math.min(limits.bottom, printY + dy + gallery.scrollTop - drag.top));
    drag.print.style.translate = (drag.nextX - printX) + 'px ' + (drag.nextY - printY) + 'px';
  } else {
    drag.samples.push({ x: event.clientX, y: event.clientY, time: event.timeStamp });
    while (drag.samples[0].time < event.timeStamp - 80) drag.samples.shift();
    gallery.scrollTo(drag.left - dx, drag.top - dy);
  }
});

// Recognize a double tap even when pointer capture redirects clicks to the gallery.
gallery.addEventListener('pointerup', event => {
  if (drag?.id !== event.pointerId) return;
  const { print, moved } = drag;
  if (!print && moved) coast(drag);
  release();
  if (!print || moved) {
    lastTap = null;
  } else if (lastTap?.print === print && event.timeStamp - lastTap.time < 450) {
    lastTap = null;
    openPhoto(print);
  } else {
    lastTap = { print, time: event.timeStamp };
  }
});

gallery.addEventListener('lostpointercapture', (event) => {
  if (drag?.id === event.pointerId) release();
});

gallery.addEventListener('keydown', (event) => {
  const print = event.target.closest('.print');
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (print && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    if (!event.repeat) openPhoto(print);
    return;
  }
  const direction = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[event.key];
  if (!direction) return;
  event.preventDefault();
  if (!print) {
    gallery.scrollBy(direction[0] * 266, direction[1] * 306);
    return;
  }
  catchPrint(print);
  const limits = bounds(print);
  const step = 16;
  print.style.zIndex = ++topLayer;
  place(print,
    Math.max(limits.x, Math.min(limits.right, print.offsetLeft + direction[0] * step)),
    Math.max(limits.y, Math.min(limits.bottom, print.offsetTop + direction[1] * step)));
  print.scrollIntoView({ block: 'nearest', inline: 'nearest' });
});
