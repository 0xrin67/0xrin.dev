(() => {
  const field = document.getElementById('snowfield');
  const control = document.getElementById('snowToggle');
  if (!field || !control) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const key = '0xrin_snow';
  let preference = null;
  try { preference = localStorage.getItem(key); } catch { /* Optional preference storage. */ }

  function update() {
    const enabled = preference === null ? !reducedMotion.matches : preference === 'on';
    control.setAttribute('aria-pressed', String(enabled));
    field.hidden = !enabled;
    if (!enabled || field.childElementCount) return;

    const count = window.matchMedia('(max-width: 680px)').matches ? 32 : 66;
    const flakes = document.createDocumentFragment();
    for (let index = 0; index < count; index += 1) {
      const flake = document.createElement('i');
      flake.style.setProperty('--x', Math.random() * 100 + '%');
      flake.style.setProperty('--size', 1.5 + Math.random() * 4 + 'px');
      flake.style.setProperty('--duration', 7 + Math.random() * 13 + 's');
      flake.style.setProperty('--delay', -Math.random() * 20 + 's');
      flake.style.setProperty('--opacity', .25 + Math.random() * .52);
      flake.style.setProperty('--drift', -45 + Math.random() * 90 + 'px');
      flakes.append(flake);
    }
    field.append(flakes);
  }

  control.hidden = false;
  control.addEventListener('click', () => {
    preference = control.getAttribute('aria-pressed') === 'true' ? 'off' : 'on';
    try { localStorage.setItem(key, preference); } catch { /* Keep the current setting. */ }
    update();
  });
  reducedMotion.addEventListener('change', update);
  update();
})();
