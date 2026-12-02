/* ══════════════════════════════════════════════════
   ZEN | Outtamane Dental Clinic — script.js
   Navbar · Scroll Reveal · Ticker · WhatsApp
   Premium Background: Canvas Particles + Orbs + Motifs
══════════════════════════════════════════════════ */

/* ─── PAGE LOADER — never gets stuck ─── */
(function() {
  function hideLoader() {
    var loader = document.getElementById('pageLoader');
    if (loader) loader.classList.add('hide');
  }
  var maxTimer = setTimeout(hideLoader, 2200);
  window.addEventListener('load', function() {
    clearTimeout(maxTimer);
    setTimeout(hideLoader, 400);
  });
})();

document.addEventListener('DOMContentLoaded', () => {

  /* ─── 1. NAVBAR ─── */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('nav-menu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  hamburger?.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
      const spans = hamburger?.querySelectorAll('span');
      if (spans) {
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      }
    });
  });

  /* ─── 2. SCROLL REVEAL ─── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.10 });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    .forEach(el => revealObserver.observe(el));

  /* ─── 3. TICKER ─── */
  const services = [
    'Emergency Dental Care', 'General Dentistry', 'Teeth Cleaning & Whitening', 'Root Canal Treatment', 'Laser Dentistry',
    'Dental Implants', 'Braces & Aligners', 'Smile Makeover & Cosmetic Dentistry',
    'Pediatric Dentistry', 'Tooth Extraction', 'Crowns & Bridges',
  ];
  const track = document.getElementById('ticker');
  if (track) {
    const starSVG = `<svg class="ticker-icon" viewBox="0 0 24 24"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>`;
    track.innerHTML = [...services, ...services].map(s =>
      `<span class="ticker-item">${starSVG}${s}<span class="ticker-dot"></span></span>`
    ).join('');
  }

  /* ─── 4. SERVICES CAROUSEL ─── */
  (function initServiceCarousel() {
    const track    = document.getElementById('svcTrack');
    const viewport = document.getElementById('svcViewport');
    const prevBtn  = document.getElementById('svcPrev');
    const nextBtn  = document.getElementById('svcNext');
    const dotsWrap = document.getElementById('svcDots');
    if (!track || !viewport) return;

    const cards      = Array.from(track.children);
    const totalCards = cards.length;
    let currentIndex = 0;
    let autoTimer    = null;

    function visibleCount() {
      const vw = window.innerWidth;
      if (vw <= 480)  return 1;
      if (vw <= 768)  return 2;
      if (vw <= 1100) return 3;
      return 4;
    }

    function maxIndex() { return Math.max(0, totalCards - visibleCount()); }

    function buildDots() {
      dotsWrap.innerHTML = '';
      const count = maxIndex() + 1;
      for (let i = 0; i < count; i++) {
        const d = document.createElement('button');
        d.className = 'svc-dot' + (i === 0 ? ' active' : '');
        d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        d.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(d);
      }
    }

    function updateDots() {
      Array.from(dotsWrap.children).forEach((d, i) =>
        d.classList.toggle('active', i === currentIndex));
    }

    function goTo(index) {
      currentIndex = Math.max(0, Math.min(index, maxIndex()));
      const gap  = 14;
      const cardW = cards[0] ? cards[0].offsetWidth : 0;
      track.style.transform = `translateX(-${currentIndex * (cardW + gap)}px)`;
      updateDots();
      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex >= maxIndex();
    }

    function next() { goTo(currentIndex < maxIndex() ? currentIndex + 1 : 0); }
    function prev() { goTo(currentIndex > 0 ? currentIndex - 1 : maxIndex()); }

    function startAuto() { stopAuto(); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; autoTimer = setInterval(next, 4000); }
    function stopAuto()  { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } }

    viewport.addEventListener('mouseenter', stopAuto);
    viewport.addEventListener('mouseleave', startAuto);

    let touchStartX = 0;
    viewport.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; stopAuto(); }, { passive: true });
    viewport.addEventListener('touchend',   e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) dx < 0 ? next() : prev();
      startAuto();
    }, { passive: true });

    if (prevBtn) prevBtn.addEventListener('click', () => { stopAuto(); prev(); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); next(); startAuto(); });

    window.addEventListener('resize', () => {
      buildDots();
      goTo(Math.min(currentIndex, maxIndex()));
    }, { passive: true });

    buildDots();
    goTo(0);
    startAuto();
  })();

  /* ─── 5. GALLERY FILTERS + LIGHTBOX ─── */
  initGalleryAndLightbox();


  /* ─── REVIEWS (edit this list: paste real Google reviews here) ───
     Single source of truth: feeds the Reviews section AND the hero review card. */
  // { name, stars (1-5), text, treatment, date }  — add as many as you like
  const REVIEWS = [
    { name: "Priya R.",  stars: 5, text: "The team at ZEN | Outtamane Dental Clinic is amazing! I felt so comfortable and my treatment was completely pain-free. My smile has never looked better!", treatment: "Dental Implants", date: "April 2024" },
    { name: "Arun K.",   stars: 5, text: "I underwent a root canal treatment here and the experience was far better than I expected. Highly professional and caring staff throughout.", treatment: "Root Canal", date: "March 2024" },
    { name: "Sneha M.",  stars: 5, text: "I chose ZEN | Outtamane for smile designing and whitening. The results are incredible! I get compliments on my smile everywhere I go now.", treatment: "Smile Design", date: "May 2024" },
    { name: "Vikram S.", stars: 5, text: "Very clean and modern clinic with advanced technology. The doctors explained everything so well. I highly recommend ZEN | Outtamane Dental Clinic!", treatment: "General Checkup", date: "June 2024" }
  ];

  (function () {
    const REVIEW_URL = "https://www.google.com/maps/place/ZEN+%7C+Outtamane's+Dental+Clinic/@11.927363,79.8252689,17z/data=!4m8!3m7!1s0x3a5361814903b4f1:0x1dc5c26de396c3c8!8m2!3d11.927363!4d79.8252689!9m1!1b1!16s%2Fg%2F11fr3l_n4c?entry=ttu";
    const grid = document.getElementById('tGrid'), dots = document.getElementById('tDots');
    if (!grid || !dots) return;
    const star = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>';
    const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const perPage = () => window.innerWidth <= 640 ? 1 : window.innerWidth <= 1024 ? 2 : 4;
    let page = 0;
    function render() {
      const n = perPage(), pages = Math.ceil(REVIEWS.length / n);
      page = Math.min(page, pages - 1);
      grid.innerHTML = REVIEWS.slice(page * n, page * n + n).map(r => `
        <a class="t-card" href="${REVIEW_URL}" target="_blank" rel="noopener noreferrer" aria-label="Read reviews of ZEN | Outtamane's Dental Clinic on Google (opens in a new tab)">
          <div class="t-quote-deco">"</div>
          <div class="t-author"><div class="t-avatar-fb">${esc(r.name[0])}</div>
            <div><div class="t-name">${esc(r.name)}</div><div class="stars">${star.repeat(r.stars)}</div></div></div>
          <p class="t-text">${esc(r.text)}</p>
          <div class="t-tag"><div><div class="t-tag-label">Treatment: <strong>${esc(r.treatment)}</strong></div><div class="t-tag-date">${esc(r.date)}</div></div></div>
          <span class="t-source">See it on Google <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></span>
        </a>`).join('');
      dots.innerHTML = pages > 1 ? Array.from({length: pages}, (_, i) =>
        `<button class="dot${i === page ? ' active' : ''}" data-p="${i}" aria-label="Reviews page ${i + 1}"></button>`).join('') : '';
      dots.querySelectorAll('.dot').forEach(d => d.addEventListener('click', () => { page = +d.dataset.p; render(); }));
    }
    render();
    let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(render, 150); });
    let hold = false; const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    ['pointerenter', 'focusin'].forEach(ev => grid.addEventListener(ev, () => { hold = true; }));
    ['pointerleave', 'focusout'].forEach(ev => grid.addEventListener(ev, () => { hold = false; }));
    setInterval(() => { if (hold || rm || document.hidden) return; const pages = Math.ceil(REVIEWS.length / perPage()); if (pages > 1) { page = (page + 1) % pages; render(); } }, 7000);
  })();

  /* ─── HERO: rotating headline, pause rules, highlight count-up ─── */
  (function initHero() {
    const hero = document.getElementById('home');
    if (!hero) return;
    const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* Headline rotator: fade + slight vertical slide. Only the active line is exposed to assistive tech (no live region, so nothing is announced on every change). */
    const container = document.getElementById('heroRotator');
    const items = container ? Array.from(container.querySelectorAll('.hero-rotator__item')) : [];
    let idx = Math.max(0, items.findIndex(n => n.classList.contains('is-active')));
    let timer = null;
    function step() {
      const prev = items[idx];
      idx = (idx + 1) % items.length;
      const next = items[idx];
      prev.classList.remove('is-active');
      prev.classList.add('is-leaving');
      prev.setAttribute('aria-hidden', 'true');
      setTimeout(() => prev.classList.remove('is-leaving'), 340);
      next.classList.add('is-active');
      next.removeAttribute('aria-hidden');
    }
    const start = () => { if (!timer && items.length > 1) timer = setInterval(step, 4600); };
    const stop  = () => { clearInterval(timer); timer = null; };

    /* Run only when: motion allowed, tab visible, hero on screen, and the visitor isn't hovering/focusing the hero content */
    let inView = true, holding = false;
    function sync() {
      const run = !reduceMQ.matches && !document.hidden && inView && !holding;
      run ? start() : stop();
      hero.classList.toggle('is-paused', document.hidden || !inView);   // pauses the scroll-cue animation
    }
    document.addEventListener('visibilitychange', sync);
    if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', sync); else if (reduceMQ.addListener) reduceMQ.addListener(sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => { inView = entries[0].isIntersecting; sync(); }, { threshold: 0.05 }).observe(hero);
    }
    const card = hero.querySelector('.hero-content');
    if (card) {
      card.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { holding = true; sync(); } });
      card.addEventListener('pointerleave', () => { holding = false; sync(); });
      card.addEventListener('focusin',  () => { holding = true;  sync(); });
      card.addEventListener('focusout', () => { holding = false; sync(); });
    }
    sync();

    /* Highlights bar: numbers count up once, after the bar has faded in (final value is already in the HTML for no-JS / reduced motion) */
    const nums = Array.from(hero.querySelectorAll('[data-hero-count]'));
    if (nums.length && !reduceMQ.matches) {
      nums.forEach(n => { n.textContent = '0'; });
      setTimeout(() => {
        const t0 = performance.now(), dur = 1400;
        (function frame(t) {
          const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
          nums.forEach(n => { n.textContent = Math.round(+n.dataset.heroCount * e); });
          if (p < 1) requestAnimationFrame(frame);
        })(t0);
      }, 1500);
    }
  })();

  const yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();

  /* ─── SCROLL PROGRESS + CARD TILT ─── */
  (function(){
    const bar=document.createElement('div'); bar.className='scroll-progress'; document.body.appendChild(bar);
    window.addEventListener('scroll',()=>{ const h=document.documentElement; const m=h.scrollHeight-h.clientHeight; bar.style.width=(m>0?h.scrollTop/m*100:0)+'%'; },{passive:true});
    if(matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover:hover)').matches) return;
    document.addEventListener('pointermove',e=>{
      const c=e.target.closest && e.target.closest('.svc-card,.t-card,.dc-card,.why-pillar');
      document.querySelectorAll('.tilting').forEach(x=>{ if(x!==c){ x.classList.remove('tilting'); x.style.transform=''; } });
      if(!c) return; const r=c.getBoundingClientRect();
      const px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
      c.classList.add('tilting'); c.style.transform=`perspective(900px) rotateX(${-py*5}deg) rotateY(${px*6}deg) translateY(-4px)`;
    });
  })();

  /* ─── DOCTOR CARDS: staggered entrance + counters ─── */
  (function(){
    const cards=document.querySelectorAll('.dc-card'); if(!cards.length) return;
    const count=el=>{ const to=+el.dataset.count; let n=0; const step=Math.max(1,Math.ceil(to/30)); const t=setInterval(()=>{ n=Math.min(to,n+step); el.textContent=n; if(n>=to) clearInterval(t); },40); };
    const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); e.target.querySelectorAll('[data-count]').forEach(count); io.unobserve(e.target);} }),{threshold:.2});
    cards.forEach(c=>io.observe(c));
  })();

  /* ─── 6. DOT NAV ─── */
  document.querySelectorAll('.dot').forEach(dot => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });

  /* ─── 7. ACTIVE NAV ON SCROLL ─── */
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }, { passive: true });

  /* ─── 8. STAGGER CARDS ─── */
  /* (removed) per-card transitionDelay made hover/tilt lag on later cards; the carousel is revealed as a whole */

  /* ─── 9. COUNTER ANIMATION ─── */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1600, step = 16;
    const increment = target / (duration / step);
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, step);
  }
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        counterObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

  /* ══════════════════════════════════════════════════════
     PREMIUM BACKGROUND SYSTEM
  ══════════════════════════════════════════════════════ */

  /* A. Ambient drifting orbs */
  ['ambient-orb-1', 'ambient-orb-2', 'ambient-orb-3'].forEach(cls => {
    const orb = document.createElement('div');
    orb.className = `ambient-orb ${cls}`;
    document.body.appendChild(orb);
  });

  /* B. Floating decorative motifs */
  const motifs = [
    {
      svg: `<svg viewBox="0 0 24 24"><path d="M12 2C9 2 6.5 3.5 6.5 6.5c0 1.8.6 3.2 1 4.5.5 1.5.5 3 .5 4.5 0 2 .7 4.5 2 4.5s1.5-2 2-3.5c.5 1.5.7 3.5 2 3.5s2-2.5 2-4.5c0-1.5 0-3 .5-4.5.4-1.3 1-2.7 1-4.5C17.5 3.5 15 2 12 2z" fill="#C9A96E"/></svg>`,
      size: 70, top: '10%', left: '4%', dur: '18s', delay: '0s', opacity: 0.06
    },
    {
      svg: `<svg viewBox="0 0 24 24"><path d="M12 2C9 2 6.5 3.5 6.5 6.5c0 1.8.6 3.2 1 4.5.5 1.5.5 3 .5 4.5 0 2 .7 4.5 2 4.5s1.5-2 2-3.5c.5 1.5.7 3.5 2 3.5s2-2.5 2-4.5c0-1.5 0-3 .5-4.5.4-1.3 1-2.7 1-4.5C17.5 3.5 15 2 12 2z" fill="#8B9A7B"/></svg>`,
      size: 48, top: '56%', left: '88%', dur: '23s', delay: '3s', opacity: 0.055
    },
    {
      svg: `<svg viewBox="0 0 60 60"><rect x="26" y="6" width="8" height="48" rx="4" fill="#C9A96E"/><rect x="6" y="26" width="48" height="8" rx="4" fill="#C9A96E"/></svg>`,
      size: 56, top: '33%', left: '92%', dur: '16s', delay: '1s', opacity: 0.05
    },
    {
      svg: `<svg viewBox="0 0 60 60"><rect x="26" y="6" width="8" height="48" rx="4" fill="#8B9A7B"/><rect x="6" y="26" width="48" height="8" rx="4" fill="#8B9A7B"/></svg>`,
      size: 40, top: '76%', left: '3%', dur: '21s', delay: '5s', opacity: 0.045
    },
    {
      svg: `<svg viewBox="0 0 24 24"><path d="M12 2C9 2 6.5 3.5 6.5 6.5c0 1.8.6 3.2 1 4.5.5 1.5.5 3 .5 4.5 0 2 .7 4.5 2 4.5s1.5-2 2-3.5c.5 1.5.7 3.5 2 3.5s2-2.5 2-4.5c0-1.5 0-3 .5-4.5.4-1.3 1-2.7 1-4.5C17.5 3.5 15 2 12 2z" fill="#C9A96E"/></svg>`,
      size: 34, top: '88%', left: '52%', dur: '25s', delay: '7s', opacity: 0.04
    },
  ];

  motifs.forEach(({ svg, size, top, left, dur, delay, opacity }) => {
    const el = document.createElement('div');
    el.className = 'bg-motif';
    el.style.cssText = `width:${size}px;height:${size}px;top:${top};left:${left};--dur:${dur};--delay:${delay};--final-opacity:${opacity};animation-delay:${delay};`;
    el.innerHTML = svg;
    document.body.appendChild(el);
  });

  /* C. Canvas particle system */
  const canvas = document.createElement('canvas');
  canvas.id = 'bg-canvas';
  document.body.insertBefore(canvas, document.body.firstChild);
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  const PALETTE = [
    'rgba(201,169,110,VAL)',
    'rgba(168,128,58,VAL)',
    'rgba(139,154,123,VAL)',
    'rgba(232,213,176,VAL)',
    'rgba(74,138,138,VAL)',
  ];

  const particles = Array.from({ length: 38 }, (_, i) => ({
    x:            Math.random() * window.innerWidth,
    y:            Math.random() * window.innerHeight,
    r:            Math.random() * 1.6 + 0.4,
    alpha:        Math.random() * 0.14 + 0.03,
    vx:           (Math.random() - 0.5) * 0.20,
    vy:           -(Math.random() * 0.16 + 0.07),
    color:        PALETTE[Math.floor(Math.random() * PALETTE.length)],
    twinkleSpeed: Math.random() * 0.009 + 0.004,
    twinkleDir:   Math.random() > 0.5 ? 1 : -1,
    diamond:      i % 5 === 0,
    size2:        Math.random() * 2.0 + 0.9,
  }));

  const glows = Array.from({ length: 5 }, () => ({
    x:     Math.random() * window.innerWidth,
    y:     Math.random() * window.innerHeight,
    r:     Math.random() * 52 + 26,
    alpha: Math.random() * 0.035 + 0.01,
    vx:    (Math.random() - 0.5) * 0.11,
    vy:    (Math.random() - 0.5) * 0.09,
    color: Math.random() > 0.5 ? '201,169,110' : '139,154,123',
  }));

  function drawFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    glows.forEach(g => {
      g.x += g.vx; g.y += g.vy;
      if (g.x < -g.r) g.x = canvas.width + g.r;
      if (g.x > canvas.width + g.r) g.x = -g.r;
      if (g.y < -g.r) g.y = canvas.height + g.r;
      if (g.y > canvas.height + g.r) g.y = -g.r;
      const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
      grad.addColorStop(0, `rgba(${g.color},${g.alpha})`);
      grad.addColorStop(1, `rgba(${g.color},0)`);
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });

    particles.forEach(p => {
      p.alpha += p.twinkleSpeed * p.twinkleDir;
      if (p.alpha > 0.18 || p.alpha < 0.02) p.twinkleDir *= -1;
      p.x += p.vx; p.y += p.vy;
      if (p.y < -6) { p.y = canvas.height + 6; p.x = Math.random() * canvas.width; }
      if (p.x < -6) p.x = canvas.width + 6;
      if (p.x > canvas.width + 6) p.x = -6;
      const col = p.color.replace('VAL', p.alpha.toFixed(3));
      if (p.diamond) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = col;
        const s = p.size2;
        ctx.fillRect(-s / 2, -s / 2, s, s);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
      }
    });

    requestAnimationFrame(drawFrame);
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) canvas.style.display = 'none'; else drawFrame();

}); // end DOMContentLoaded

/* ══════════════════════════════════════════════════════
   APPOINTMENT FORM — validation, loading & success states
══════════════════════════════════════════════════════ */
(function () {
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  const fields = {
    fname:   document.getElementById('f_fname'),
    lname:   document.getElementById('f_lname'),
    phone:   document.getElementById('f_phone'),
    email:   document.getElementById('f_email'),
    service: document.getElementById('f_service'),
    date:    document.getElementById('f_date'),
    notes:   document.getElementById('f_notes'),
  };
  const errors = {
    fname:   document.getElementById('err_fname'),
    phone:   document.getElementById('err_phone'),
    email:   document.getElementById('err_email'),
    service: document.getElementById('err_service'),
    date:    document.getElementById('err_date'),
  };
  const btn        = document.getElementById('btnBook');
  const btnLabel   = btn?.querySelector('.btn-book-label');
  const successMsg = document.getElementById('cfSuccess');

  // Prevent selecting a past date.
  if (fields.date) {
    const today = new Date();
    const iso = today.getFullYear() + '-' +
      String(today.getMonth() + 1).padStart(2, '0') + '-' +
      String(today.getDate()).padStart(2, '0');
    fields.date.min = iso;
  }

  const PHONE_RE = { test: isValidPhone };
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(key, message) {
    const el = errors[key];
    const input = fields[key];
    if (el) el.textContent = message || '';
    if (input) input.classList.toggle('cf-invalid', !!message);
  }

  function validate() {
    let valid = true;

    if (!fields.fname.value.trim()) {
      setError('fname', 'First name is required.');
      valid = false;
    } else setError('fname', '');

    const phoneVal = fields.phone.value.trim();
    if (!phoneVal) {
      setError('phone', 'Phone number is required.');
      valid = false;
    } else if (!PHONE_RE.test(phoneVal)) {
      setError('phone', 'Enter a valid phone number.');
      valid = false;
    } else setError('phone', '');

    const emailVal = fields.email.value.trim();
    if (emailVal && !EMAIL_RE.test(emailVal)) {
      setError('email', 'Enter a valid email address.');
      valid = false;
    } else setError('email', '');

    if (!fields.service.value) {
      setError('service', 'Please select a service.');
      valid = false;
    } else setError('service', '');

    const dateVal = fields.date.value;
    if (dateVal) {
      const chosen = new Date(dateVal + 'T00:00:00');
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      if (chosen < now) {
        setError('date', 'Please choose a current or future date.');
        valid = false;
      } else setError('date', '');
    } else setError('date', '');

    return valid;
  }

  // Clear a field's error as soon as the user edits it.
  Object.keys(fields).forEach(key => {
    const el = fields[key];
    if (!el || !errors[key]) return;
    el.addEventListener('input', () => setError(key, ''));
    el.addEventListener('change', () => setError(key, ''));
  });

  let submitting = false;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (submitting) return; // prevent duplicate submissions
    if (!validate()) {
      const firstInvalid = form.querySelector('.cf-invalid, [aria-invalid="true"]');
      const firstErrorKey = Object.keys(errors).find(k => errors[k] && errors[k].textContent);
      (fields[firstErrorKey] || firstInvalid)?.focus();
      return;
    }

    const waWin = window.open('', '_blank');   // opened inside the click so mobile popup blockers allow it
    if (waWin) waWin.opener = null;
    submitting = true;
    if (btn) btn.disabled = true;
    if (btnLabel) btnLabel.textContent = 'Preparing your request…';
    if (successMsg) successMsg.hidden = true;

    const firstName = fields.fname.value.trim();
    const lastName  = fields.lname.value.trim();
    const phone     = fields.phone.value.trim();
    const email     = fields.email.value.trim();
    const service   = fields.service.value;
    const date      = fields.date.value;
    const notes     = fields.notes.value.trim();

    const formattedDate = date
      ? new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
      : 'Not selected';

    const message =
      `🦷 *New Appointment – ZEN | Outtamane Dental Clinic*\n\n` +
      `👤 *Name:* ${firstName} ${lastName}\n` +
      `📞 *Phone:* ${phone}\n` +
      `📧 *Email:* ${email || 'Not provided'}\n` +
      `🦷 *Service:* ${service || 'Not selected'}\n` +
      `📅 *Date:* ${formattedDate}\n` +
      `📝 *Notes:* ${notes || 'None'}\n\n` +
      `_Sent from ZEN | Outtamane website_ 😊`;

    const encoded = encodeURIComponent(message);

    // Small delay so the "processing" state is visible before WhatsApp opens.
    setTimeout(() => {
      openWhatsApp(encoded, waWin);
      if (successMsg) successMsg.hidden = false;
      if (btnLabel) btnLabel.textContent = 'Confirm via WhatsApp';
      if (btn) btn.disabled = false;
      submitting = false;
    }, 600);
  });
})();
/* ══════════════════════════════════════════════════════
   DUAL BOOKING MODAL — In-Clinic vs Teleconsultation
══════════════════════════════════════════════════════ */
function isValidPhone(v) {
  const digits = String(v).replace(/\D/g, '');
  return /^[0-9+\-\s()]+$/.test(v) && digits.length >= 10 && digits.length <= 15;
}

function openWhatsApp(encoded, win) {
  const url = 'https://wa.me/919486669903?text=' + encoded;
  if (win && !win.closed) win.location.href = url; else window.location.href = url;
}

let lastFocusedBeforeModal = null;

function getFocusable(container) {
  return Array.from(container.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  ));
}

function openBookingModal(e) {
  if (e) e.preventDefault();
  const overlay = document.getElementById('bookingOverlay');
  if (!overlay) return;
  lastFocusedBeforeModal = document.activeElement;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  const modal = overlay.querySelector('.booking-modal');
  const focusable = modal ? getFocusable(modal) : [];
  (focusable[0] || modal)?.focus();
}
function closeBookingModal() {
  const overlay = document.getElementById('bookingOverlay');
  if (!overlay || !overlay.classList.contains('active')) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  lastFocusedBeforeModal?.focus();
}
document.getElementById('bookingClose')?.addEventListener('click', closeBookingModal);
document.getElementById('bookingOverlay')?.addEventListener('click', function (e) {
  if (e.target === this) closeBookingModal();
});
document.addEventListener('keydown', function (e) {
  const overlay = document.getElementById('bookingOverlay');
  const isModalOpen = overlay?.classList.contains('active');

  if (e.key === 'Escape') {
    if (isModalOpen) { closeBookingModal(); return; }
    // Also close the mobile nav menu on ESC.
    const navMenu = document.getElementById('nav-menu');
    const hamburger = document.getElementById('hamburger');
    if (navMenu?.classList.contains('open')) {
      navMenu.classList.remove('open');
      hamburger?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
      hamburger?.focus();
    }
    return;
  }

  // Trap focus inside the booking modal while it's open.
  if (isModalOpen && e.key === 'Tab') {
    const modal = overlay.querySelector('.booking-modal');
    const focusable = modal ? getFocusable(modal) : [];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }
});

/* ══════════════════════════════════════════════════════
   SOCIAL PLACEHOLDER LINKS — no real URL yet, don't navigate
══════════════════════════════════════════════════════ */
document.querySelectorAll('.social-placeholder').forEach(link => {
  link.addEventListener('click', e => e.preventDefault());
});

/* ══════════════════════════════════════════════════════
   GALLERY — real category filtering + accessible lightbox
══════════════════════════════════════════════════════ */
function initGalleryAndLightbox() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  const items = Array.from(grid.querySelectorAll('.g-item'));

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      grid.classList.toggle('is-filtered', filter !== 'all');
      items.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('g-hidden', !match);
      });
    });
  });

  // Lightbox — built from the gallery's images (video items are excluded).
  const lightbox   = document.getElementById('galleryLightbox');
  const lbImg      = document.getElementById('lightboxImg');
  const lbCaption  = document.getElementById('lightboxCaption');
  const lbClose    = document.getElementById('lightboxClose');
  const lbPrev     = document.getElementById('lightboxPrev');
  const lbNext     = document.getElementById('lightboxNext');
  if (!lightbox || !lbImg) return;

  const slides = items
    .map(item => item.querySelector('img'))
    .filter(Boolean)
    .map(img => ({ src: img.currentSrc || img.src, alt: img.alt || '' }));

  let currentIndex = -1;
  let lastFocusedBeforeLightbox = null;

  function showSlide(index) {
    if (!slides.length) return;
    currentIndex = (index + slides.length) % slides.length;
    const slide = slides[currentIndex];
    lbImg.src = slide.src;
    lbImg.alt = slide.alt;
    if (lbCaption) lbCaption.textContent = slide.alt;
  }

  function openLightbox(index) {
    if (!slides.length) return;
    lastFocusedBeforeLightbox = document.activeElement;
    showSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose?.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lbImg.src = '';
    lastFocusedBeforeLightbox?.focus();
  }

  items.forEach((item, idx) => {
    const img = item.querySelector('img');
    if (!img) return; // skip the video item — no lightbox for it
    const slideIndex = slides.findIndex(s => s.src === (img.currentSrc || img.src));
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', 'View larger image: ' + (img.alt || 'gallery photo'));
    item.addEventListener('click', () => openLightbox(slideIndex));
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(slideIndex);
      }
    });
  });

  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click', () => showSlide(currentIndex - 1));
  lbNext?.addEventListener('click', () => showSlide(currentIndex + 1));
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') showSlide(currentIndex + 1);
    if (e.key === 'Tab') {
      // simple focus trap between close/prev/next while lightbox is open
      const focusable = [lbClose, lbPrev, lbNext].filter(Boolean);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

/* ══════════════════════════════════════════════════════
   DENTAL TOURISM — DYNAMIC SAVINGS CALCULATOR
   Everything on screen (headline "up to X%", comparison cards, results,
   WhatsApp message) is computed from the tables below. Edit prices here only.
══════════════════════════════════════════════════════ */
(function () {
  /* USD, indicative. zen = ZEN price per unit, usa = typical USA price per unit, max = max quantity */
  const TREATMENTS = {
    implant:   { label: 'Dental implant (single)', zen: 600,  usa: 3500, max: 6 },
    crown:     { label: 'Zirconia crown',          zen: 200,  usa: 1200, max: 8 },
    rct:       { label: 'Root canal treatment',    zen: 120,  usa: 1000, max: 6 },
    braces:    { label: 'Braces (full course)',    zen: 1200, usa: 5000, max: 1 },
    whitening: { label: 'Teeth whitening',         zen: 100,  usa: 500,  max: 2 }
  };
  /* f = country price as a fraction of the USA price */
  const COUNTRIES = {
    usa: { label: 'USA',         icon: 'fa-earth-americas', f: 1   },
    uk:  { label: 'UK',          icon: 'fa-earth-europe',   f: 0.8 },
    au:  { label: 'Australia',   icon: 'fa-earth-oceania',  f: 0.9 },
    ca:  { label: 'Canada',      icon: 'fa-earth-americas', f: 0.9 },
    me:  { label: 'Middle East', icon: 'fa-earth-asia',     f: 0.7 }
  };
  /* Approximate rates per 1 USD — update occasionally */
  const CURRENCIES = {
    USD: { label: 'US Dollar (USD)',     rate: 1,    loc: 'en-US' },
    GBP: { label: 'British Pound (GBP)', rate: 0.78, loc: 'en-GB' },
    EUR: { label: 'Euro (EUR)',          rate: 0.92, loc: 'en-IE' },
    INR: { label: 'Indian Rupee (INR)',  rate: 88,   loc: 'en-IN' }
  };

  const $ = id => document.getElementById(id);
  const tSel = $('tcTreatment'), cSel = $('tcCountry'), curSel = $('tcCurrency'), qtyEl = $('tcQty');
  const cmp = $('tcCompare');
  if (!tSel || !cSel || !curSel || !qtyEl || !cmp) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const opts = (obj, key) => Object.entries(obj).map(([k, v]) => `<option value="${k}">${v[key]}</option>`).join('');
  tSel.innerHTML = opts(TREATMENTS, 'label');
  cSel.innerHTML = opts(COUNTRIES, 'label');
  curSel.innerHTML = opts(CURRENCIES, 'label');

  const money = usd => {
    const c = CURRENCIES[curSel.value];
    return new Intl.NumberFormat(c.loc, { style: 'currency', currency: curSel.value, maximumFractionDigits: 0 }).format(usd * c.rate);
  };
  const pctSave = (zen, abroad) => abroad > 0 ? Math.round((1 - zen / abroad) * 100) : 0;

  /* Headline: best saving across every treatment × country */
  let best = 0;
  Object.values(TREATMENTS).forEach(t => Object.values(COUNTRIES).forEach(c => { best = Math.max(best, pctSave(t.zen, t.usa * c.f)); }));
  document.querySelectorAll('[data-max-save]').forEach(el => { el.textContent = best + '%'; });

  /* Smoothly count a number to its new value */
  function tween(el, to, fmt) {
    const from = el._v == null ? 0 : el._v, id = el._tw = (el._tw || 0) + 1;
    el._v = to;
    if (reduce || from === to) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 450;
    (function frame(t) {
      if (el._tw !== id) return;
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(frame);
    })(t0);
  }

  function render() {
    const t = TREATMENTS[tSel.value], c = COUNTRIES[cSel.value];
    qtyEl.max = t.max; qtyEl.disabled = t.max === 1;
    const q = Math.min(t.max, Math.max(1, parseInt(qtyEl.value, 10) || 1));
    qtyEl.value = q;
    $('tcQtyMinus').disabled = qtyEl.disabled || q <= 1;
    $('tcQtyPlus').disabled  = qtyEl.disabled || q >= t.max;

    const zen = t.zen * q, abroad = Math.round(t.usa * c.f * q), save = abroad - zen, pct = pctSave(zen, abroad);
    const what = (q > 1 ? q + ' × ' : '') + t.label;

    /* comparison cards (re-built for the chosen treatment + quantity) */
    const prices = Object.values(COUNTRIES).map(x => Math.round(t.usa * x.f * q));
    const ref = Math.max(zen, ...prices);
    const card = (cls, icon, name, price, foot) =>
      `<div class="tourism-compare-card ${cls}" role="listitem"><div class="tc-flag"><i class="fa-solid ${icon}" aria-hidden="true"></i></div><h5>${name}</h5><div class="tc-price">${money(price)}</div><div class="tc-save">${foot}</div><div class="tc-bar" aria-hidden="true"><i style="width:${Math.max(5, price / ref * 100)}%"></i></div></div>`;
    cmp.innerHTML = card('is-india', 'fa-location-dot', 'Pondicherry', zen, '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> ZEN price') +
      Object.entries(COUNTRIES).map(([k, x]) => {
        const p = Math.round(t.usa * x.f * q);
        return card(k === cSel.value ? 'is-selected' : '', x.icon, x.label, p, 'Save ' + Math.max(0, pctSave(zen, p)) + '%');
      }).join('');
    $('tcCompareTitle').textContent = 'Estimated cost: ' + what;

    /* results */
    $('tcAbroadLbl').textContent = 'In ' + c.label;
    tween($('tcIndia'),  zen,    money);
    tween($('tcAbroad'), abroad, money);
    tween($('tcSaving'), Math.max(0, save), money);
    $('tcPct').textContent = save > 0 ? pct + '% less than in ' + c.label : '';
    $('tcMeterFill').style.width = (abroad > 0 ? Math.min(100, zen / abroad * 100) : 100) + '%';
    $('tcMeterText').textContent = save > 0
      ? 'With ZEN you pay only ' + (100 - pct) + '% of the ' + c.label + ' price'
      : 'Prices are comparable. Talk to us for a tailored plan.';
    $('tcSummary').textContent = `${what}: ZEN ${money(zen)} versus ${c.label} ${money(abroad)}. ` + (save > 0 ? `You save ${money(save)} (${pct}%).` : '');

    /* WhatsApp message carries the visitor's own selection */
    const msg = `Hello, I'm interested in dental tourism at ZEN | Outtamane's Dental Clinic.\nTreatment: ${what}\nComparing with: ${c.label}` + (save > 0 ? `\nEstimated saving: ${money(save)} (${pct}%)` : '');
    $('tcWhatsApp').href = 'https://wa.me/919486669903?text=' + encodeURIComponent(msg);
  }

  [tSel, cSel, curSel].forEach(el => el.addEventListener('change', render));
  qtyEl.addEventListener('change', render);
  $('tcQtyMinus').addEventListener('click', () => { qtyEl.value = (parseInt(qtyEl.value, 10) || 1) - 1; render(); });
  $('tcQtyPlus').addEventListener('click',  () => { qtyEl.value = (parseInt(qtyEl.value, 10) || 1) + 1; render(); });
  render();
})();

/* ══════════════════════════════════════════════════════
   WELCOME POPUP — opens over the hero on load; X / No thanks / Esc / outside-click close it
   Shown once per browser session (set SHOW_EVERY_VISIT = true to show on every page load).
══════════════════════════════════════════════════════ */
(function () {
  const SHOW_EVERY_VISIT = false;
  const overlay = document.getElementById('welcomeOverlay');
  const form    = document.getElementById('welcomeForm');
  if (!overlay || !form) return;
  const nameEl = document.getElementById('wl_name'), phoneEl = document.getElementById('wl_phone'), svcEl = document.getElementById('wl_service');
  const errName = document.getElementById('wl_err_name'), errPhone = document.getElementById('wl_err_phone');
  const KEY = 'zenWelcomeSeen';
  let lastFocus = null;

  function open() {
    if (document.getElementById('bookingOverlay')?.classList.contains('active')) return;
    lastFocus = document.activeElement;
    overlay.classList.add('active'); overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    nameEl.focus({ preventScroll: true });
  }
  function close() {
    if (!overlay.classList.contains('active')) return;
    overlay.classList.remove('active'); overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  document.getElementById('wlClose').addEventListener('click', close);
  document.getElementById('wlSkip').addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {
      const f = getFocusable(overlay.querySelector('.wl-modal'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  const PHONE_RE = { test: isValidPhone };
  nameEl.addEventListener('input',  () => { errName.textContent = ''; nameEl.classList.remove('wl-bad'); });
  phoneEl.addEventListener('input', () => { errPhone.textContent = ''; phoneEl.classList.remove('wl-bad'); });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = nameEl.value.trim(), phone = phoneEl.value.trim();
    let ok = true;
    if (!name) { errName.textContent = 'Please enter your name.'; nameEl.classList.add('wl-bad'); ok = false; }
    if (!phone) { errPhone.textContent = 'Please enter your mobile number.'; phoneEl.classList.add('wl-bad'); ok = false; }
    else if (!PHONE_RE.test(phone)) { errPhone.textContent = 'Enter a valid mobile number.'; phoneEl.classList.add('wl-bad'); ok = false; }
    if (!ok) { (!name ? nameEl : phoneEl).focus(); return; }
    const win = window.open('', '_blank'); if (win) win.opener = null;
    const msg = '🦷 *New Enquiry – ZEN | Outtamane Dental Clinic*\n\n👤 *Name:* ' + name + '\n📞 *Phone:* ' + phone + '\n🦷 *Service:* ' + svcEl.value + '\n\n_Sent from the website popup_';
    openWhatsApp(encodeURIComponent(msg), win);
    form.reset(); close();
  });

  let seen = false;
  try { seen = !SHOW_EVERY_VISIT && sessionStorage.getItem(KEY) === '1'; } catch (e) {}
  if (seen) return;
  function schedule() { setTimeout(() => { if (window.scrollY < window.innerHeight) open(); }, 900); }
  if (document.readyState === 'complete') schedule(); else window.addEventListener('load', schedule);
})();