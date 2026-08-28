/* ============================================================
   Anatomia della M4 — logica di pagina
   Tutto lo scroll passa da ScrollTrigger; le scene con perno
   usano position:sticky in CSS e una timeline in scrub.
   ============================================================ */
(function () {
  'use strict';

  gsap.registerPlugin(ScrollTrigger);

  var REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- dati della scena ---------------- */

  /* la "camera" arretra mentre l'auto si apre */
  var S = 0.66;

  /* posizione di partenza di ogni componente nel montaggio del hero */
  var INTRO = {
    chassis:    { x: 0,    y: 46,   r: 0,   s: 0.98 },
    engine:     { x: -50,  y: -80,  r: -4,  s: 0.90 },
    interior:   { x: 10,   y: 70,   r: 0,   s: 0.90 },
    glass:      { x: 0,    y: -110, r: 0,   s: 0.94 },
    quarter:    { x: 190,  y: 54,   r: 5,   s: 0.96 },
    roof:       { x: 24,   y: -150, r: 5,   s: 0.96 },
    door:       { x: -66,  y: 130,  r: -6,  s: 0.96 },
    fender:     { x: -180, y: 34,   r: -5,  s: 0.96 },
    hood:       { x: -34,  y: -132, r: -9,  s: 0.96 },
    trunk:      { x: 146,  y: -120, r: 9,   s: 0.96 },
    'bumper-f': { x: -265, y: -14,  r: -7,  s: 0.94 },
    'bumper-r': { x: 262,  y: 22,   r: 7,   s: 0.94 },
    grille:     { x: -320, y: 34,   r: -6,  s: 0.90 },
    lights:     { x: -220, y: -78,  r: -4,  s: 0.90 },
    mirror:     { x: -100, y: -96,  r: -14, s: 0.90 },
    'wheel-f':  { x: -110, y: 168,  r: -40, s: 0.86 },
    'wheel-r':  { x: 118,  y: 176,  r: 40,  s: 0.86 },
    'brake-f':  { x: -46,  y: 126,  r: 0,   s: 0.86 },
    'brake-r':  { x: 52,   y: 132,  r: 0,   s: 0.86 }
  };

  /* centro di ogni componente nel sistema di coordinate dell'SVG (1200 x 460) */
  var CENTER = {
    chassis: [600, 250], engine: [318, 268], interior: [634, 262], glass: [660, 146],
    quarter: [930, 262], roof: [712, 119], door: [618, 266], fender: [330, 268],
    hood: [300, 194], trunk: [1005, 188], 'bumper-f': [146, 280], 'bumper-r': [1028, 312],
    grille: [112, 274], lights: [168, 220], mirror: [462, 164],
    'wheel-f': [276, 329], 'wheel-r': [872, 329], 'brake-f': [276, 329], 'brake-r': [872, 329]
  };

  /* vettore di esplosione di ogni componente */
  var EXPLODE = {
    chassis: { x: 0, y: 0, r: 0 },
    roof: { x: 22, y: -152, r: 4 },
    glass: { x: 6, y: -104, r: 2 },
    hood: { x: -62, y: -140, r: -8 },
    trunk: { x: 152, y: -128, r: 9 },
    lights: { x: -252, y: -86, r: -4 },
    'bumper-f': { x: -302, y: -14, r: -6 },
    grille: { x: -370, y: 30, r: -4 },
    'bumper-r': { x: 252, y: 34, r: 6 },
    fender: { x: -188, y: 88, r: -5 },
    door: { x: -26, y: 152, r: -2 },
    quarter: { x: 204, y: 98, r: 5 },
    mirror: { x: -132, y: -114, r: -16 },
    'wheel-f': { x: -130, y: 152, r: -50 },
    'wheel-r': { x: 144, y: 160, r: 50 },
    'brake-f': { x: -56, y: 106, r: 0 },
    'brake-r': { x: 64, y: 114, r: 0 },
    engine: { x: -80, y: -54, r: -2 },
    interior: { x: 38, y: 80, r: 1 }
  };

  var LABELS = [
    { part: 'roof',      n: '01', t: 'Tetto in CFRP',       d: 'Fibra di carbonio a vista: baricentro più basso.',     side: 'up' },
    { part: 'engine',    n: '02', t: 'S58 · 3.0 biturbo',   d: 'Sei cilindri in linea, 510 CV a 6.250 giri.',          side: 'down' },
    { part: 'hood',      n: '03', t: 'Cofano alleggerito',  d: 'Alluminio, nervature di irrigidimento.',               side: 'down' },
    { part: 'door',      n: '04', t: 'Porta senza cornice', d: 'Cristalli discendenti, niente montante.',              side: 'down' },
    { part: 'brake-f',   n: '05', t: 'M Compound',          d: 'Pinze fisse a sei pistoncini, dischi forati.',         side: 'left' },
    { part: 'wheel-r',   n: '06', t: '20" posteriori',      d: 'Pneumatici 285/30 su cerchi forgiati.',                side: 'down' },
    { part: 'interior',  n: '07', t: 'Sedili M Carbon',     d: 'Guscio in carbonio: 9,6 kg risparmiati.',              side: 'right' },
    { part: 'bumper-r',  n: '08', t: 'Diffusore e scarichi', d: 'Quattro terminali, valvole a controllo elettronico.', side: 'down' }
  ];

  var PAINTS = [
    { name: 'Alpinweiß',            code: '300', hex: '#eef0f3' },
    { name: 'São Paulo Yellow',     code: 'C4A', hex: '#e0be1c' },
    { name: 'Isle of Man Green',    code: 'C4E', hex: '#26402f' },
    { name: 'Toronto Red',          code: 'A96', hex: '#9d1421' },
    { name: 'Frozen Portimao Blue', code: 'P7T', hex: '#39678f' },
    { name: 'Saphirschwarz',        code: '475', hex: '#191c21' },
    { name: 'Brooklyn Grey',        code: 'C55', hex: '#565d65' }
  ];

  /* ---------------- utilità ---------------- */

  function part(scope, name) { return scope.querySelector('[data-part="' + name + '"]'); }

  /* spezza il testo in parole e caratteri, per animarli singolarmente */
  function splitChars(el) {
    var words = el.textContent.split(' ');
    var chars = [];
    el.textContent = '';
    words.forEach(function (w, i) {
      var ws = document.createElement('span');
      ws.className = 'w';
      w.split('').forEach(function (c) {
        var cs = document.createElement('span');
        cs.className = 'ch';
        cs.textContent = c;
        ws.appendChild(cs);
        chars.push(cs);
      });
      el.appendChild(ws);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return chars;
  }

  function splitWords(el) {
    var words = el.textContent.split(' ');
    var out = [];
    el.textContent = '';
    words.forEach(function (w, i) {
      var ws = document.createElement('span');
      ws.className = 'w';
      ws.textContent = w;
      el.appendChild(ws);
      out.push(ws);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return out;
  }

  function fmt(v, dec) {
    return v.toLocaleString('it-IT', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  /* ---------------- navigazione ---------------- */

  var nav = $('#nav');
  function onScroll() { nav.classList.toggle('is-solid', window.scrollY > window.innerHeight * 0.6); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  $$('[data-go]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var id = a.getAttribute('data-go');
      var t = id === 'top' ? 0 : $('#' + id).offsetTop;
      window.scrollTo({ top: t, behavior: REDUCE ? 'auto' : 'smooth' });
    });
  });

  /* ---------------- hero: l'auto si monta in volo ---------------- */

  var heroCar = $('#heroCar');
  var heroSvg = $('.car-svg', heroCar);

  $$('[data-split]').forEach(function (el) {
    var chars = splitChars(el);
    if (REDUCE) return;
    gsap.from(chars, {
      yPercent: 110, rotateX: -70, opacity: 0,
      duration: 1.1, ease: 'expo.out', stagger: 0.038,
      scrollTrigger: { trigger: el, start: 'top 92%', once: true }
    });
  });

  $$('[data-blur]').forEach(function (el) {
    if (REDUCE) return;
    var words = splitWords(el);
    gsap.from(words, {
      y: 14, opacity: 0, filter: 'blur(6px)',
      duration: 0.7, ease: 'power3.out', stagger: 0.026,
      scrollTrigger: { trigger: el, start: 'top 92%', once: true }
    });
  });

  if (REDUCE) {
    gsap.set(heroCar, { opacity: 1 });
  } else {
    var heroTl = gsap.timeline({ delay: 0.15 });
    heroTl.set(heroCar, { opacity: 1 });
    Object.keys(INTRO).forEach(function (name, i) {
      var el = part(heroSvg, name);
      if (!el) return;
      var o = INTRO[name];
      heroTl.from(el, {
        x: o.x, y: o.y, rotate: o.r, scale: o.s, opacity: 0,
        duration: 1.5, ease: 'expo.out'
      }, i * 0.045);
    });
    heroTl.from($$('.spin', heroSvg), { rotate: -260, duration: 1.9, ease: 'expo.out' }, 0.15);

    gsap.to(heroCar, {
      yPercent: 16, scale: 1.06, opacity: 0.25, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
    });
    gsap.to('.hero-copy', {
      yPercent: -28, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: '60% top', scrub: 0.6 }
    });
  }

  /* ---------------- banda: velocità legata allo scroll ---------------- */

  (function marquee() {
    var rows = $$('.marquee-row');
    var vel = 0, lastY = window.scrollY;

    rows.forEach(function (row) {
      var unit = row.firstElementChild;
      while (row.scrollWidth < window.innerWidth * 2.2) {
        row.appendChild(unit.cloneNode(true));
      }
      row._unit = unit.offsetWidth;
      row._x = 0;
    });

    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      vel = y - lastY;
      lastY = y;
    }, { passive: true });

    if (REDUCE) return;
    gsap.ticker.add(function () {
      vel *= 0.92;
      var speed = 0.55 + Math.min(Math.abs(vel) * 0.11, 7);
      rows.forEach(function (row) {
        var dir = +row.dataset.dir;
        var w = row._unit;
        row._x -= speed * dir;
        row._x = ((row._x % w) + w) % w - w;
        row.style.transform = 'translateX(' + row._x + 'px)';
      });
    });
  })();

  /* ---------------- manifesto ---------------- */

  $$('[data-reveal]').forEach(function (el) {
    var words = splitWords(el);
    if (REDUCE) { gsap.set(words, { opacity: 1 }); return; }
    gsap.to(words, {
      opacity: 1, ease: 'none', stagger: 0.05,
      scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 62%', scrub: 0.5 }
    });
  });

  /* ---------------- 01 · scomposizione ---------------- */

  (function explode() {
    var stage = $('#explodeStage');
    var svg = $('.car-svg', stage);
    var root = $('.car-root', svg);
    var box = $('#explodeLabels');
    var counter = $('#partCount');

    /* le etichette seguono il pezzo nella sua posizione finale */
    LABELS.forEach(function (l) {
      var c = CENTER[l.part], e = EXPLODE[l.part];
      var x = 600 + (c[0] + e.x - 600) * S;
      var y = 230 + (c[1] + e.y - 230) * S;
      var el = document.createElement('div');
      el.className = 'label';
      el.setAttribute('data-side', l.side);
      el.style.left = (x / 1200 * 100) + '%';
      el.style.top = (y / 460 * 100) + '%';
      el.innerHTML = '<i></i><div><b>' + l.n + '</b><strong>' + l.t + '</strong><em>' + l.d + '</em></div>';
      box.appendChild(el);
    });

    var labels = $$('.label', box);

    if (REDUCE) {
      gsap.set(root, { scale: S });
      Object.keys(EXPLODE).forEach(function (n) {
        var el = part(svg, n);
        if (el) gsap.set(el, EXPLODE[n]);
      });
      gsap.set(labels, { opacity: 1 });
      counter.textContent = '19';
      return;
    }

    var tl = gsap.timeline({
      scrollTrigger: { trigger: '#esploso', start: 'top top', end: 'bottom bottom', scrub: 0.9 }
    });

    tl.to(root, { scale: S, ease: 'power1.inOut', duration: 1 }, 0);
    Object.keys(EXPLODE).forEach(function (n, i) {
      var el = part(svg, n);
      if (!el) return;
      var o = EXPLODE[n];
      tl.to(el, { x: o.x, y: o.y, rotate: o.r, ease: 'power2.inOut', duration: 1 }, i * 0.028);
    });
    tl.to($$('.spin', svg), { rotate: 180, ease: 'none', duration: 1.2 }, 0);
    tl.fromTo(labels,
      { opacity: 0, y: 14, filter: 'blur(6px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', stagger: 0.07, duration: 0.4, ease: 'power2.out' },
      0.75);

    var n = { v: 0 };
    gsap.to(n, {
      v: 19, ease: 'none', snap: { v: 1 },
      onUpdate: function () { counter.textContent = Math.round(n.v); },
      scrollTrigger: { trigger: '#esploso', start: 'top top', end: 'bottom bottom', scrub: 0.9 }
    });
  })();

  /* ---------------- 02 · apertura ---------------- */

  (function doors() {
    var stage = $('#doorsStage');
    var svg = $('.car-svg', stage);
    var root = $('.car-root', svg);
    var phases = $$('.phase', $('#phases'));
    var spins = $$('.spin', svg);

    var hood = part(svg, 'hood'), door = part(svg, 'door'), trunk = part(svg, 'trunk');
    var mirror = part(svg, 'mirror'), fender = part(svg, 'fender');
    var quarter = part(svg, 'quarter'), engine = part(svg, 'engine'), interior = part(svg, 'interior');

    /* i perni sono quelli veri: cofano sul parabrezza, baule sul lunotto,
       porta sul montante anteriore */
    hood.style.transformOrigin = '100% 100%';
    trunk.style.transformOrigin = '0% 100%';
    door.style.transformOrigin = '0% 50%';
    mirror.style.transformOrigin = '-8% 50%';
    root.style.transformOrigin = '50% 50%';

    var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
    var seg = function (p, a, b) { return clamp((p - a) / (b - a)); };
    var ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

    function render(p) {
      var h = ease(seg(p, 0.02, 0.30));
      var d = ease(seg(p, 0.30, 0.58));
      var t = ease(seg(p, 0.58, 0.82));

      hood.style.transform  = 'rotate(' + (30 * h) + 'deg)';
      trunk.style.transform = 'rotate(' + (-25 * t) + 'deg)';
      door.style.transform  = 'perspective(1100px) rotateY(' + (-60 * d) + 'deg)';
      mirror.style.transform = door.style.transform;

      /* i pannelli si smaterializzano per mostrare cosa coprono */
      fender.style.opacity = String(1 - 0.86 * h);
      engine.style.opacity = String(0.25 + 0.75 * h);
      quarter.style.opacity = String(1 - 0.4 * t);
      interior.style.opacity = String(0.3 + 0.7 * d);

      root.style.transform = 'scale(' + (1 - 0.06 * p) + ') translateX(' + (-3 * p) + '%)';
      spins.forEach(function (s) { s.style.transform = 'rotate(' + (-42 * p) + 'deg)'; });

      var idx = p < 0.30 ? 0 : p < 0.58 ? 1 : 2;
      phases.forEach(function (el, i) { el.classList.toggle('is-on', i === idx); });
    }

    if (REDUCE) { render(0.9); return; }

    ScrollTrigger.create({
      trigger: '#apertura', start: 'top top', end: 'bottom bottom', scrub: 0.8,
      onUpdate: function (self) { render(self.progress); }
    });
    render(0);
  })();

  /* ---------------- 03 · il volto ---------------- */

  (function face() {
    var host = $('#faceCar');
    var svg = $('svg', host);
    var slats = $$('.cf-slats path', svg);
    var beam = $('.cf-beam', svg);

    if (REDUCE) {
      host.classList.add('is-lit');
      beam.style.opacity = '1';
      return;
    }

    gsap.set(slats, { transformOrigin: '50% 50%', scaleY: 0, opacity: 0 });

    ScrollTrigger.create({
      trigger: '#volto', start: 'top 65%', once: true,
      onEnter: function () {
        gsap.to(slats, { scaleY: 1, opacity: 1, duration: 0.7, stagger: 0.035, ease: 'expo.out' });
        gsap.to(beam, { opacity: 1, duration: 0.5, delay: 0.45, ease: 'power2.out' });
        host.classList.add('is-lit');
      }
    });

    gsap.fromTo(svg, { rotateX: 9, scale: 0.94 }, {
      rotateX: 0, scale: 1, ease: 'none',
      scrollTrigger: { trigger: '#volto', start: 'top bottom', end: 'center center', scrub: 0.8 }
    });

    /* parallasse col puntatore */
    var section = $('#volto');
    section.addEventListener('mousemove', function (e) {
      var r = section.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - 0.5;
      var dy = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(svg, { rotateY: dx * 13, rotateX: -dy * 9, duration: 0.8, ease: 'power2.out', overwrite: 'auto' });
    });
    section.addEventListener('mouseleave', function () {
      gsap.to(svg, { rotateY: 0, rotateX: 0, duration: 1, ease: 'power2.out' });
    });
  })();

  /* ---------------- testo che si decifra ---------------- */

  var GLYPHS = 'ABCDEFGHILMNOPQRSTUVZ0123456789/\\';
  $$('[data-scramble]').forEach(function (el) {
    var text = el.textContent;
    if (REDUCE) return;
    ScrollTrigger.create({
      trigger: el, start: 'top 88%', once: true,
      onEnter: function () {
        var i = 0;
        var id = setInterval(function () {
          i += 1;
          var done = Math.floor(i / 2);
          if (done >= text.length) { el.textContent = text; clearInterval(id); return; }
          var rest = text.slice(done).split('').map(function (c) {
            return c === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }).join('');
          el.innerHTML = text.slice(0, done) + '<span class="scramble">' + rest + '</span>';
        }, 34);
      }
    });
  });

  /* ---------------- 04 · contatori ---------------- */

  $$('[data-count]').forEach(function (el) {
    var to = parseFloat(el.dataset.count);
    var dec = parseInt(el.dataset.dec || '0', 10);
    if (REDUCE) { el.textContent = fmt(to, dec); return; }
    var o = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 88%', once: true,
      onEnter: function () {
        gsap.to(o, {
          v: to, duration: 1.9, ease: 'power2.out',
          onUpdate: function () { el.textContent = fmt(o.v, dec); }
        });
      }
    });
  });

  /* ---------------- 05 · livrea ---------------- */

  (function colors() {
    var box = $('#swatches');
    var section = $('#colori');
    var nameEl = $('#paintName'), codeEl = $('#paintCode');

    PAINTS.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sw magnet';
      b.style.setProperty('--sw', p.hex);
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.setAttribute('aria-label', p.name);
      b.innerHTML = '<i></i><span>' + p.name + '</span>';
      b.addEventListener('click', function () {
        section.style.setProperty('--paint', p.hex);
        nameEl.textContent = p.name;
        codeEl.textContent = 'Codice ' + p.code + ' · ' + p.hex.toUpperCase();
        $$('.sw', box).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        if (!REDUCE) gsap.fromTo(nameEl, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
      });
      box.appendChild(b);
    });
  })();

  /* ---------------- micro-interazioni ---------------- */

  $$('.spot').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  if (!REDUCE) {
    document.addEventListener('mousemove', function (e) {
      $$('.magnet').forEach(function (el) {
        var r = el.getBoundingClientRect();
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var dx = e.clientX - cx, dy = e.clientY - cy;
        var dist = Math.hypot(dx, dy);
        var range = 92;
        if (dist < range) {
          var k = (1 - dist / range) * 0.26;
          el.style.transform = 'translate(' + dx * k + 'px,' + dy * k + 'px)';
        } else if (el.style.transform) {
          el.style.transform = '';
        }
      });
    }, { passive: true });
  }

  /* ---------------- superfici disegnate ---------------- */

  function fitCanvas(cv) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = cv.getBoundingClientRect();
    cv.width = Math.max(1, Math.round(r.width * dpr));
    cv.height = Math.max(1, Math.round(r.height * dpr));
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: r.width, h: r.height };
  }

  /* pulviscolo del hero */
  (function dust() {
    var cv = $('.hero-dust');
    if (!cv || REDUCE) return;
    var COLORS = ['#1e6bd6', '#e2192e', '#8ea3c4', '#ffffff'];
    var bits = [], view;

    function build() {
      view = fitCanvas(cv);
      bits = [];
      var n = Math.round(Math.min(140, view.w / 11));
      for (var i = 0; i < n; i++) {
        bits.push({
          x: Math.random() * view.w, y: Math.random() * view.h,
          r: Math.random() * 1.7 + 0.4,
          vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16,
          a: Math.random() * 0.5 + 0.12,
          c: COLORS[Math.floor(Math.random() * COLORS.length)]
        });
      }
    }
    build();
    window.addEventListener('resize', build);

    gsap.ticker.add(function () {
      var ctx = view.ctx;
      ctx.clearRect(0, 0, view.w, view.h);
      for (var i = 0; i < bits.length; i++) {
        var b = bits[i];
        b.x += b.vx; b.y += b.vy;
        if (b.x < 0) b.x = view.w; if (b.x > view.w) b.x = 0;
        if (b.y < 0) b.y = view.h; if (b.y > view.h) b.y = 0;
        ctx.globalAlpha = b.a;
        ctx.fillStyle = b.c;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    });
  })();

  /* griglia di punti reattiva della telemetria */
  (function dotGrid() {
    var cv = $('.dots');
    if (!cv || REDUCE) return;
    var GAP = 30, view, pts = [], mx = -9999, my = -9999;

    function build() {
      view = fitCanvas(cv);
      pts = [];
      for (var y = GAP / 2; y < view.h; y += GAP) {
        for (var x = GAP / 2; x < view.w; x += GAP) pts.push({ x: x, y: y });
      }
      draw();
    }

    function draw() {
      var ctx = view.ctx;
      ctx.clearRect(0, 0, view.w, view.h);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        var d = Math.hypot(p.x - mx, p.y - my);
        var k = Math.max(0, 1 - d / 140);
        ctx.fillStyle = k > 0.02
          ? 'rgba(226,25,46,' + (0.12 + k * 0.75) + ')'
          : 'rgba(126,140,164,0.26)';
        var r = 1 + k * 1.7;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, 6.2832);
        ctx.fill();
      }
    }

    build();
    window.addEventListener('resize', build);
    $('#telemetria').addEventListener('mousemove', function (e) {
      var r = cv.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
      draw();
    });
    $('#telemetria').addEventListener('mouseleave', function () { mx = my = -9999; draw(); });
  })();

  /* scintilla al clic */
  (function spark() {
    var cv = $('#spark');
    if (!cv || REDUCE) return;
    var view = fitCanvas(cv);
    var live = [];
    window.addEventListener('resize', function () { view = fitCanvas(cv); });

    document.addEventListener('click', function (e) {
      for (var i = 0; i < 9; i++) live.push({ x: e.clientX, y: e.clientY, a: (i / 9) * 6.2832, t: performance.now() });
    });

    gsap.ticker.add(function () {
      var ctx = view.ctx;
      ctx.clearRect(0, 0, view.w, view.h);
      if (!live.length) return;
      var now = performance.now();
      live = live.filter(function (s) { return now - s.t < 430; });
      ctx.strokeStyle = '#e2192e';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      for (var i = 0; i < live.length; i++) {
        var s = live[i];
        var p = (now - s.t) / 430;
        var e2 = 1 - Math.pow(1 - p, 3);
        var d0 = 19 * e2, len = 9 * (1 - p);
        ctx.globalAlpha = 1 - p;
        ctx.beginPath();
        ctx.moveTo(s.x + Math.cos(s.a) * d0, s.y + Math.sin(s.a) * d0);
        ctx.lineTo(s.x + Math.cos(s.a) * (d0 + len), s.y + Math.sin(s.a) * (d0 + len));
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    });
  })();

  /* le misure cambiano quando arrivano i font */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
