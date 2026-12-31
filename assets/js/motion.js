/* ═══════════════════════════════════════════════════════════════
   CV. KENCANA ADHI SAKA — FULL REFERENCE MOTION & 3D ENGINE
   Faithful to Titian Safa + Loudcloth + Gapura® Bali:
   - Lenis smooth scroll synced with GSAP ScrollTrigger
   - SplitText line-mask & word-opacity scrub reveals
   - Curtain photo reveal ([data-open])
   - Sticky stacking folder scale + dim ([data-folders])
   - Arched 5-card scroll-scrubbed wash + notch pop ([data-plates])
   - Horizontal scroll-progress timeline ([data-steps])
   - Cursor-following golden blueprint shimmer ([data-kilau])
   - Scroll-driven 3D <model-viewer> orbit rotation (data-putar)
   - Infinite GSAP marquee with hover pause ([data-marquee])
   - Animated FAQ rule draw ([data-rules]) & Giant Wordmark char reveal
═══════════════════════════════════════════════════════════════ */

window.initKencanaMotion = function () {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  // 1. Folder index & tab offset vars + height tracking
  document.querySelectorAll('[data-folders]').forEach(box => {
    const items = [...box.querySelectorAll('.folder')];
    const n = items.length;
    items.forEach((f, i) => {
      f.style.setProperty('--i', i);
      f.style.setProperty('--p', n > 1 ? (i / (n - 1)).toFixed(3) : 0);
    });
    const measure = () => items.forEach(f => f.style.setProperty('--h', f.offsetHeight + 'px'));
    measure();
    if (window.ResizeObserver) new ResizeObserver(measure).observe(box);
  });

  // 2. Arched plates geometry + tab-l / tab-r assignment
  document.querySelectorAll('[data-plates]').forEach(list => {
    const items = [...list.children];
    const c = (items.length - 1) / 2;
    items.forEach((li, i) => {
      li.style.setProperty('--arch', c ? (1 - Math.abs(i - c) / c).toFixed(3) : 0);
      const card = li.querySelector('.plate__card');
      if (card && c && i !== c) card.classList.add(i < c ? 'tab-l' : 'tab-r');
    });
  });

  // 3. Pixel-accurate 1:1 cursor-following shimmer light + click ripple on dark 3D stage ([data-kilau])
  document.querySelectorAll('[data-kilau]').forEach(panel => {
    const grid = panel.querySelector('.blueprint-bg');
    const glow = grid && grid.querySelector('i');
    if (!grid || !glow) return;
    if (!isTouch) {
      panel.addEventListener('pointermove', e => {
        const r = grid.getBoundingClientRect();
        const px = (e.clientX - r.left).toFixed(1);
        const py = (e.clientY - r.top).toFixed(1);
        grid.classList.add('is-ikut');
        glow.style.translate = `${px}px ${py}px`;
      });
      panel.addEventListener('pointerleave', () => grid.classList.remove('is-ikut'));
    }
    if (!reduced) {
      panel.addEventListener('pointerdown', e => {
        const r = grid.getBoundingClientRect();
        const b = document.createElement('b');
        b.style.left = `${(e.clientX - r.left).toFixed(1)}px`;
        b.style.top = `${(e.clientY - r.top).toFixed(1)}px`;
        grid.appendChild(b);
        b.addEventListener('animationend', () => b.remove());
      });
    }
  });

  // 3B. 3D Miniature Construction Companions (Peeking Excavator, Timeline Roller, Interactive FAQ Mascot)
  const intipList = [...document.querySelectorAll('.intip')];
  if (intipList.length) {
    const ioIntip = new IntersectionObserver(entries => {
      entries.forEach(en => en.target.classList.toggle('is-muncul', en.isIntersecting));
    }, { rootMargin: '0px 0px -10% 0px' });
    intipList.forEach(el => ioIntip.observe(el));
    if (!isTouch) {
      window.addEventListener('pointermove', e => {
        intipList.forEach(el => {
          if (!el.classList.contains('is-muncul')) return;
          const r = el.getBoundingClientRect();
          const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 360));
          el.style.setProperty('--tilt', `${(dx * 5.5).toFixed(2)}deg`);
        });
      }, { passive: true });
    }
  }

  const roller = document.querySelector('.alat-jalan');
  if (roller && !reduced) {
    let stopTimer;
    window.addEventListener('scroll', () => {
      roller.classList.add('is-jalan');
      clearTimeout(stopTimer);
      stopTimer = setTimeout(() => roller.classList.remove('is-jalan'), 240);
    }, { passive: true });
  }

  const faqMascot = document.getElementById('faq-mascot');
  const faqBubble = document.getElementById('faq-bubble');
  if (faqMascot && faqBubble) {
    const tips = [
      'Tanya dulu saja — konsultasi awal & cek soil test gratis!',
      'HSPD kami mereduksi getaran hingga 90%, aman di area padat.',
      'Armada flatbed kami siap kirim Square Pile K-500 ke seluruh Pulau Jawa.',
      'Setiap titik pancang tercatat lengkap di Pile Driving Record.'
    ];
    let tipIdx = 0;
    faqMascot.addEventListener('click', () => {
      tipIdx = (tipIdx + 1) % tips.length;
      faqBubble.textContent = tips[tipIdx];
      [faqMascot, faqBubble].forEach(el => {
        el.classList.remove('is-goyang');
        void el.offsetWidth;
        el.classList.add('is-goyang');
      });
    });
  }

  // 4. Scroll-driven 3D <model-viewer> mounting & orbit rotation (Titian Safa engine)
  const slots = [...document.querySelectorAll('.tiga[data-model]')];
  const mount3D = el => {
    if (el.dataset.mounted) return;
    el.dataset.mounted = '1';
    const mv = document.createElement('model-viewer');
    mv.setAttribute('src', el.dataset.model);
    mv.setAttribute('alt', el.dataset.alt || 'Model 3D CV. Kencana Adhi Saka');
    mv.setAttribute('camera-orbit', el.dataset.orbit || '-28deg 78deg 108%');
    mv.setAttribute('camera-controls', '');
    mv.setAttribute('disable-zoom', '');
    mv.setAttribute('disable-pan', '');
    mv.setAttribute('disable-tap', '');
    mv.setAttribute('interpolation-decay', '120');
    mv.setAttribute('min-camera-orbit', 'auto 48deg auto');
    mv.setAttribute('max-camera-orbit', 'auto 98deg auto');
    mv.setAttribute('shadow-intensity', el.dataset.bayang || '0.75');
    mv.setAttribute('exposure', el.dataset.cahaya || '1.08');
    mv.setAttribute('touch-action', 'pan-y');
    mv.setAttribute('loading', 'eager');
    mv.addEventListener('load', () => {
      el.classList.add('is-3d');
      updateScrollOrbit();
    }, { once: true });
    mv.addEventListener('camera-change', e => {
      if (e.detail && e.detail.source === 'user-interaction') {
        el.dataset.dipegang = '1';
        document.querySelectorAll('.hint-3d').forEach(h => h.classList.add('is-hidden'));
      }
    });
    el.appendChild(mv);
  };

  const updateScrollOrbit = () => {
    if (reduced) return;
    const H = window.innerHeight;
    for (const el of slots) {
      if (el.dataset.dipegang || !el.dataset.putar) continue;
      const r = el.getBoundingClientRect();
      if (r.bottom < -120 || r.top > H + 120) continue;
      const p = (H - r.top) / (H + r.height);
      const mv = el.querySelector('model-viewer');
      if (!el.classList.contains('is-3d') || !mv) {
        const img = el.firstElementChild;
        if (img) img.style.transform = `translateY(${((.5 - p) * 20).toFixed(1)}px) rotate(${((p - .5) * 6).toFixed(2)}deg)`;
        continue;
      }
      const parts = (el.dataset.orbit || '-28deg 78deg 108%').split(' ');
      const baseTheta = parseFloat(parts[0]) || -28;
      const span = parseFloat(el.dataset.putar) || 48;
      mv.cameraOrbit = `${(baseTheta + (p - 0.5) * span).toFixed(1)}deg ${parts.slice(1).join(' ')}`;
    }
  };

  if (slots.length) {
    const io3d = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          mount3D(en.target);
          io3d.unobserve(en.target);
        }
      });
    }, { rootMargin: '260px 0px' });
    slots.forEach(s => io3d.observe(s));

    let rafOrbit = false;
    window.addEventListener('scroll', () => {
      if (!rafOrbit) {
        rafOrbit = true;
        requestAnimationFrame(() => { rafOrbit = false; updateScrollOrbit(); });
      }
    }, { passive: true });
    updateScrollOrbit();
  }

  // Expose mount3D for stage switching
  window.kencanaMount3D = mount3D;

  // 5. GSAP + ScrollTrigger + SplitText + Lenis Choreography
  if (reduced || !window.gsap || !window.ScrollTrigger) return;
  root.classList.add('motion');
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Smooth anchor scrolling via Lenis
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || !lenis) return;
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = id === '#top' ? 0 : document.getElementById(id.slice(1));
    if (target === null) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: id === '#top' ? 0 : -88, duration: 1.3 });
  });

  const onEnter = (els, fn, margin = '0px 0px -8% 0px') => {
    if (!els.length) return;
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      fn(en.target);
    }), { rootMargin: margin });
    els.forEach(el => io.observe(el));
  };

  // A. Reveal & Stagger reveals
  const reveals = [...document.querySelectorAll('[data-reveal]')];
  reveals.forEach(el => {
    if (el.dataset.reveal === 'stagger') [...el.children].forEach((k, i) => k.style.setProperty('--d', i));
  });
  root.classList.add('rv');
  onEnter(reveals, el => el.classList.add('is-in'));

  // B. Curtain photo reveal ([data-open])
  const opens = [...document.querySelectorAll('[data-open]')];
  opens.forEach(el => gsap.set(el, { clipPath: 'inset(100% 0% 0% 0%)' }));
  onEnter(opens, el => {
    gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'power4.inOut', clearProps: 'clipPath' });
    const img = el.querySelector('img');
    if (img) gsap.fromTo(img, { scale: 1.16 }, { scale: 1, duration: 1.5, ease: 'power3.out', clearProps: 'transform' });
  });

  // C. Stabilo highlight sweep ([data-mark])
  const marks = [...document.querySelectorAll('[data-mark]')];
  marks.forEach(el => gsap.set(el, { backgroundSize: '0% 44%' }));
  onEnter(marks, el => gsap.to(el, { backgroundSize: '100% 44%', duration: 0.9, delay: 0.2, ease: 'power2.inOut' }), '0px 0px -15% 0px');

  // D. Sticky stacking folders scale + dim ([data-folders])
  document.querySelectorAll('[data-folders]').forEach(box => {
    const items = [...box.querySelectorAll('.folder')];
    items.forEach((f, i) => {
      if (i === items.length - 1) return;
      const inner = f.querySelector('.folder__in') || f;
      const next = items[i + 1];
      gsap.fromTo(inner, { scale: 1, '--dim': 0 }, {
        scale: 0.94,
        '--dim': 0.32,
        ease: 'none',
        scrollTrigger: {
          trigger: next,
          start: 'top 85%',
          end: 'top 18%',
          scrub: 0.4
        }
      });
    });
  });

  // E. Arched 5-card scroll-scrubbed wash curtain + tab notch pop ([data-plates])
  document.querySelectorAll('[data-plates]').forEach(list => {
    const items = [...list.children];
    const c = (items.length - 1) / 2;
    const add = (li, tl, at) => {
      const card = li.querySelector('.plate__card');
      const wash = li.querySelector('.plate__wash');
      const cap = li.querySelector('.plate__cap');
      if (!card || !wash) return;
      const img = card.querySelector('img');
      const end = () => 'inset(' + (cap ? (cap.offsetTop / card.offsetHeight * 100).toFixed(2) : 100) + '% 0% 0% 0%)';
      tl.fromTo(wash, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: end, duration: 1, ease: 'power2.inOut' }, at);
      tl.fromTo(card, { '--t': '0px' }, { '--t': '24px', duration: 0.45, ease: 'back.out(3)' }, at + 0.55);
      if (img) tl.fromTo(img, { scale: 1.16 }, { scale: 1, duration: 1.1, ease: 'power1.out' }, at);
    };
    gsap.matchMedia().add({ wide: '(min-width: 821px)', narrow: '(max-width: 820px)' }, ctx => {
      if (ctx.conditions.wide) {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: list, start: 'top 84%', end: 'bottom 42%', scrub: 0.5, invalidateOnRefresh: true }
        });
        items.forEach((li, i) => add(li, tl, c ? (1 - Math.abs(i - c) / c) * 0.65 : 0));
      } else {
        items.forEach(li => add(li, gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: li, start: 'top 88%', end: 'top 32%', scrub: 0.5, invalidateOnRefresh: true }
        }), 0));
      }
    });
  });

  // F. Horizontal scroll-progress timeline ([data-steps])
  document.querySelectorAll('[data-steps]').forEach(list => {
    const steps = [...list.querySelectorAll('.step')];
    let marksPos = [];
    gsap.matchMedia().add({ wide: '(min-width: 761px)', narrow: '(max-width: 760px)' }, ctx => {
      const down = ctx.conditions.narrow;
      const measure = () => {
        const r = list.getBoundingClientRect();
        marksPos = steps.map(s => {
          const b = s.getBoundingClientRect();
          return down ? (b.top - r.top) / r.height : (b.left - r.left) / r.width;
        });
      };
      gsap.fromTo(list, { '--prog': 0 }, {
        '--prog': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: list,
          start: down ? 'top 76%' : 'top 82%',
          end: down ? 'bottom 60%' : 'top 36%',
          scrub: 0.4,
          onRefresh: measure,
          onUpdate: self => steps.forEach((s, i) => s.classList.toggle('is-on', self.progress >= (marksPos[i] || 0) - 0.001))
        }
      });
    });
  });

  // G. Word-by-word scroll opacity scrub ([data-words])
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  if (window.SplitText) {
    fontsReady.then(() => {
      document.querySelectorAll('[data-split]').forEach(el => {
        const sp = SplitText.create(el, { type: 'lines', mask: 'lines' });
        gsap.set(sp.lines, { yPercent: 110 });
        onEnter([el], () => gsap.to(sp.lines, { yPercent: 0, duration: 1.05, ease: 'power4.out', stagger: 0.08 }));
      });
      document.querySelectorAll('[data-words]').forEach(quote => {
        SplitText.create(quote, {
          type: 'words',
          autoSplit: true,
          onSplit: self => gsap.fromTo(self.words, { opacity: 0.16 }, {
            opacity: 1,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: { trigger: quote, start: 'top 82%', end: 'bottom 52%', scrub: true }
          })
        });
      });
      document.querySelectorAll('[data-wordmark]').forEach(mark => {
        const sp = SplitText.create(mark, { type: 'chars', mask: 'chars' });
        gsap.from(sp.chars, {
          yPercent: 100,
          ease: 'none',
          stagger: 0.05,
          scrollTrigger: { trigger: mark, start: 'top bottom', end: 'bottom 84%', scrub: true }
        });
      });
    });
  }

  // H. FAQ animated rule draw ([data-rules])
  document.querySelectorAll('[data-rules]').forEach(list => {
    const rows = [...list.querySelectorAll('.qa')];
    rows.forEach(r => gsap.set(r, { '--rule': 0 }));
    gsap.fromTo(rows, { '--rule': 0 }, {
      '--rule': 1,
      ease: 'none',
      stagger: 0.12,
      scrollTrigger: { trigger: list, start: 'top 86%', end: 'bottom 70%', scrub: 0.5 }
    });
  });

  // I. Infinite GSAP Marquee ([data-marquee])
  document.querySelectorAll('[data-marquee]').forEach(row => {
    const track = row.firstElementChild;
    if (!track || !track.children.length) return;
    const orig = [...track.children];
    [1, 2].forEach(() => orig.forEach(li => {
      const c = li.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      track.appendChild(c);
    }));
    const tween = gsap.to(track, { xPercent: -50, ease: 'none', repeat: -1, duration: Math.max(22, track.scrollWidth / 65), paused: true });
    let over = false, seen = false;
    const sync = () => seen && !over ? tween.resume() : tween.pause();
    row.addEventListener('mouseenter', () => { over = true; sync(); });
    row.addEventListener('mouseleave', () => { over = false; sync(); });
    ScrollTrigger.create({ trigger: row, start: 'top bottom', end: 'bottom top', onToggle: s => { seen = s.isActive; sync(); } });
  });
};
