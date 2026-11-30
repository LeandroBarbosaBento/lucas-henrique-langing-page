/* ============================================
   LUCAS SANTOS — PSICÓLOGO CLÍNICO | NATAL, RN
   Pure JavaScript — No libraries
   ============================================ */

/* === HIDDEN WORDS DATA === */
const HIDDEN_WORDS = [
  { text: 'inconsciente',  x: '8%',  y: '15%', size: '1.875rem' },
  { text: 'desejo',        x: '75%', y: '10%', size: '1.5rem' },
  { text: 'sonhos',        x: '15%', y: '68%', size: '2.25rem' },
  { text: 'memória',       x: '82%', y: '65%', size: '1.5rem' },
  { text: 'silêncio',      x: '5%',  y: '42%', size: '1.875rem' },
  { text: 'medo',          x: '90%', y: '32%', size: '1.5rem' },
  { text: 'afeto',         x: '62%', y: '80%', size: '1.875rem' },
  { text: 'identidade',    x: '28%', y: '85%', size: '1.5rem' },
  { text: 'angústia',      x: '70%', y: '45%', size: '1.875rem' },
  { text: 'transformação', x: '12%', y: '28%', size: '1.5rem' },
  { text: 'self',          x: '48%', y: '15%', size: '2.25rem' },
  { text: 'escuta',        x: '42%', y: '55%', size: '1.875rem' },
  { text: 'trauma',        x: '35%', y: '50%', size: '1.5rem' },
  { text: 'infância',      x: '65%', y: '22%', size: '1.5rem' },
  { text: 'simbolismo',    x: '22%', y: '92%', size: '1.5rem' },
];

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* === GENERATE HIDDEN WORDS ===
   Each word exists twice (dim base layer + masked reveal layer).
   The outer span drifts via CSS; the inner span is pushed by the cursor.
   Both copies get the same drift values so they stay superimposed. */
const WORD_NODES = (function generateWords() {
  const base = document.getElementById('wordsBase');
  const reveal = document.getElementById('wordsReveal');
  const rand = (min, max) => min + Math.random() * (max - min);
  return HIDDEN_WORDS.map(w => {
    const drift = {
      '--dx': rand(-14, 14).toFixed(1) + 'px',
      '--dy': rand(-12, 12).toFixed(1) + 'px',
      '--rot': rand(-2, 2).toFixed(2) + 'deg',
      '--dur': rand(14, 24).toFixed(1) + 's',
      '--delay': (-rand(0, 24)).toFixed(1) + 's',
    };
    const node = { outer: null, inners: [] };
    [base, reveal].forEach(layer => {
      const outer = document.createElement('span');
      outer.className = 'hidden-word';
      outer.style.left = w.x;
      outer.style.top = w.y;
      outer.style.fontSize = w.size;
      Object.entries(drift).forEach(([k, v]) => outer.style.setProperty(k, v));
      const inner = document.createElement('span');
      inner.className = 'hidden-word-inner';
      inner.textContent = w.text;
      outer.appendChild(inner);
      layer.appendChild(outer);
      if (!node.outer) node.outer = outer;
      node.inners.push(inner);
    });
    return node;
  });
})();

/* === HIDDEN WORDS: SUBTLE PUSH AWAY FROM CURSOR === */
(function wordsNudge() {
  if (REDUCED_MOTION) return;
  const hero = document.querySelector('.hero');
  const RADIUS = 170;   // px of influence around the cursor
  const MAX_PUSH = 22;  // px at the closest point
  let mouse = null;
  let frame = null;

  function update() {
    frame = null;
    WORD_NODES.forEach(({ outer, inners }) => {
      let t = '';
      if (mouse) {
        // Measure the drifting outer span (not the pushed inner) to avoid feedback jitter
        const r = outer.getBoundingClientRect();
        const dx = r.left + r.width / 2 - mouse.x;
        const dy = r.top + r.height / 2 - mouse.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < RADIUS) {
          const f = 1 - d / RADIUS;
          const push = f * f * MAX_PUSH;
          t = `translate(${(dx / d * push).toFixed(1)}px, ${(dy / d * push).toFixed(1)}px) rotate(${(dx / d * f * 4).toFixed(2)}deg)`;
        }
      }
      inners.forEach(i => { i.style.transform = t; });
    });
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }

  hero.addEventListener('mousemove', e => { mouse = { x: e.clientX, y: e.clientY }; schedule(); });
  hero.addEventListener('mouseleave', () => { mouse = null; schedule(); });
})();

/* === MOUSE-FOLLOW LIGHT (HERO) === */
(function mouseLight() {
  const hero = document.querySelector('.hero');
  const revealLayer = document.getElementById('wordsReveal');
  const glow = document.getElementById('mouseGlow');

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) + 'px';
    const y = (e.clientY - rect.top) + 'px';
    const mask = `radial-gradient(circle 280px at ${x} ${y}, black 0%, transparent 75%)`;
    revealLayer.style.webkitMaskImage = mask;
    revealLayer.style.maskImage = mask;
    glow.style.background = `radial-gradient(circle 280px at ${x} ${y}, rgba(212,163,115,0.06) 0%, transparent 70%)`;
  });

  // Back to the hidden default (from CSS) when the cursor leaves the hero
  hero.addEventListener('mouseleave', () => {
    revealLayer.style.webkitMaskImage = '';
    revealLayer.style.maskImage = '';
    glow.style.background = '';
  });
})();

/* === NAVBAR SCROLL BEHAVIOR === */
(function navbarScroll() {
  const navbar = document.getElementById('navbar');
  function update() {
    const y = window.scrollY;
    const vh = window.innerHeight;
    navbar.classList.toggle('visible', y > 60);
    navbar.classList.toggle('scrolled', y > 60);
    navbar.classList.toggle('dark-bg', y < vh * 1.5);
    navbar.classList.toggle('light-bg', y >= vh * 1.5);
  }
  window.addEventListener('scroll', update);
  update();
})();

/* === MOBILE MENU === */
(function mobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');
  const close = document.getElementById('mobileClose');
  toggle.addEventListener('click', () => menu.classList.add('open'));
  close.addEventListener('click', () => menu.classList.remove('open'));
  menu.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('open'));
  });
})();

/* === FAQ ACCORDION === */
(function faqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    // Open first item by default
    if (item.classList.contains('open')) {
      requestAnimationFrame(() => { answer.style.maxHeight = answer.scrollHeight + 'px'; });
    }

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight = '0';
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
})();

/* === SCROLL REVEAL (Intersection Observer) === */
(function scrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -100px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* === FLOATING WHATSAPP BUTTON ===
   Shows after leaving the hero (which has its own CTA) and hides
   while the contact section (with the big WhatsApp button) is on screen. */
(function floatingWhatsApp() {
  const btn = document.getElementById('waFloat');
  const hero = document.querySelector('.hero');
  const contact = document.getElementById('contato');
  if (!btn || !hero || !contact) return;
  let contactInView = false;

  function update() {
    const pastHero = window.scrollY > hero.offsetHeight * 0.6;
    btn.classList.toggle('visible', pastHero && !contactInView);
  }
  new IntersectionObserver(([entry]) => {
    contactInView = entry.isIntersecting;
    update();
  }, { rootMargin: '0px 0px -15% 0px' }).observe(contact);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* === BACK TO TOP === */
(function backToTop() {
  const btn = document.getElementById('backToTop');
  if (btn) {
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
})();
