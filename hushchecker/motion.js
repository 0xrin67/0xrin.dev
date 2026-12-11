(() => {
  const menu = document.querySelector('.menu');
  const bar = menu.closest('.bar');
  const expanded = () => menu.getAttribute('aria-expanded') === 'true';
  const toggle = open => menu.setAttribute('aria-expanded', String(open));
  menu.hidden = false;
  menu.addEventListener('click', () => toggle(!expanded()));
  const dismiss = event => {
    if (!bar.contains(event.target) || (event.type === 'click' && event.target.closest('a'))) toggle(false);
  };
  document.addEventListener('click', dismiss);
  document.addEventListener('focusin', dismiss);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && expanded()) {
      toggle(false);
      menu.focus();
    }
  });

  const hero = document.querySelector('.hero');
  if (!hero) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  if (motion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }, i) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        if (motion.matches) target.animate(
          [{ opacity: 0, translate: '0 20px' }, { opacity: 1, translate: '0 0' }],
          { duration: 550, delay: 65 * i, easing: 'cubic-bezier(.2,.75,.18,1)', fill: 'backwards' }
        );
      });
    });
    document.querySelectorAll('.overview-card, .faq details').forEach(card => observer.observe(card));
  }
})();
