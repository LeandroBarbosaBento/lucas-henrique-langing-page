/* =========================================================
   LUCAS SANTOS · v2 — "vir à luz"
   JavaScript puro, sem bibliotecas. Um único laço de
   requestAnimationFrame move tudo o que depende de tempo,
   de cursor ou de rolagem.
   ========================================================= */
(() => {
  'use strict';

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let scrollY = window.scrollY;
  let lastScrollY = scrollY;
  let velocity = 0;          // px por quadro, suavizado
  let scrollDirty = true;
  const pointer = { x: vw / 2, y: vh / 2, inside: false };

  /* ---------- Palavras ocultas: o que ainda não tem nome ----------
     Uma página pode trazer as suas em data-words="a,b,c" no #wordsBase:
     elas ocupam as mesmas posições e tamanhos da lista abaixo. */
  const HIDDEN_WORDS = [
    { t: 'inconsciente',  x: 6,  y: 14, s: 1.9 },
    { t: 'desejo',        x: 74, y: 11, s: 1.6 },
    { t: 'sonhos',        x: 14, y: 62, s: 2.3 },
    { t: 'memória',       x: 80, y: 58, s: 1.6 },
    { t: 'silêncio',      x: 4,  y: 40, s: 1.9 },
    { t: 'medo',          x: 88, y: 30, s: 1.5 },
    { t: 'afeto',         x: 60, y: 76, s: 1.9 },
    { t: 'identidade',    x: 30, y: 84, s: 1.5 },
    { t: 'angústia',      x: 66, y: 42, s: 2.0 },
    { t: 'transformação', x: 22, y: 26, s: 1.5 },
    { t: 'escuta',        x: 46, y: 18, s: 2.4 },
    { t: 'repetição',     x: 40, y: 50, s: 1.7 },
    { t: 'trauma',        x: 86, y: 86, s: 1.5 },
    { t: 'infância',      x: 58, y: 28, s: 1.6 },
    { t: 'palavra',       x: 8,  y: 90, s: 2.1 },
  ];

  /* ---------- Utilitário: separa um texto em palavras, preservando <em>, <br> e &nbsp; ---------- */
  function splitWords(el, make) {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/([ \t\n\r]+)/);
          const frag = document.createDocumentFragment();
          parts.forEach(p => {
            if (!p) return;
            if (/^[ \t\n\r]+$/.test(p)) frag.appendChild(document.createTextNode(' '));
            else frag.appendChild(make(p, i++));
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          walk(n);
        }
      });
    };
    walk(el);
    return i;
  }

  /* ---------- Texto que rola nos botões ---------- */
  $$('.roll').forEach(r => {
    const t = r.dataset.text || r.textContent.trim();
    const inner = document.createElement('span');
    inner.className = 'roll-in';
    inner.dataset.text = t;
    inner.textContent = t;
    r.textContent = '';
    r.appendChild(inner);
  });

  /* ---------- Títulos: palavras que sobem de dentro de uma máscara ---------- */
  $$('[data-split]').forEach(el => {
    splitWords(el, (word, i) => {
      const w = document.createElement('span');
      w.className = 'w';
      const wi = document.createElement('span');
      wi.className = 'wi';
      wi.style.setProperty('--i', i);
      wi.textContent = word;
      w.appendChild(wi);
      return w;
    });
  });

  /* ---------- Frases que acendem com a rolagem ---------- */
  const scrubs = $$('[data-scrub]').map(el => {
    const words = [];
    splitWords(el, word => {
      const s = document.createElement('span');
      s.className = 'sw';
      s.textContent = word;
      words.push(s);
      return s;
    });
    return { el, words, echo: $('.echo', el), last: -1 };
  });

  /* ---------- Entradas ao rolar ---------- */
  const revealEls = $$('[data-reveal]');
  revealEls.forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.hasAttribute('data-reveal'));
    el.style.setProperty('--d', (sibs.indexOf(el) * 0.08).toFixed(2) + 's');
  });

  const counters = $$('[data-count]');
  if (!RM) counters.forEach(c => { c.textContent = c.dataset.from; });

  function runCount(el) {
    const from = +el.dataset.from, to = +el.dataset.count, dur = 1800;
    const t0 = performance.now();
    const step = now => {
      const p = clamp((now - t0) / dur, 0, 1);
      el.textContent = Math.round(lerp(from, to, easeOut(p)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const heroTitle = $('.hero-title');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
      $$('[data-count]', e.target).forEach(c => (RM ? null : runCount(c)));
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });
  [...$$('[data-split]'), ...revealEls].forEach(el => { if (el !== heroTitle) io.observe(el); });

  // O título do herói entra quando a abertura (o "olho") termina de abrir;
  // nas páginas de tema não há abertura, então ele entra quase em seguida.
  const HAS_INTRO = !!$('.intro');
  setTimeout(() => heroTitle && heroTitle.classList.add('is-in'), RM ? 0 : (HAS_INTRO ? 1150 : 250));

  /* ---------- Herói: palavras ocultas + lanterna ---------- */
  const hero = $('.hero');
  const wordsBase = $('#wordsBase');
  const wordsLit = $('#wordsLit');
  const rand = (a, b) => a + Math.random() * (b - a);

  if (wordsBase && wordsBase.dataset.words) {
    wordsBase.dataset.words.split(',').map(t => t.trim()).filter(Boolean)
      .forEach((t, i) => { if (HIDDEN_WORDS[i]) HIDDEN_WORDS[i].t = t; });
  }
  const hiddenNodes = HIDDEN_WORDS.map(w => {
    const vars = {
      '--dx': rand(-16, 16).toFixed(1) + 'px',
      '--dy': rand(-12, 12).toFixed(1) + 'px',
      '--rot': rand(-2, 2).toFixed(2) + 'deg',
      '--dur': rand(14, 24).toFixed(1) + 's',
      '--delay': (-rand(0, 24)).toFixed(1) + 's',
    };
    const node = { w, inners: [], cx: 0, cy: 0, px: 0, py: 0 };
    [wordsBase, wordsLit].forEach(layer => {
      const outer = document.createElement('span');
      outer.className = 'hw';
      outer.style.left = w.x + '%';
      outer.style.top = w.y + '%';
      outer.style.fontSize = `calc(${w.s}rem * var(--hws, 1))`;
      Object.entries(vars).forEach(([k, v]) => outer.style.setProperty(k, v));
      const inner = document.createElement('span');
      inner.className = 'hw-in';
      inner.textContent = w.t;
      outer.appendChild(inner);
      layer.appendChild(outer);
      node.inners.push(inner);
      if (!node.outer) node.outer = outer;
    });
    return node;
  });

  const lantern = { x: 0, y: 0, tx: 0, ty: 0, r: 220, touchHold: 0 };
  let heroRect = hero.getBoundingClientRect();
  let heroVisible = true;

  function measureHero() {
    heroRect = hero.getBoundingClientRect();
    hiddenNodes.forEach(n => {
      n.cx = n.outer.offsetLeft + n.outer.offsetWidth / 2;
      n.cy = n.outer.offsetTop + n.outer.offsetHeight / 2;
    });
    lantern.x = lantern.tx = heroRect.width * 0.5;
    lantern.y = lantern.ty = heroRect.height * 0.42;
  }

  // Toque: a luz segue o dedo e, depois de um tempo, volta a vagar sozinha
  hero.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return;
    lantern.touchHold = 2600;
    setLanternFromEvent(e);
  }, { passive: true });
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' && lantern.touchHold > 0) { lantern.touchHold = 2600; setLanternFromEvent(e); }
  }, { passive: true });
  function setLanternFromEvent(e) {
    const r = hero.getBoundingClientRect();
    lantern.tx = e.clientX - r.left;
    lantern.ty = e.clientY - r.top;
  }

  /* ---------- Herói: poeira de luz (canvas) ---------- */
  const canvas = $('#dust');
  const ctx = canvas.getContext('2d');
  let dust = [];
  let dpr = 1;
  function setupDust() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = heroRect.width * dpr;
    canvas.height = heroRect.height * dpr;
    const n = vw < 768 ? 46 : 90;
    dust = Array.from({ length: n }, () => ({
      x: Math.random() * heroRect.width,
      y: Math.random() * heroRect.height,
      r: rand(0.5, 1.9),
      vx: rand(-0.06, 0.06),
      vy: rand(-0.28, -0.05),
      a: rand(0.12, 0.5),
      tw: rand(0, Math.PI * 2),
      warm: Math.random() < 0.45,
    }));
  }
  function drawDust(dt, t) {
    const w = heroRect.width, h = heroRect.height;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const lr = lantern.r * 1.4;
    for (const p of dust) {
      p.x += p.vx * dt * 0.06 + Math.sin(t * 0.0004 + p.tw) * 0.06;
      p.y += p.vy * dt * 0.06;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
      const d = Math.hypot(p.x - lantern.x, p.y - lantern.y);
      const lit = Math.max(0, 1 - d / lr);
      const a = p.a * (0.55 + 0.45 * Math.sin(t * 0.0015 + p.tw)) * (0.35 + lit * 2.4);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (1 + lit * 0.8), 0, Math.PI * 2);
      ctx.fillStyle = p.warm ? `rgba(237,225,174,${Math.min(a, 1)})` : `rgba(253,251,247,${Math.min(a, 0.85)})`;
      ctx.fill();
    }
  }

  function updateHero(dt, t) {
    if (!heroVisible) return;
    const w = heroRect.width, h = heroRect.height;
    if (FINE && pointer.inside && pointer.y < heroRect.bottom) {
      lantern.tx = pointer.x - heroRect.left;
      lantern.ty = pointer.y - heroRect.top;
    } else if (lantern.touchHold > 0) {
      lantern.touchHold -= dt;
    } else if (!RM) {
      // a luz vaga sozinha pelo escuro (toque, ou mouse fora da tela)
      const s = t * 0.001;
      lantern.tx = w * (0.5 + 0.36 * Math.sin(s * 0.23) * Math.cos(s * 0.11));
      lantern.ty = h * (0.42 + 0.26 * Math.sin(s * 0.31 + 1.3));
    }
    const k = RM ? 1 : 1 - Math.pow(0.001, dt / 1000 * 2.2);
    lantern.x = lerp(lantern.x, lantern.tx, k);
    lantern.y = lerp(lantern.y, lantern.ty, k);
    const base = vw < 768 ? 170 : 250;
    lantern.r = base + (RM ? 0 : Math.sin(t * 0.0012) * 14);

    hero.style.setProperty('--lx', lantern.x.toFixed(1) + 'px');
    hero.style.setProperty('--ly', lantern.y.toFixed(1) + 'px');
    hero.style.setProperty('--lr', lantern.r.toFixed(1) + 'px');
    hero.style.setProperty('--ls', (lantern.r * 3.2 / 800).toFixed(3)); // tamanho do brilho, por escala

    if (RM) return;
    // as palavras se afastam da luz, como se evitassem ser ditas
    const R = 190, MAX = 26;
    for (const n of hiddenNodes) {
      const dx = n.cx - lantern.x, dy = n.cy - lantern.y;
      const d = Math.hypot(dx, dy) || 1;
      let tx = 0, ty = 0;
      if (d < R) { const f = 1 - d / R; const push = f * f * MAX; tx = dx / d * push; ty = dy / d * push; }
      n.px = lerp(n.px, tx, 0.08); n.py = lerp(n.py, ty, 0.08);
      const tr = `translate(${n.px.toFixed(1)}px, ${n.py.toFixed(1)}px)`;
      n.inners[0].style.transform = tr;
      n.inners[1].style.transform = tr;
    }
    drawDust(dt, t);
  }

  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe(hero);

  /* ---------- Retrato: vem à luz com a rolagem; o cursor é uma lâmpada ---------- */
  const portrait = $('#portrait');
  const pLight = { x: 55, y: 32, tx: 55, ty: 32, hover: 0, thover: 0 };
  if (FINE && portrait) {
    portrait.addEventListener('pointerenter', () => { pLight.thover = 1; });
    portrait.addEventListener('pointerleave', () => { pLight.thover = 0; pLight.tx = 55; pLight.ty = 32; });
    portrait.addEventListener('pointermove', e => {
      const r = portrait.getBoundingClientRect();
      pLight.tx = (e.clientX - r.left) / r.width * 100;
      pLight.ty = (e.clientY - r.top) / r.height * 100;
    });
  }
  function updatePortrait() {
    if (!portrait) return;
    const r = portrait.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    const p = RM ? 1 : easeInOut(clamp((vh - r.top) / (vh * 0.95), 0, 1));
    pLight.x = lerp(pLight.x, pLight.tx, 0.1);
    pLight.y = lerp(pLight.y, pLight.ty, 0.1);
    pLight.hover = lerp(pLight.hover, pLight.thover, 0.1);
    const radius = RM ? 140 : p * 62 + pLight.hover * 10;
    portrait.style.setProperty('--r', radius.toFixed(2) + '%');
    portrait.style.setProperty('--px', pLight.x.toFixed(2) + '%');
    portrait.style.setProperty('--py', pLight.y.toFixed(2) + '%');
  }

  /* ---------- Frases: cada palavra acende conforme a rolagem ---------- */
  function updateScrubs() {
    for (const s of scrubs) {
      const r = s.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const p = RM ? 1 : clamp((vh * 0.9 - r.top) / (vh * 0.55 + r.height * 0.6), 0, 1);
      const q = Math.round(p * 200);
      if (q === s.last) continue;
      s.last = q;
      const n = s.words.length;
      s.words.forEach((w, i) => {
        const start = (i / n) * 0.75;
        const o = clamp((p - start) / 0.25, 0, 1);
        w.style.setProperty('--o', (0.14 + o * 0.86).toFixed(3));
        if (s.echo && s.echo.contains(w)) s.echo.style.setProperty('--echo', o.toFixed(3));
      });
    }
  }

  /* ---------- O sol nasce no contato ---------- */
  const contact = $('#contato');
  const horizon = $('#horizon');
  function updateSun() {
    const r = horizon.getBoundingClientRect();
    if (r.top > vh + 100) { contact.style.setProperty('--sun', 0); return; }
    let p = clamp((vh - r.top) / (vh * 0.62), 0, 1);
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4) p = 1;
    contact.style.setProperty('--sun', RM ? 1 : easeOut(p).toFixed(3));
  }

  /* ---------- Navegação: relógio da noite, capítulo, tema e esconde ao descer ---------- */
  const nav = $('#nav');
  const clockTime = $('.clock-time');
  const clockChapter = $('.clock-chapter');
  const clockEl = $('.clock');
  const clockShadow = $('.clock-shadow');
  const themeMeta = $('meta[name="theme-color"]');
  const chapters = $$('[data-chapter]');
  let currentChapter = 'Noite';
  let currentTheme = 'dark';

  function updateNav() {
    const max = document.documentElement.scrollHeight - vh;
    const p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
    // 00:00 → 07:00: a página atravessa a noite e termina de manhã
    const mins = Math.round(p * 420);
    const hh = String(Math.floor(mins / 60)).padStart(2, '0');
    const mm = String(mins % 60).padStart(2, '0');
    clockTime.textContent = `${hh}:${mm}`;
    // a lua vai ficando cheia até virar sol
    clockShadow.setAttribute('cx', lerp(9, -14, easeInOut(p)).toFixed(2));
    clockEl.classList.toggle('is-day', p > 0.52);

    const line = vh * 0.1;
    let active = chapters[0];
    for (const c of chapters) { if (c.getBoundingClientRect().top <= line) active = c; }
    const ch = active.dataset.chapter;
    if (ch !== currentChapter) {
      currentChapter = ch;
      clockChapter.textContent = ch;
      clockChapter.classList.remove('swap'); void clockChapter.offsetWidth; clockChapter.classList.add('swap');
    }
    const th = active.dataset.theme || 'dark';
    if (th !== currentTheme) {
      currentTheme = th;
      nav.dataset.theme = th;
      if (themeMeta) themeMeta.setAttribute('content', th === 'dark' ? '#0F1713' : '#FDFBF7');
    }
    nav.classList.toggle('is-scrolled', scrollY > 40);
    if (!document.documentElement.classList.contains('menu-open')) {
      const goingDown = scrollY > lastNavY + 2, goingUp = scrollY < lastNavY - 2;
      if (goingDown && scrollY > vh * 0.6) nav.classList.add('is-hidden');
      else if (goingUp || scrollY < vh * 0.6) nav.classList.remove('is-hidden');
    }
    lastNavY = scrollY;
  }
  let lastNavY = scrollY;

  /* ---------- WhatsApp flutuante ---------- */
  const wa = $('#wa');
  function updateWa() {
    const sunTop = horizon.getBoundingClientRect().top;
    wa.classList.toggle('is-visible', scrollY > vh * 0.85 && sunTop > vh * 0.85);
  }

  /* ---------- Faixas de motivos ---------- */
  const marquees = $$('.marquee').map(m => {
    const track = $('.marquee-track', m);
    const originals = [...track.children];
    const item = { m, track, dir: +m.dataset.dir || -1, speed: +m.dataset.speed || 35, offset: 0, setW: 0, slow: 1, tslow: 1, visible: false };
    if (FINE) {
      m.addEventListener('pointerenter', () => { item.tslow = 0.15; });
      m.addEventListener('pointerleave', () => { item.tslow = 1; });
    }
    item.build = () => {
      track.textContent = '';
      originals.forEach(o => track.appendChild(o));
      if (RM) return;
      let guard = 0;
      while (track.scrollWidth < m.clientWidth * 1.1 && guard++ < 12) {
        originals.forEach(o => { const c = o.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
      }
      const setCount = track.children.length;
      [...track.children].slice(0, setCount).forEach(o => { const c = o.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
      item.setW = track.children[setCount].offsetLeft - track.children[0].offsetLeft;
      item.offset = item.dir > 0 ? item.setW * 0.5 : 0;
    };
    item.build();
    new IntersectionObserver(([e]) => { item.visible = e.isIntersecting; }).observe(m);
    return item;
  });
  function updateMarquees(dt) {
    if (RM) return;
    const boost = Math.min(Math.abs(velocity) * 6, 420);
    for (const q of marquees) {
      if (!q.visible || !q.setW) continue;
      q.slow = lerp(q.slow, q.tslow, 0.06);
      const v = (q.speed + boost) * q.slow * (dt / 1000);
      q.offset += q.dir < 0 ? v : -v;
      const x = ((q.offset % q.setW) + q.setW) % q.setW;
      q.track.style.transform = `translate3d(${(-x).toFixed(2)}px,0,0)`;
    }
  }

  /* ---------- Cards de atendimento: luz que segue o cursor ---------- */
  if (FINE) {
    $$('.mode').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- Botões: preenchimento nasce do ponto de entrada + magnetismo ---------- */
  $$('.btn').forEach(b => {
    b.addEventListener('pointerenter', e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--bx', (e.clientX - r.left) + 'px');
      b.style.setProperty('--by', (e.clientY - r.top) + 'px');
    });
    b.addEventListener('pointerleave', e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--bx', (e.clientX - r.left) + 'px');
      b.style.setProperty('--by', (e.clientY - r.top) + 'px');
    });
  });
  if (FINE && !RM) {
    $$('[data-magnetic]').forEach(el => {
      const strength = parseFloat(el.dataset.magnetic) || 0.35;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.setProperty('--tx', (dx * strength).toFixed(1) + 'px');
        el.style.setProperty('--ty', (dy * strength).toFixed(1) + 'px');
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--tx', '0px');
        el.style.setProperty('--ty', '0px');
      });
    });
  }

  /* ---------- Cursor ---------- */
  const cursor = $('.cursor');
  const cDot = $('.cursor-dot');
  const cRing = $('.cursor-ring');
  const cLabel = $('.cursor-label');
  const ring = { x: vw / 2, y: vh / 2 };
  if (FINE) {
    document.documentElement.classList.add('has-cursor');
    document.addEventListener('pointerover', e => {
      const t = e.target;
      const labelled = t.closest('[data-cursor]');
      const link = t.closest('a, button');
      cursor.classList.toggle('is-hover', !!labelled);
      cursor.classList.toggle('is-link', !labelled && !!link);
      if (labelled) cLabel.textContent = labelled.dataset.cursor;
      const themed = t.closest('[data-theme]');
      cursor.classList.toggle('on-light', !!themed && themed.dataset.theme === 'light' && !document.documentElement.classList.contains('menu-open'));
    });
    document.addEventListener('pointerdown', () => cursor.classList.add('is-down'));
    document.addEventListener('pointerup', () => cursor.classList.remove('is-down'));
    document.documentElement.addEventListener('pointerleave', () => { cursor.classList.add('is-hidden'); pointer.inside = false; });
    document.documentElement.addEventListener('pointerenter', () => { cursor.classList.remove('is-hidden'); pointer.inside = true; });
  }
  window.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.inside = true;
  }, { passive: true });
  function updateCursor() {
    if (!FINE) return;
    ring.x = lerp(ring.x, pointer.x, RM ? 1 : 0.2);
    ring.y = lerp(ring.y, pointer.y, RM ? 1 : 0.2);
    cDot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
    cRing.style.transform = `translate3d(${ring.x.toFixed(1)}px, ${ring.y.toFixed(1)}px, 0)`;
  }

  /* ---------- FAQ ---------- */
  const qas = $$('.qa');
  qas.forEach(qa => {
    const btn = $('.qa-q', qa);
    btn.addEventListener('click', () => {
      const open = !qa.classList.contains('is-open');
      qas.forEach(o => { o.classList.remove('is-open'); $('.qa-q', o).setAttribute('aria-expanded', 'false'); });
      if (open) { qa.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* ---------- Menu ---------- */
  const menu = $('#menu');
  const toggle = $('#menuToggle');
  const toggleText = $('.nav-toggle-text');
  const mainEl = $('main');
  $$('.menu-link').forEach((l, i) => l.style.setProperty('--i', i));
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('menu-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    toggleText.textContent = open ? 'Fechar' : 'Menu';
    toggle.dataset.cursor = open ? 'Fechar' : 'Menu';
    mainEl.inert = open;
    wa.inert = open;
    $$('.nav-logo').forEach(n => (n.inert = open));
    if (open) { nav.classList.remove('is-hidden'); setTimeout(() => $('.menu-link').focus({ preventScroll: true }), 350); }
  }
  setMenu(false);
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('.menu-link').forEach(l => l.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
    // mantém o Tab dentro do menu aberto
    if (e.key === 'Tab' && menu.classList.contains('is-open')) {
      const f = [toggle, ...$$('a', menu)];
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- Voltar à noite ---------- */
  $('#toTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
    $('.nav-logo').focus({ preventScroll: true });
  });

  /* ---------- Medidas e laço principal ---------- */
  function measure() {
    vw = window.innerWidth;
    vh = window.innerHeight;
    measureHero();
    setupDust();
    marquees.forEach(q => q.build());
    scrollDirty = true;
  }
  let resizeT;
  window.addEventListener('resize', () => {
    // no celular a barra do navegador muda a altura ao rolar: só remede se a largura mudou
    if (window.innerWidth === vw && Math.abs(window.innerHeight - vh) < 120) { vh = window.innerHeight; scrollDirty = true; return; }
    clearTimeout(resizeT);
    resizeT = setTimeout(measure, 150);
  });
  window.addEventListener('scroll', () => { scrollDirty = true; }, { passive: true });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(now - last, 50);
    last = now;
    scrollY = window.scrollY;
    const raw = scrollY - lastScrollY;
    lastScrollY = scrollY;
    velocity = lerp(velocity, raw, 0.2);
    if (Math.abs(raw) > 0) heroRect = hero.getBoundingClientRect();

    updateHero(dt, now);
    updateCursor();
    updateMarquees(dt);
    updatePortrait();
    if (scrollDirty) {
      scrollDirty = false;
      updateScrubs();
      updateSun();
      updateNav();
      updateWa();
    }
    requestAnimationFrame(frame);
  }

  const start = () => { measure(); requestAnimationFrame(frame); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else window.addEventListener('load', start);
})();
