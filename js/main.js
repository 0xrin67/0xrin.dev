

(function () {
  var THEMES = {
    violet:  { neon: '#b388ff', bright: '#d4b3ff', dim: '#7c4dff', magenta: '#e879f9', rgb: '179, 136, 255' },
    slate:   { neon: '#aab8d4', bright: '#cdd7ea', dim: '#7f8db0', magenta: '#c4b8da', rgb: '170, 184, 212' },
    cyan:    { neon: '#6fd3e6', bright: '#a8e9f3', dim: '#3aacc4', magenta: '#7fb8e0', rgb: '111, 211, 230' },
    emerald: { neon: '#4dd39e', bright: '#86e8c2', dim: '#2aa87a', magenta: '#4fc7c0', rgb: '77, 211, 158' },
    amber:   { neon: '#e8b366', bright: '#f3d199', dim: '#c98f3d', magenta: '#e89a6b', rgb: '232, 179, 102' },
  };
  function applyTheme(name) {
    var t = THEMES[name] || THEMES.violet;
    var s = document.documentElement.style;
    s.setProperty('--neon', t.neon);
    s.setProperty('--neon-bright', t.bright);
    s.setProperty('--neon-dim', t.dim);
    s.setProperty('--accent-rgb', t.rgb);
    s.setProperty('--magenta', t.magenta);
    s.setProperty('--neon-glow', 'rgba(' + t.rgb + ', 0.46)');
    s.setProperty('--border', 'rgba(' + t.rgb + ', 0.2)');
    s.setProperty('--border-strong', 'rgba(' + t.rgb + ', 0.4)');
    window.__accentRGB = t.rgb;
    window.__accentHex = t.neon;
  }
  var current = 'violet';
  try { current = localStorage.getItem('0xrin_theme') || 'violet'; } catch (e) {}
  if (!THEMES[current]) current = 'violet';
  applyTheme(current);
  function wireDots() {
    var dots = document.querySelectorAll('.theme-dot');
    dots.forEach(function (dot) {
      if (dot.dataset.theme === current) dot.classList.add('active');
      dot.addEventListener('click', function () {
        current = dot.dataset.theme;
        applyTheme(current);
        try { localStorage.setItem('0xrin_theme', current); } catch (e) {}
        dots.forEach(function (d) { d.classList.toggle('active', d === dot); });
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireDots);
  else wireDots();
})();


(function () {
  'use strict';


  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const navbar = document.getElementById('navbar');
  const progress = document.getElementById('scrollProgress');

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 30);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (h > 0 ? Math.max(0, Math.min(1, y / h)) : 0) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  function closeMenu() {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
      closeMenu();
    }
  });

  const reveals = document.querySelectorAll('.reveal');
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (target.classList.contains('card-slot') && isIntersecting) io.unobserve(target);
        const below = !isIntersecting && boundingClientRect.top >= window.innerHeight;
        target.classList.toggle('pending', below);
        target.classList.toggle('entering', isIntersecting);
      }
    });
    reveals.forEach(el => io.observe(el));
  }

  try {
    const typedEl = document.getElementById('typed');
    let phrases = (window.I18N && window.I18N.dyn('typed')) || [
      'building bots',
      'training AI',
      'shipping code',
      'mining minecraft',
      'breaking limits',
    ];

    if (typedEl) {
      if (prefersReduced) {
        typedEl.textContent = phrases[0];
        window.addEventListener('langchange', () => {
          typedEl.textContent = window.I18N.dyn('typed')[0];
        });
      } else {
        let pi = 0, ci = 0, deleting = false;

        function tick() {
          if (pi >= phrases.length) pi = 0;
          const word = phrases[pi];
          if (!deleting) {

            typedEl.textContent = word.slice(0, ci + 1);
            ci++;
            if (ci === word.length) {

              deleting = true;
              setTimeout(tick, 1800);
              return;
            }
            setTimeout(tick, 90 + Math.random() * 60);
          } else {

            typedEl.textContent = word.slice(0, ci - 1);
            ci--;
            if (ci === 0) {

              deleting = false;
              pi = (pi + 1) % phrases.length;
              setTimeout(tick, 400);
              return;
            }
            setTimeout(tick, 45);
          }
        }

        window.addEventListener('langchange', function () {
          phrases = (window.I18N && window.I18N.dyn('typed')) || phrases;
          pi = pi % phrases.length;
          ci = 0;
          deleting = false;
        });

        setTimeout(tick, 600);
      }
    } else {
      console.warn('[0xrin] #typed element not found');
    }
  } catch (err) {
    console.error('[0xrin] typewriter error:', err);
  }

  const counters = document.querySelectorAll('.stat-num');
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    if (prefersReduced) { el.textContent = target + suffix; return; }
    const dur = 1400;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    const cObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(c => cObs.observe(c));
  } else {
    counters.forEach(animateCounter);
  }

  const termTypeEl = document.getElementById('termType');
  const termCommands = (window.I18N && window.I18N.common('terminalCommands')) || [
    'git push origin main',
    'npm run dev',
    'node bot.js',
    'python main.py',
    'python train.py --epochs 100',
    'python -m http.server',
    'docker compose up -d',
    'cargo run --release',
    'neofetch',
    'ssh 0xrin@0xrin.dev',
    'echo "available · dm me"',
  ];

  function runTermTyper() {
    if (!termTypeEl) return;
    if (prefersReduced) { termTypeEl.textContent = '_'; return; }

    let pi = 0, ci = 0, deleting = false;

    function tick() {
      const word = termCommands[pi];
      if (!deleting) {
        termTypeEl.textContent = word.slice(0, ci + 1);
        ci++;
        if (ci === word.length) {
          deleting = true;
          setTimeout(tick, 2000);
          return;
        }
        setTimeout(tick, 70 + Math.random() * 50);
      } else {
        termTypeEl.textContent = word.slice(0, ci - 1);
        ci--;
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % termCommands.length;
          setTimeout(tick, 400);
          return;
        }
        setTimeout(tick, 35);
      }
    }
    tick();
  }

  const contactSection = document.getElementById('contact');
  if (contactSection && 'IntersectionObserver' in window) {
    const tObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { runTermTyper(); tObs.disconnect(); }
      });
    }, { threshold: 0.3 });
    tObs.observe(contactSection);
  } else {
    runTermTyper();
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const footerMemeEl = document.getElementById('footerMeme');
  if (footerMemeEl) {
    const pickMeme = function () {
      const memes = (window.I18N && window.I18N.dyn('memes')) || [
        'git push --force | pray',
        '0 bugs (that I know of)',
        'built at 3am, deployed at 4',
      ];
      footerMemeEl.textContent = memes[Math.floor(Math.random() * memes.length)];
    };
    pickMeme();
    window.addEventListener('langchange', pickMeme);
  }
})();


(function () {
  const fab = document.getElementById('playerFab');
  const player = document.getElementById('player');
  if (!fab || !player) return;
  fab.addEventListener('click', () => {
    const shown = player.classList.toggle('show-mobile');
    fab.classList.toggle('active', shown);
    fab.setAttribute('aria-expanded', String(shown));
    fab.setAttribute('aria-label', shown ? 'Hide music player' : 'Show music player');
  });
})();
