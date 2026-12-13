/* =========================================================
   Noir Atelier — interactions
   1. Hero stone shards (generated)
   2. Bag counter + size buttons
   3. Collection showcase (pinned, scroll-driven)
   4. Curved shelf medallions (generated from SHELF)
   5. Perfume spray (canvas particle system)
   6. Scroll effects for browsers without animation-timeline
   ========================================================= */

const IMG = 'assets/images/';

/* Edit this list to change the medallions on "The Shelf". */
const SHELF = [
  { img: 'bottle-on-stone.jpg',      fit: 'cover',   pos: 'center 42%', name: 'Noir Stone',  tag: '100 ML',   bg: '#2B2C2F' },
  { img: 'bottle-spray.webp',        fit: 'cover',   pos: '62% 45%',    name: 'Noir Mist',   tag: '50 ML',    bg: '#000' },
  { img: 'bottle-on-sequins.jpg',    fit: 'cover',   pos: '32% center', name: 'Noir Sequin', tag: '100 ML',   bg: '#111' },
  { img: 'bottle-cutout.png',        fit: 'contain', pos: 'center 70%', name: 'Noir Stone',  tag: '50 ML',    bg: 'radial-gradient(circle at 50% 40%, #3A3B3F, #121315)' },
  { img: 'bottle-on-stone-dark.jpg', fit: 'cover',   pos: 'center 45%', name: 'Noir Stone',  tag: 'GIFT SET', bg: '#0A0A0B' },
  { img: 'bottle-spray-cap.jpg',     fit: 'cover',   pos: '60% 42%',    name: 'Noir Mist',   tag: '100 ML',   bg: '#000' },
  { img: 'bottle-on-sequins.jpg',    fit: 'cover',   pos: '35% 30%',    name: 'Noir Sequin', tag: '50 ML',    bg: '#111' },
  { img: 'bottle-on-stone.jpg',      fit: 'cover',   pos: 'center 30%', name: 'Noir Stone',  tag: 'TRAVEL',   bg: '#2B2C2F' },
  { img: 'bottle-spray.webp',        fit: 'cover',   pos: '70% 70%',    name: 'Noir Mist',   tag: 'GIFT SET', bg: '#000' },
  { img: 'bottle-cutout.png',        fit: 'contain', pos: 'center 70%', name: 'Noir Sequin', tag: 'TRAVEL',   bg: 'radial-gradient(circle at 50% 40%, #2E3140, #0F1015)' },
  { img: 'bottle-on-stone-dark.jpg', fit: 'cover',   pos: 'center 70%', name: 'Noir Stone',  tag: '100 ML',   bg: '#0A0A0B' },
];

/* Background tint of the showcase for each product (same order as the HTML). */
const SHOWCASE_BG = ['#0C0C0E', '#0A0C12', '#0D0A12'];

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. Hero shards ---------- */
function buildShards() {
  let seed = 7; // seeded random → same layout every load
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  // spots in bottle-on-stone.jpg that contain rock texture
  const rocks = [[20, 560], [60, 820], [150, 960], [640, 700], [700, 900], [300, 1000], [480, 1040], [10, 1020], [560, 960]];

  const make = (layer, n, min, max, rMin, rMax, isRock) => {
    const host = document.querySelector(`[data-shards="${layer}"]`);
    if (!host) return;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + rnd() * 0.9;
      const rad = rMin + rnd() * (rMax - rMin);
      const w = Math.round(min + rnd() * (max - min));
      const h = isRock ? Math.round(w * (0.7 + rnd() * 0.5)) : w;
      const x = Math.round(450 + Math.cos(ang) * rad - w / 2);
      const y = Math.round(350 + Math.sin(ang) * rad * 0.72 - h / 2);
      const k = 5 + Math.floor(rnd() * 3), pts = [];
      for (let j = 0; j < k; j++) {
        const a = (j / k) * Math.PI * 2 + (rnd() - 0.5) * 0.7, rr = 0.55 + rnd() * 0.45;
        pts.push(`${Math.round(50 + Math.cos(a) * rr * 50)}% ${Math.round(50 + Math.sin(a) * rr * 50)}%`);
      }
      const rk = rocks[Math.floor(rnd() * rocks.length)];
      const origin = `${450 - x}px ${350 - y}px`; // scale from the stage centre → flies out radially

      const sp = document.createElement('div');
      sp.className = 'sp';
      Object.assign(sp.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', transformOrigin: origin });
      const sb = document.createElement('div');
      sb.className = 'sb';
      Object.assign(sb.style, { transformOrigin: origin, animationDelay: (0.1 + rnd() * 0.5).toFixed(2) + 's' });
      const sf = document.createElement('div');
      sf.style.animationDuration = (5 + rnd() * 5).toFixed(1) + 's';
      if (isRock) {
        sf.className = 'sf rock';
        sf.style.clipPath = `polygon(${pts.join(', ')})`;
        sf.style.backgroundPosition = `0 0, -${Math.round(rk[0] + rnd() * 60)}px -${Math.round(rk[1] + rnd() * 30)}px`;
      } else {
        sf.className = 'sf dust';
        sf.style.opacity = (0.3 + rnd() * 0.6).toFixed(2);
      }
      sb.appendChild(sf); sp.appendChild(sb); host.appendChild(sp);
    }
  };
  make('back', 14, 26, 80, 160, 420, true);
  make('front', 10, 46, 130, 190, 400, true);
  make('dust', 44, 2, 6, 130, 440, false);
}

/* ---------- 2. Bag + sizes ---------- */
function initShop() {
  let bag = 0;
  const counters = document.querySelectorAll('[data-bag-count]');
  document.querySelectorAll('[data-add]').forEach((btn) => btn.addEventListener('click', () => {
    bag += 1;
    counters.forEach((c) => { c.textContent = bag; });
  }));
  document.querySelectorAll('.buy').forEach((group) => {
    const sizes = group.querySelectorAll('.size');
    sizes.forEach((s) => s.addEventListener('click', () => {
      sizes.forEach((o) => o.classList.toggle('is-on', o === s));
    }));
  });
}

/* ---------- 3. Collection showcase ---------- */
function initShowcase() {
  const section = document.getElementById('collection');
  if (!section) return;
  const stage = section.querySelector('.showcase__stage');
  const count = section.querySelector('[data-show-count]');
  const bar = section.querySelector('[data-show-bar]');
  const navBtns = [...section.querySelectorAll('[data-jump]')];
  const N = navBtns.length;

  // scalloped badge shape used as clip-path for the bottle frame
  const pts = [];
  for (let i = 0; i < 160; i++) {
    const t = (i / 160) * Math.PI * 2, r = 0.955 + 0.045 * Math.cos(t * 18);
    pts.push(`${(50 + Math.cos(t) * r * 50).toFixed(2)}% ${(50 + Math.sin(t) * r * 50).toFixed(2)}%`);
  }
  section.style.setProperty('--scallop', `polygon(${pts.join(', ')})`);

  // every group of [data-item] elements holds one element per product, in order
  const groups = [
    section.querySelectorAll('.showcase__glow'),
    section.querySelectorAll('.showcase__img'),
    section.querySelectorAll('.showcase__names h3'),
    section.querySelectorAll('.showcase__info'),
  ];

  let active = -1;
  const setActive = (idx) => {
    if (idx === active) return;
    active = idx;
    groups.forEach((list) => list.forEach((el, i) => {
      el.classList.toggle('is-active', i === idx);
      el.classList.toggle('is-prev', i < idx);
    }));
    navBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    count.textContent = '0' + (idx + 1);
    stage.style.background = SHOWCASE_BG[idx] || SHOWCASE_BG[0];
  };

  const update = () => {
    const r = section.getBoundingClientRect();
    const span = Math.max(1, r.height - stage.offsetHeight);
    const prog = Math.min(1, Math.max(0, -r.top / span));
    bar.style.width = (prog * 100).toFixed(1) + '%';
    setActive(Math.min(N - 1, Math.floor(prog * N)));
  };

  navBtns.forEach((b, i) => b.addEventListener('click', () => {
    const span = section.offsetHeight - stage.offsetHeight;
    const top = section.getBoundingClientRect().top + window.scrollY + span * ((i + 0.5) / N);
    window.scrollTo({ top, behavior: 'smooth' });
  }));

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

/* ---------- 4. Shelf ---------- */
function buildShelf() {
  const wheel = document.querySelector('[data-shelf]');
  if (!wheel) return;
  const STEP = 7.4; // degrees between medallions
  SHELF.forEach((it, i) => {
    const a = (i - (SHELF.length - 1) / 2) * STEP;
    const spoke = document.createElement('div');
    spoke.className = 'spoke';
    spoke.style.setProperty('--a', a.toFixed(1) + 'deg');
    spoke.innerHTML = `
      <div class="spoke__upright">
        <div class="medal-holder">
          <a href="#collection" class="medal">
            <span class="medal__disc" style="background:${it.bg}">
              <img src="${IMG + it.img}" alt="${it.name} ${it.tag.toLowerCase()}" style="object-fit:${it.fit};object-position:${it.pos}">
            </span>
            <span class="medal__name">${it.name}</span>
            <span class="medal__tag">${it.tag}</span>
          </a>
        </div>
      </div>`;
    wheel.appendChild(spoke);
  });
}

/* ---------- 5. Spray (canvas particles) ---------- */
function initSpray() {
  const cv = document.getElementById('sprayCanvas');
  const img = document.getElementById('sprayBottle');
  if (!cv || !img || reduceMotion) return;
  const sec = cv.parentNode;
  const ctx = cv.getContext('2d');

  // Where the mist leaves the bottle, as a fraction of the bottle image.
  const NOZZLE_X = 0.574, NOZZLE_Y = 0.312;
  const PERIOD = 3.8;  // seconds between sprays
  const PUFF = 0.65;   // length of one spray

  // soft round sprite for mist
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 128;
  const sg = sprite.getContext('2d');
  const gr = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(236,239,243,1)');
  gr.addColorStop(0.35, 'rgba(236,239,243,.5)');
  gr.addColorStop(1, 'rgba(236,239,243,0)');
  sg.fillStyle = gr; sg.fillRect(0, 0, 128, 128);

  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) * 2;
  let W = 0, H = 0, dpr = 1, drops = [], mist = [];
  let start = performance.now(), last = start, raf = 0, live = false, dAcc = 0, mAcc = 0;

  const resize = () => {
    const r = sec.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  };

  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const ir = img.getBoundingClientRect(), sr = sec.getBoundingClientRect();
    const s = ir.width / 482;
    const ex = ir.left - sr.left + ir.width * NOZZLE_X;
    const ey = ir.top - sr.top + ir.height * NOZZLE_Y;

    // spray envelope: quick attack, smooth decay
    const t = ((now - start) / 1000) % PERIOD;
    const env = t < PUFF ? (t < 0.05 ? t / 0.05 : Math.pow(1 - (t - 0.05) / (PUFF - 0.05), 1.6)) : 0;

    dAcc += 2600 * env * dt;
    mAcc += 420 * env * dt;
    for (; dAcc >= 1; dAcc--) {
      const a = -0.07 + gauss() * 0.05 * (1 + Math.random()), v = (950 + Math.random() * 1100) * s;
      drops.push({ x: ex + Math.random() * 3, y: ey + gauss() * 1.2 * s, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0,
        life: 0.6 + Math.random() * 1.2, w: (0.6 + Math.pow(Math.random(), 3) * 1.6) * s,
        b: Math.random() < 0.1 ? 1 : 0.45 + Math.random() * 0.45, ph: Math.random() * 6.28 });
    }
    for (; mAcc >= 1; mAcc--) {
      const a = -0.07 + gauss() * 0.075, v = (300 + Math.random() * 900) * s;
      mist.push({ x: ex + 4 * s, y: ey, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0, life: 2.2 + Math.random() * 2.4,
        r0: (2 + Math.random() * 5) * s, g: (28 + Math.random() * 70) * s, pk: 0.018 + Math.random() * 0.035, ph: Math.random() * 6.28 });
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    const tt = now / 1000;

    // mist: slows down, grows, drifts up, fades
    mist = mist.filter((m) => {
      m.age += dt; if (m.age > m.life) return false;
      const k = Math.exp(-1.9 * dt); m.vx *= k; m.vy *= k;
      m.vy -= 7 * s * dt; m.vy += Math.sin(tt * 0.9 + m.ph) * 6 * s * dt;
      m.x += m.vx * dt; m.y += m.vy * dt;
      const u = m.age / m.life, r = m.r0 + m.g * (1 - Math.exp(-m.age * 1.4));
      ctx.globalAlpha = m.pk * Math.min(1, m.age / 0.12) * Math.pow(1 - u, 1.4);
      ctx.drawImage(sprite, m.x - r * 1.4, m.y - r * 0.6, r * 2.8, r * 1.2);
      return true;
    });

    // droplets: fast streaks with drag, a little gravity and turbulence
    ctx.globalAlpha = 1; ctx.lineCap = 'round';
    drops = drops.filter((d) => {
      d.age += dt; if (d.age > d.life) return false;
      const k = Math.exp(-2.4 * dt); d.vx *= k; d.vy *= k;
      d.vy += 45 * s * dt + Math.sin(d.x * 0.012 + tt * 2.2 + d.ph) * 28 * s * dt;
      d.x += d.vx * dt; d.y += d.vy * dt;
      const u = d.age / d.life, al = d.b * Math.pow(1 - u, 1.3) * Math.min(1, d.age / 0.04);
      if (al < 0.01) return true;
      ctx.strokeStyle = `rgba(242,244,247,${al.toFixed(3)})`; ctx.lineWidth = d.w;
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.vx * 0.013, d.y - d.vy * 0.013); ctx.stroke();
      return true;
    });

    // dense core right at the nozzle while spraying
    if (env > 0) {
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(-0.07);
      const L = 300 * s, cg = ctx.createLinearGradient(0, 0, L, 0);
      cg.addColorStop(0, `rgba(240,242,246,${(0.42 * env).toFixed(3)})`);
      cg.addColorStop(0.35, `rgba(240,242,246,${(0.12 * env).toFixed(3)})`);
      cg.addColorStop(1, 'rgba(240,242,246,0)');
      ctx.fillStyle = cg; ctx.filter = `blur(${(6 * s).toFixed(1)}px)`;
      ctx.beginPath(); ctx.moveTo(0, -1.5 * s); ctx.lineTo(L, -46 * s); ctx.lineTo(L, 46 * s); ctx.lineTo(0, 1.5 * s); ctx.closePath(); ctx.fill();
      ctx.filter = 'none'; ctx.globalAlpha = 0.7 * env;
      const cr = 10 * s;
      ctx.drawImage(sprite, -cr, -cr * 0.6, cr * 2.4, cr * 1.2);
      ctx.restore();
    }

    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    raf = live || drops.length || mist.length ? requestAnimationFrame(frame) : 0;
  };

  const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  resize();
  new ResizeObserver(resize).observe(sec);
  // only animate while the section is on screen; first spray shortly after it appears
  new IntersectionObserver((entries) => {
    const was = live; live = entries[0].isIntersecting;
    if (live && !was) { start = performance.now() - PERIOD + 0.35; go(); }
  }, { threshold: 0.25 }).observe(sec);
}

/* ---------- 6. Scroll effects for browsers without animation-timeline ---------- */
function initScrollFallback() {
  if (window.CSS && CSS.supports('animation-timeline', 'view()')) return; // the CSS handles it
  if (!Element.prototype.getAnimations) return; // very old browser: content just stays visible
  document.documentElement.classList.add('scroll-js');

  // position in the page, ignoring transforms
  const pageTop = (el) => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const hero = document.querySelector('.hero'), story = document.querySelector('.story');

  // seen = how many px of the section have scrolled into view from the bottom
  const rules = [
    ['.sp',                    () => hero,  (seen, h, vh) => 1 - (h + vh - seen) / Math.min(h, vh)],
    ['.rv',                    (el) => el,  (seen, h, vh) => seen / (vh * 0.25)],
    ['.zm',                    (el) => el,  (seen, h, vh) => seen / Math.max(h, vh)],
    ['.settle',                (el) => el,  (seen, h, vh) => seen / ((h + vh) * 0.45)],
    ['.wheel, .medal-holder',  () => story, (seen, h, vh) => seen / (h + vh)],
  ];

  const items = [];
  rules.forEach(([selector, subjectOf, progress]) => {
    document.querySelectorAll(selector).forEach((el) => {
      const anim = el.getAnimations().find((x) => x.animationName);
      if (anim) items.push({ anim, subject: subjectOf(el), progress, last: -1 });
    });
  });

  let vh = 0;
  const update = () => {
    items.forEach((it) => {
      const p = clamp(it.progress(window.scrollY + vh - it.top, it.height, vh));
      if (p !== it.last) { it.last = p; it.anim.currentTime = p * 1000; }
    });
  };
  const measure = () => {
    vh = window.innerHeight;
    const seen = new Map();
    items.forEach((it) => {
      if (!seen.has(it.subject)) seen.set(it.subject, [pageTop(it.subject), it.subject.offsetHeight]);
      [it.top, it.height] = seen.get(it.subject);
    });
    update();
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  measure();
}

/* ---------- start ---------- */
buildShards();
buildShelf();
initShop();
initShowcase();
initSpray();
initScrollFallback();
