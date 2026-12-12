(() => {
  const field = document.getElementById('snowfield');
  const control = document.getElementById('snowToggle');
  if (!field || !control) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const key = '0xrin_snow';
  let preference = null;
  try { preference = localStorage.getItem(key); } catch { /* Optional preference storage. */ }

  const compact = matchMedia('(max-width: 680px)');
  function update() {
    const enabled = preference === null ? !reducedMotion.matches : preference === 'on';
    control.setAttribute('aria-pressed', String(enabled));
    field.hidden = !enabled;
    const count = compact.matches ? 76 : 168;
    if (!enabled || field.childElementCount === count) return;

    const flakes = document.createDocumentFragment();
    for (let index = 0; index < count; index += 1) {
      const flake = document.createElement('i');
      const depth = Math.random() ** 2;
      const crystal = index % 14 === 0;
      const size = crystal ? 8 + Math.random() * 6 : 1.4 + depth * 4;
      const duration = 21 - depth * 13 + Math.random() * 4;
      if (crystal) flake.className = 'crystal';
      else if (depth > .65) flake.className = 'near';
      flake.style.setProperty('--x', (index + Math.random()) / count * 100 + '%');
      flake.style.setProperty('--size', size + 'px');
      flake.style.setProperty('--duration', duration + 's');
      flake.style.setProperty('--delay', -Math.random() * duration + 's');
      flake.style.setProperty('--opacity', crystal ? .52 : .28 + depth * .49);
      flake.style.setProperty('--drift', (Math.random() - .5) * 112 + 'px');
      flakes.append(flake);
    }
    field.replaceChildren(flakes);
  }

  control.hidden = false;
  control.addEventListener('click', () => {
    preference = control.getAttribute('aria-pressed') === 'true' ? 'off' : 'on';
    try { localStorage.setItem(key, preference); } catch { /* Keep the current setting. */ }
    update();
  });
  compact.addEventListener('change', update);
  reducedMotion.addEventListener('change', update);
  update();
})();
