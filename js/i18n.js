(function () {
  'use strict';

  var STORE_KEY = '0xrin_lang';

  var DICT = {
    en: {
      _title: '0xrin — developer',
      _desc: '0xrin — fullstack developer. Telegram bots, automation, AI/ML, Minecraft dev.',

      'nav.about': 'about',
      'nav.work': 'work',
      'nav.contact': 'contact',
      'nav.cta': '~/reach-me',

      'hero.tag1': 'open for offers',
      'hero.tag2': 'commissioned work',
      'hero.tagline': '<span class="hl">fullstack developer</span>.',
      'hero.viewWork': 'View work',
      'hero.contactBtn': 'Contact',

      'hint.scroll': 'scroll',
      'hint.swipe': 'swipe',

      'about.title': 'about',
      'about.p1': 'I’m <strong>0xrin</strong>. I’ve spent <span class="hl">4 years</span> building web apps, <span class="hl">Telegram bots</span> and <span class="hl">Mini Apps</span>. I also work with databases, write parsers and automation scripts, and make bots, mods and cheats for <span class="hl">Minecraft</span>.',
      'about.p2': 'For my computer vision project, I labelled the images, trained <span class="hl">YOLO</span> and ran the model in real time. I also work with <span class="hl">Linux</span> and handle deployments.',

      'stat.projects': '// projects shipped',
      'stat.years': '// years coding',

      'badge.basics': '(basics)',

      'work.title': 'work',
      'work.sub': 'selected areas I work in',
      'proj.hush.desc': 'Manage Epic friends and send gifts from the Fortnite Item Shop directly in Telegram.',
      'proj.hush.link': 'View project',

      'proj.primary': 'Main project',
      'proj.vision': 'Computer vision',
      'proj.bots': 'Telegram bots',
      'proj.mini-apps': 'Mini apps',
      'proj.automation': 'Automation',
      'proj.ml': 'Machine learning',
      'proj.minecraft': 'Minecraft',
      'proj.soon': 'soon',
      'proj.ai.desc': 'Self-trained YOLO neural network for real-time object detection, wired into an aimbot pipeline. Dataset labeling, training, inference, low-latency — all built from scratch.',
      'proj.bots.desc': 'Shops, broadcasts, payments, admin panels, FSM, inline modes. From simple utils to load-bearing bots with DBs & queues.',
      'proj.miniapps.desc': 'Web apps that live inside Telegram: custom JS frontend, theming, payments, auth. A SPA wired to a Python backend.',
      'proj.automation.desc': 'Data collection, anti-bot bypass, proxy rotation, export to any format. Schedulers, monitors, auto-reports.',
      'proj.ml.desc': 'Dataset prep, training & fine-tuning, deployment to inference. YOLO object detection, classification, custom tasks.',
      'proj.minecraft.desc': 'Bots, mods & cheats for Minecraft on Node.js & Java. From auto-farm bots to client-side mods and custom utilities.',
      'proj.next.desc': 'Your next pet or commercial project lands here. Swap this card in <code>index.html</code> for your own.',

      'contact.title': 'contact',
      'contact.sub': 'open to projects, ideas & collabs',
      'terminal.whoamiOut': '0xrin — fullstack developer · always shipping',
    },

    ru: {
      _title: '0xrin — разработчик',
      _desc: '0xrin — fullstack-разработчик. Телеграм-боты, автоматизация, AI/ML, разработка под Minecraft.',

      'nav.about': 'обо мне',
      'nav.work': 'работы',
      'nav.contact': 'контакты',
      'nav.cta': '~/связаться',

      'hero.tag1': 'открыт к заказам',
      'hero.tag2': 'фриланс',
      'hero.tagline': '<span class="hl">fullstack-разработчик</span>.',
      'hero.viewWork': 'Проекты',
      'hero.contactBtn': 'Контакты',

      'hint.scroll': 'скролл',
      'hint.swipe': 'свайп',

      'about.title': 'обо мне',
      'about.p1': 'Я <strong>0xrin</strong>. Уже <span class="hl">4 года</span> занимаюсь веб-разработкой. Делаю <span class="hl">ботов</span> и <span class="hl">мини-приложения для Telegram</span>, работаю с базами данных, пишу парсеры и скрипты. Для <span class="hl">Minecraft</span> делаю ботов, моды и читы.',
      'about.p2': 'В проекте по компьютерному зрению сам разметил изображения и обучил <span class="hl">YOLO</span> распознавать объекты в реальном времени. Работаю в <span class="hl">Linux</span> и сам разворачиваю свои проекты.',

      'stat.projects': '// проектов задеплоено',
      'stat.years': '// года в кодинге',

      'badge.basics': '(база)',

      'work.title': 'проекты',
      'work.sub': 'области, в которых я работаю',
      'proj.hush.desc': 'Управляй друзьями Epic и отправляй подарки из магазина Fortnite прямо в Telegram.',
      'proj.hush.link': 'Открыть проект',

      'proj.primary': 'Основной проект',
      'proj.vision': 'Компьютерное зрение',
      'proj.bots': 'Telegram-боты',
      'proj.mini-apps': 'Мини-приложения',
      'proj.automation': 'Автоматизация',
      'proj.ml': 'Машинное обучение',
      'proj.minecraft': 'Minecraft',
      'proj.soon': 'скоро',
      'proj.ai.desc': 'Своя YOLO-нейросеть для детекции объектов в реальном времени, встроенная в aimbot-пайплайн. Разметка датасета, обучение, инференс, низкая задержка — всё с нуля.',
      'proj.bots.desc': 'Магазины, рассылки, платежи, админ-панели, FSM, inline-режимы. От простых утилит до нагруженных ботов с большими БД.',
      'proj.miniapps.desc': 'Веб-приложения внутри Telegram: свой JS-фронтенд, темизация, платежи, авторизация и не только.',
      'proj.automation.desc': 'Сбор данных, обход анти-бот систем, ротация прокси, экспорт в любой формат. Планировщики, мониторы, авто-отчёты.',
      'proj.ml.desc': 'Подготовка датасета, обучение и дообучение, деплой в инференс. YOLO-детекция, классификация, кастомные задачи.',
      'proj.minecraft.desc': 'Боты, моды и читы для Minecraft на Node.js и Java. От авто-фарм ботов до клиентских модов и кастомных утилит.',

      'contact.title': 'контакты',
      'contact.sub': 'открыт к проектам, идеям и коллабам',
      'terminal.whoamiOut': '0xrin — fullstack-разработчик · всегда в деле',
    },
  };

  var DYNAMIC = {
    en: {
      typed: ['building bots', 'training YOLO', 'modding Minecraft', 'writing Python'],
      memes: ['git push --force | pray', '0 bugs (that I know of)', 'built at 3am, deployed at 4'],
      noTrackTitle: 'no tracks',
      noTrackArtistEdit: 'edit tracks.json',
      noTrackArtistDrop: 'drop mp3 into /audio',
    },
    ru: {
      typed: ['пишу ботов', 'обучаю YOLO', 'делаю моды', 'пишу на Python'],
      memes: ['0 багов (как я знаю)', 'собрано в 3 ночи, задеплоено в 4'],
      noTrackTitle: 'нет треков',
      noTrackArtistEdit: 'отредактируй tracks.json',
      noTrackArtistDrop: 'положи mp3 в /audio',
    },
  };

  var COMMON = {
    terminalCommands: [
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
    ],
  };

  function detect() {
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved === 'ru' || saved === 'en') return saved;
    } catch (e) {}
    var langs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || 'en'];
    for (var i = 0; i < langs.length; i++) {
      var l = (langs[i] || '').toLowerCase();
      if (l.indexOf('ru') === 0) return 'ru';
      if (l.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }

  var current = detect();
  document.documentElement.lang = current;

  function apply(lang) {
    var d = DICT[lang] || DICT.en;
    document.documentElement.lang = lang;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      var val = (key in d) ? d[key] : DICT.en[key];
      if (val == null) continue;
      if (el.hasAttribute('data-i18n-html')) el.innerHTML = val;
      else el.textContent = val;
    }

    if (d._title) document.title = d._title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc && d._desc) desc.setAttribute('content', d._desc);

    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.textContent = lang === 'ru' ? 'EN' : 'RU';
      btn.setAttribute('aria-label', lang === 'ru' ? 'Switch to English' : 'Переключить на русский');
    }
  }

  function setLang(lang) {
    if (lang !== 'ru' && lang !== 'en') return;
    current = lang;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    apply(lang);
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  window.I18N = {
    get lang() { return current; },
    t: function (key) {
      var d = DICT[current] || DICT.en;
      return (key in d) ? d[key] : (DICT.en[key] != null ? DICT.en[key] : key);
    },
    dyn: function (key) {
      var d = DYNAMIC[current] || DYNAMIC.en;
      return (key in d) ? d[key] : DYNAMIC.en[key];
    },
    common: function (key) { return COMMON[key]; },
    setLang: setLang,
    toggle: function () { setLang(current === 'ru' ? 'en' : 'ru'); },
  };

  function init() {
    apply(current);
    var btn = document.getElementById('langToggle');
    if (btn) btn.addEventListener('click', function () { window.I18N.toggle(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
