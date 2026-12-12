const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width: 680px)');
const grid = document.getElementById('projects');
const slots = [...grid.children];
const prev = document.querySelector('.deck-prev');
const next = document.querySelector('.deck-next');
const counter = document.querySelector('.deck-count');
const track = document.querySelector('.deck-track');
track.style.setProperty('--step', 100 / slots.length + '%');

function labelControls() {
  const ru = document.documentElement.lang === 'ru';
  prev.setAttribute('aria-label', ru ? 'Предыдущий проект' : 'Previous project');
  next.setAttribute('aria-label', ru ? 'Следующий проект' : 'Next project');
}
labelControls();
window.addEventListener('langchange', labelControls);

let index = 0;
let stride = 0;
function syncDeck() {
  if (!compact.matches || !stride) return;
  const position = Math.max(0, Math.min(slots.length - 1, grid.scrollLeft / stride));
  index = Math.round(position);
  prev.disabled = index === 0;
  next.disabled = index === slots.length - 1;
  const label = String(index + 1).padStart(2, '0') + ' / ' + String(slots.length).padStart(2, '0');
  if (counter.value !== label) counter.value = label;
  track.style.setProperty('--offset', position * 100 + '%');
  slots.forEach((slot, i) => {
    const distance = Math.max(-1, Math.min(1, i - position));
    slot.style.setProperty('--turn', -distance * 12 + 'deg');
    slot.style.setProperty('--size', 1 - .06 * Math.abs(distance));
    slot.style.setProperty('--alpha', 1 - .35 * Math.abs(distance));
  });
}
function goTo(i, animate = true) {
  if (!compact.matches) return;
  grid.scrollTo({ left: Math.max(0, Math.min(slots.length - 1, i)) * stride,
    behavior: animate && !reduced.matches ? 'smooth' : 'instant' });
}
function measure() {
  stride = slots[1].offsetLeft - slots[0].offsetLeft;
  goTo(index, false);
  syncDeck();
}
new ResizeObserver(measure).observe(grid);
grid.addEventListener('scroll', syncDeck, { passive: true });
prev.addEventListener('click', () => goTo(index - 1));
next.addEventListener('click', () => goTo(index + 1));
grid.addEventListener('keydown', e => {
  if (!compact.matches || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  const target = slots[index + (e.key === 'ArrowRight' ? 1 : -1)];
  if (target) target.querySelector('a').focus({ preventScroll: true });
});
grid.addEventListener('focusin', e => {
  if (e.target.matches(':focus-visible')) goTo(slots.indexOf(e.target.closest('.card-slot')));
});

for (const slot of document.querySelectorAll('.card-slot')) {
  const surface = slot.firstElementChild;
  const yaw = surface.classList.contains('project-featured') ? 1.5 : 4.5;
  let x = 0, y = 0, lift = 0, tx = 0, ty = 0, active = false;
  let frame = 0, last = 0;
  function tick(now) {
    const blend = 1 - Math.exp(-Math.max(0, Math.min(now - last, 50)) / (active ? 66 : 95));
    last = now;
    x += (tx - x) * blend;
    y += (ty - y) * blend;
    lift += (Number(active) - lift) * blend;
    const settled = Math.max(Math.abs(x - tx), Math.abs(y - ty), Math.abs(Number(active) - lift)) < .002;
    surface.style.transform = settled && !active ? '' :
      `translateY(${-5 * lift}px) rotateX(${-4 * y}deg) rotateY(${yaw * x}deg)`;
    frame = settled ? 0 : requestAnimationFrame(tick);
  }
  function start() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function reset() {
    if (!active && !frame) return;
    active = false;
    tx = ty = 0;
    slot.classList.remove('tracking');
    if (compact.matches || reduced.matches) {
      cancelAnimationFrame(frame);
      frame = x = y = lift = 0;
      surface.style.transform = '';
    } else start();
  }
  slot.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || compact.matches || reduced.matches) return;
    const rect = slot.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tx = Math.max(-1, Math.min(1, 2 * px - 1));
    ty = Math.max(-1, Math.min(1, 2 * py - 1));
    surface.style.setProperty('--mx', px * 100 + '%');
    surface.style.setProperty('--my', py * 100 + '%');
    active = true;
    slot.classList.add('tracking');
    start();
  });
  slot.addEventListener('pointerleave', reset);
  slot.addEventListener('pointercancel', reset);
  window.addEventListener('blur', reset);
  compact.addEventListener('change', reset);
  reduced.addEventListener('change', reset);
}
