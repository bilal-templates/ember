/* ==========================================================================
   Ember — Cinematic Restaurant Template
   Main script. You normally do not need to edit this file:
   change js/config.js instead.

   1. Theme & fonts
   2. Content rendering
   3. Animations (GSAP + ScrollTrigger + Lenis)
   4. Spark particles
   ========================================================================== */
(function () {
  'use strict';

  var C = window.SITE_CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  var isMobile = matchMedia('(max-width:760px)').matches;
  var reducedMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var root = document.documentElement;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* 1. Theme & fonts ------------------------------------------------------- */
  var THEMES = {
    ember:  { bg: '#0a0706', text: '#f3e9dc', muted: '#a8998a', accent: '#ff5a1f', accent2: '#ffb35c', line: '#b87333' },
    olive:  { bg: '#0b0d08', text: '#eef0e2', muted: '#9da38c', accent: '#9bb54a', accent2: '#d9c77a', line: '#7d8a4c' },
    ocean:  { bg: '#060a0e', text: '#e7eef3', muted: '#8ea0ad', accent: '#2f9fd8', accent2: '#9fd6f0', line: '#4f7f9a' },
    coffee: { bg: '#0d0907', text: '#f1e6da', muted: '#a6968a', accent: '#c98b4f', accent2: '#e9c08f', line: '#8a6244' },
    wine:   { bg: '#0c0608', text: '#f3e6e8', muted: '#a8939a', accent: '#b8324a', accent2: '#e8a3a8', line: '#8c4a57' }
  };
  var theme = typeof C.theme === 'string' ? (THEMES[C.theme] || THEMES.ember) : Object.assign({}, THEMES.ember, C.theme);
  var cssVar = { bg: '--bg', text: '--text', muted: '--muted', accent: '--accent', accent2: '--accent-2', line: '--line' };
  Object.keys(cssVar).forEach(function (k) { root.style.setProperty(cssVar[k], theme[k]); });
  document.querySelector('meta[name=theme-color]').content = theme.bg;

  var fonts = C.fonts || {};
  var headingFont = fonts.heading || 'Cormorant Garamond', bodyFont = fonts.body || 'Inter';
  var fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(headingFont) + ':ital,wght@0,500;0,600;1,500&family=' + encodeURIComponent(bodyFont) + ':wght@400;500;600&display=swap';
  document.head.appendChild(fontLink);
  root.style.setProperty('--font-heading', '"' + headingFont + '", Georgia, serif');
  root.style.setProperty('--font-body', '"' + bodyFont + '", system-ui, sans-serif');

  var fx = C.effects || {};
  if (fx.grain === false) document.querySelector('.grain').remove();

  /* 2. Content rendering --------------------------------------------------- */
  function videoSrc(v) { return typeof v === 'string' ? v : (isMobile && v.mobile ? v.mobile : v.desktop); }
  function mediaHTML(m, eager) {
    if (m.video) {
      return '<video class="media" data-video=\'' + JSON.stringify(m.video) + '\' muted loop playsinline ' +
        (eager ? 'autoplay preload="auto"' : 'preload="none"') + ' poster="' + (m.image || '') + '"></video>';
    }
    return '<img class="media" src="' + m.image + '" alt="' + (m.alt || '') + '"' + (eager ? '' : ' loading="lazy"') + '>';
  }
  function html(id, value) { $(id).innerHTML = value || ''; }
  function text(id, value) { $(id).textContent = value || ''; }
  function pad(n) { return String(n).padStart(2, '0'); }

  var brand = C.brand;
  $('logo').innerHTML = brand.logo ? '<img src="' + brand.logo + '" alt="' + brand.plainName + '">' : brand.name;
  html('nav', (C.nav || []).map(function (l) { return '<a href="' + l.target + '">' + l.label + '</a>'; }).join(''));
  text('loader-text', C.loadingText);
  text('progress-name', brand.plainName);

  // Hero
  var hero = C.hero;
  $('hero-media').outerHTML = mediaHTML(hero, true);
  html('hero-eyebrow', hero.eyebrow);
  html('hero-title', hero.title || brand.name);
  html('hero-subtitle', hero.subtitle);
  html('hero-quote', hero.quote);
  text('scroll-hint', hero.scrollHint);

  // Scenes
  var scenes = C.scenes || [];
  $('scenes').innerHTML = scenes.map(function (s, i) {
    var num = pad(i + 1);
    var side = s.side ? '<div class="scene__side scene__side--left">' + (s.side[0] || '') + '</div><div class="scene__side scene__side--right">' + (s.side[1] || '') + '</div>' : '';
    return '<section class="scene" data-num="' + num + '" data-name="' + s.label + '"><div class="scene__sticky">' +
      '<div class="scene__frame" style="background-image:url(\'' + s.image + '\')">' + mediaHTML(s) + '</div>' +
      '<div class="scene__shade"></div>' + side +
      '<div class="scene__caption"><div class="scene__num">' + num + ' — ' + s.label.toUpperCase() + '</div>' +
      '<h2 class="scene__title">' + s.title + '</h2><p class="scene__text">' + (s.text || '') + '</p>' +
      (s.price ? '<span class="scene__price">' + s.price + '</span>' : '') + '</div>' +
      '<div class="scene__fade"></div></div></section>';
  }).join('');
  text('progress-total', pad(scenes.length));

  // Menu
  var menu = C.menu;
  text('menu-kicker', menu.kicker); html('menu-title', menu.title); text('menu-intro', menu.intro); text('menu-note', menu.note);
  var tabs = $('menu-tabs'), list = $('menu-list'), visual = $('menu-visual');
  var currency = C.currency == null ? '$' : C.currency, currencyAfter = !!C.currencyAfter;
  var price = function (p) { return !p ? '' : currencyAfter ? p + ' ' + currency : currency + p; };
  Array.from(new Set(menu.categories.map(function (c) { return c.image; }))).forEach(function (src) {
    var im = new Image(); im.src = src; im.alt = ''; im.dataset.src = src; im.loading = 'lazy'; visual.prepend(im);
  });
  function showCategory(n, first) {
    var cat = menu.categories[n];
    Array.from(tabs.children).forEach(function (b, i) { b.classList.toggle('is-active', i === n); b.setAttribute('aria-selected', i === n); });
    visual.querySelectorAll('img').forEach(function (im) { im.classList.toggle('is-active', im.dataset.src === cat.image); });
    text('menu-caption', cat.name);
    list.innerHTML = cat.items.map(function (it) {
      return '<div class="menu-item"><div class="menu-item__name">' + it[0] + (it[3] ? '<span class="menu-item__badge">' + it[3] + '</span>' : '') +
        '<span class="menu-item__desc">' + (it[1] || '') + '</span></div><div class="menu-item__dots"></div><div class="menu-item__price">' + price(it[2]) + '</div></div>';
    }).join('');
    if (!first && window.gsap) gsap.from(list.children, { opacity: 0, y: 18, duration: .5, stagger: .04, ease: 'power2.out' });
  }
  menu.categories.forEach(function (c, i) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = c.name;
    b.addEventListener('click', function () { showCategory(i); }); tabs.appendChild(b);
  });
  showCategory(0, true);

  // Gallery strip
  if (C.gallery === false) $('strip').remove();
  else {
    var pics = C.gallery && C.gallery.length ? C.gallery : scenes.map(function (s) { return s.image; });
    $('strip-track').innerHTML = pics.concat(pics).map(function (src) { return '<img src="' + src + '" alt="" loading="lazy">'; }).join('');
  }

  // About / stats
  var about = C.about;
  if (!about) $('about').remove();
  else {
    text('about-kicker', about.kicker); html('about-title', about.title); text('about-intro', about.intro);
    $('stats').innerHTML = (about.stats || []).map(function (s) { return '<div class="reveal"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('');
  }

  // Reservation
  var R = C.reservation;
  if (R.background) $('reservation-media').outerHTML = mediaHTML(R.background); else $('reservation-media').remove();
  text('reservation-kicker', R.kicker); html('reservation-title', R.title); text('reservation-intro', R.intro);
  text('reservation-btn-text', R.buttonText);
  var ICONS = {
    whatsapp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.5-4-.1-.2-1.1-1.4-1.1-2.7 0-1.3.7-1.9.9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.3Z"/></svg>',
    message: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.6L3 21l1.5-5.2A8.5 8.5 0 1 1 21 12Z"/></svg>',
    phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    calendar: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
  };
  $('reservation-icon').innerHTML = ICONS[R.icon] || '';
  var btn = $('reservation-btn'), wa = (R.whatsapp || '').replace(/\D/g, '');
  if (wa) btn.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(R.whatsappMessage || '');
  else if (R.buttonLink) btn.href = R.buttonLink;
  else {
    btn.removeAttribute('target'); btn.href = '#reservation';
    btn.addEventListener('click', function (e) { e.preventDefault(); if (R.demoAlert) alert(R.demoAlert); });
  }
  $('info').innerHTML = (R.details || []).map(function (d) { return '<div><b>' + d[0] + '</b>' + d[1] + '</div>'; }).join('');
  if (R.mapEmbed) $('map').outerHTML = '<iframe class="map reveal" src="' + R.mapEmbed + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map"></iframe>';
  html('footer-left', (C.footer || [])[0]); html('footer-right', (C.footer || [])[1]);

  /* 3. Animations ---------------------------------------------------------- */
  var hideLoader = function () { $('loader').classList.add('is-done'); };

  // If the CDN libraries fail to load, show everything without animation.
  if (!window.gsap || !window.ScrollTrigger || !window.Lenis) {
    hideLoader();
    document.querySelectorAll('.reveal, .scene__caption').forEach(function (e) { e.style.opacity = 1; e.style.transform = 'none'; });
    document.querySelectorAll('video[data-video]').forEach(function (v) { v.src = videoSrc(JSON.parse(v.dataset.video)); v.play().catch(function () {}); });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  var lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);
  window.lenis = lenis;

  // Media loading: first video right away, others shortly before they appear.
  var heroMedia = document.querySelector('.hero .media');
  if (heroMedia.tagName === 'VIDEO') {
    heroMedia.src = videoSrc(JSON.parse(heroMedia.dataset.video));
    heroMedia.addEventListener('canplay', function () { setTimeout(hideLoader, 400); }, { once: true });
  } else if (heroMedia.complete) setTimeout(hideLoader, 500);
  else heroMedia.addEventListener('load', function () { setTimeout(hideLoader, 400); }, { once: true });
  setTimeout(hideLoader, 3500);

  document.querySelectorAll('video[data-video]').forEach(function (v) {
    if (v === heroMedia) return;
    var sec = v.closest('section');
    ScrollTrigger.create({ trigger: sec, start: 'top bottom+=120%', once: true, onEnter: function () { v.src = videoSrc(JSON.parse(v.dataset.video)); v.load(); } });
    ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: function (e) { if (e.isActive) v.play().catch(function () {}); else v.pause(); } });
  });

  // Hero: zoom into the image, then show the quote.
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 1 } })
    .to('.hero .media', { scale: 2.4, ease: 'power1.in' }, 0)
    .to('.hero__content', { opacity: 0, scale: 1.12, filter: 'blur(10px)', ease: 'power1.in', duration: .35 }, 0)
    .to('.scroll-hint', { opacity: 0, duration: .1 }, 0)
    .to('.hero__quote', { opacity: 1, duration: .2 }, .4)
    .to('.hero__quote', { opacity: 0, filter: 'blur(8px)', duration: .2 }, .8)
    .to('.hero__vignette', { background: 'radial-gradient(ellipse at 50% 60%, ' + theme.bg + '99 0%, ' + theme.bg + ' 60%)', duration: .3 }, .7);

  // Scenes: the framed picture grows to full screen, then the caption appears.
  var setProgress = function (num, name) { text('progress-current', num); text('progress-name', name); };
  var sceneEls = Array.from(document.querySelectorAll('.scene'));
  sceneEls.forEach(function (s, i) {
    var frame = s.querySelector('.scene__frame'), media = frame.querySelector('.media'), cap = s.querySelector('.scene__caption'), sides = s.querySelectorAll('.scene__side');
    var tl = gsap.timeline({ scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: 1 } });
    tl.from(frame, { opacity: 0, y: 60, scale: .92, duration: .12 }, 0);
    if (sides.length) tl.from(sides, { opacity: 0, y: 20, stagger: .05, duration: .1 }, .04).to(sides, { opacity: 0, duration: .08 }, .24);
    tl.to(frame, { width: '100vw', height: '100vh', borderRadius: 0, ease: 'power2.inOut', duration: .38 }, .2)
      .to(media, { scale: 1, ease: 'power2.inOut', duration: .38 }, .2)
      .to(s.querySelector('.scene__shade'), { opacity: 1, duration: .15 }, .45)
      .fromTo(cap, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .15 }, .5)
      .to(media, { scale: 1.12, duration: .35, ease: 'none' }, .6);
    if (i < sceneEls.length - 1) tl.to(s.querySelector('.scene__fade'), { opacity: 1, duration: .07 }, .95);
    else tl.to(cap, { opacity: 0, y: -30, duration: .07 }, .95);
    ScrollTrigger.create({ trigger: s, start: function () { return 'top+=' + (s.offsetHeight - innerHeight) * .35 + ' top'; }, end: 'bottom top', toggleClass: { targets: frame, className: 'is-full' } });
    ScrollTrigger.create({ trigger: s, start: 'top center', end: 'bottom center', onToggle: function (e) { if (e.isActive) setProgress(s.dataset.num, s.dataset.name); } });
  });

  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (self) { gsap.set('.progress__fill', { scaleX: self.progress }); } });
  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom center', onToggle: function (e) { if (e.isActive) setProgress('00', brand.plainName); } });
  ScrollTrigger.create({ trigger: '#menu', start: 'top 80%', onEnter: function () { gsap.to('.progress', { opacity: 0 }); }, onLeaveBack: function () { gsap.to('.progress', { opacity: 1 }); } });

  gsap.utils.toArray('.reveal').forEach(function (el) {
    gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  // Smooth scrolling for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (a.id === 'reservation-btn') return;
      e.preventDefault(); lenis.scrollTo(a.getAttribute('href'), { duration: 2.2 });
    });
  });

  /* 4. Spark particles ----------------------------------------------------- */
  var canvas = $('sparks');
  if (fx.sparks === false || reducedMotion) { canvas.remove(); return; }
  var ctx = canvas.getContext('2d');
  var hex = theme.accent.replace('#', ''), rgb = [0, 2, 4].map(function (i) { return parseInt(hex.slice(i, i + 2), 16); });
  var W, H, speed = 0;
  function resize() { W = canvas.width = innerWidth * devicePixelRatio; H = canvas.height = innerHeight * devicePixelRatio; }
  resize(); addEventListener('resize', resize);
  function spark(initial) {
    return { x: Math.random() * W, y: initial ? Math.random() * H : H + 20, r: (Math.random() * 1.8 + .6) * devicePixelRatio,
      vy: (Math.random() * .9 + .35) * devicePixelRatio, vx: (Math.random() - .5) * .4, phase: Math.random() * 6.28, life: Math.random() * .5 + .5 };
  }
  var sparks = Array.from({ length: isMobile ? 28 : 60 }, function () { return spark(true); });
  lenis.on('scroll', function (e) { speed = Math.min(Math.abs(e.velocity) * .08, 6); });
  (function draw() {
    ctx.clearRect(0, 0, W, H); ctx.shadowColor = theme.accent; ctx.shadowBlur = 12;
    sparks.forEach(function (k, i) {
      k.phase += .03; k.y -= k.vy * (1 + speed); k.x += k.vx + Math.sin(k.phase) * .4;
      var a = Math.max(0, Math.min(1, k.y / H)) * k.life, lift = (i % 5) * 12;
      ctx.beginPath(); ctx.arc(k.x, k.y, k.r, 0, 6.28);
      ctx.fillStyle = 'rgba(' + Math.min(255, rgb[0] + lift) + ',' + Math.min(255, rgb[1] + lift) + ',' + Math.min(255, rgb[2] + lift) + ',' + a + ')';
      ctx.fill(); if (k.y < -10) sparks[i] = spark(false);
    });
    speed *= .94; requestAnimationFrame(draw);
  })();
})();
