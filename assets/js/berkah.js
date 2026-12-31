/* ═══════════════════════════════════════════════════════════════
   CV. KENCANA ADHI SAKA — 2D ANIMATED ENGINEERING ASSETS OVERLAY
   Inspired by Titian Safa's .berkah canvas engine:
   - Survey Drone (Quadcopter + spinning rotors + laser scan ribbon + gold survey sparks)
     gliding gracefully across #tentang, #alur-kerja, and #referensi-proyek
   - Precast Flatbed Trailer Truck carrying K-500 Square Pile (spinning wheels + flashing
     amber beacon + golden blueprint trail) cruising across #layanan-kami, #timeline, #footer
   - Orbital Blueprint Spark circling the 3D Precast Stage (#produk-3d) in 3D ellipse
   Respects prefers-reduced-motion automatically.
═══════════════════════════════════════════════════════════════ */

(function initKencana2DFleet() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.querySelector('canvas.berkah');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isMobile = () => window.matchMedia('(max-width: 760px)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);
  const TAU = Math.PI * 2;

  let W = 0, H = 0;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Pre-rendered glow & blueprint crosshair spark stamps
  const makeStamp = (size, draw) => {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    draw(c.getContext('2d'), size / 2);
    return c;
  };
  const glowStamp = makeStamp(48, (g, r) => {
    const gr = g.createRadialGradient(r, r, 0, r, r, r);
    gr.addColorStop(0, 'rgba(255, 246, 214, 1)');
    gr.addColorStop(0.28, 'rgba(242, 182, 61, 0.92)');
    gr.addColorStop(0.6, 'rgba(232, 86, 42, 0.28)');
    gr.addColorStop(1, 'rgba(232, 86, 42, 0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 48, 48);
  });
  const hexSpark = makeStamp(40, (g, r) => {
    g.fillStyle = '#f2b63d';
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const px = r + Math.cos(a) * r * 0.68;
      const py = r + Math.sin(a) * r * 0.68;
      i ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    g.closePath();
    g.fill();
  });

  const sparks = [];
  const active = [];

  function emitSpark(x, y, dir, strength = 1) {
    if (sparks.length > (isMobile() ? 90 : 220)) return;
    sparks.push({
      x: x + rand(-6, 6),
      y: y + rand(-6, 6),
      vx: -dir * rand(10, 38) * strength,
      vy: rand(-14, 14),
      born: performance.now(),
      life: rand(900, 2100),
      size: rand(6, 15),
      hex: Math.random() > 0.65,
      rot: rand(0, TAU),
      vrot: rand(-2, 2)
    });
  }

  /* ─── VECTOR 2D ASSET #1: SURVEY DRONE (QUADCOPTER + SPINNING ROTORS + LASER SCANNER) ─── */
  function drawDrone(x, y, scale, angle, dir, now) {
    ctx.save();
    ctx.translate(x, y);
    if (dir < 0) ctx.scale(-1, 1);
    ctx.rotate(angle * 0.45);
    ctx.scale(scale, scale);

    // Subtle downward golden LiDAR survey cone
    const scanGrad = ctx.createLinearGradient(0, 8, 0, 72);
    scanGrad.addColorStop(0, 'rgba(242, 182, 61, 0.32)');
    scanGrad.addColorStop(1, 'rgba(242, 182, 61, 0)');
    ctx.fillStyle = scanGrad;
    ctx.beginPath();
    ctx.moveTo(-6, 10);
    ctx.lineTo(6, 10);
    ctx.lineTo(34, 72);
    ctx.lineTo(-34, 72);
    ctx.closePath();
    ctx.fill();

    // Landing skids
    ctx.strokeStyle = '#1c2226';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, 14); ctx.lineTo(20, 14);
    ctx.moveTo(-14, 6); ctx.lineTo(-17, 14);
    ctx.moveTo(14, 6); ctx.lineTo(17, 14);
    ctx.stroke();

    // Carbon arms
    ctx.strokeStyle = '#14181a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-36, -6); ctx.lineTo(36, -6);
    ctx.stroke();

    // Central drone body (Signal Orange + Slate)
    ctx.fillStyle = '#14181a';
    ctx.beginPath();
    ctx.roundRect(-20, -11, 40, 15, 7);
    ctx.fill();

    ctx.fillStyle = '#e8562a';
    ctx.beginPath();
    ctx.roundRect(-14, -14, 28, 8, 4);
    ctx.fill();

    // LiDAR gimbal camera pod
    ctx.fillStyle = '#f2b63d';
    ctx.beginPath();
    ctx.arc(4, 7, 5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#14181a';
    ctx.beginPath();
    ctx.arc(5.5, 7, 2.2, 0, TAU);
    ctx.fill();

    // Spinning rotor blurs
    const blurW = 18 + Math.sin(now * 0.055) * 4;
    [-34, 34].forEach((rx, idx) => {
      ctx.fillStyle = '#2b3238';
      ctx.fillRect(rx - 3, -12, 6, 7);
      ctx.fillStyle = 'rgba(242, 182, 61, 0.72)';
      ctx.beginPath();
      ctx.ellipse(rx, -13, blurW, 2.2, 0, 0, TAU);
      ctx.fill();
      // Navigation LED
      const blink = Math.sin(now * 0.012 + idx * Math.PI) > 0;
      ctx.fillStyle = idx === 1 ? (blink ? '#4ade80' : '#166534') : (blink ? '#e8562a' : '#7c2d12');
      ctx.beginPath();
      ctx.arc(rx, -4, 2.8, 0, TAU);
      ctx.fill();
    });

    ctx.restore();
  }

  /* ─── VECTOR 2D ASSET #2: FLATBED TRAILER TRUCK CARRYING K-500 SQUARE PILE ─── */
  function drawFlatbedTruck(x, y, scale, angle, dir, now) {
    ctx.save();
    ctx.translate(x, y);
    if (dir < 0) ctx.scale(-1, 1);
    ctx.rotate(angle * 0.3);
    ctx.scale(scale, scale);

    // Subtle ground shadow
    ctx.fillStyle = 'rgba(17, 18, 17, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 18, 74, 5, 0, 0, TAU);
    ctx.fill();

    // Concrete K-500 Square Pile cargo on flatbed
    ctx.fillStyle = '#e7e4dc';
    ctx.strokeStyle = '#9e998e';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(-64, -14, 92, 13, 2);
    ctx.fill();
    ctx.stroke();

    // Red Kencana identification band + steel pile shoe on cargo
    ctx.fillStyle = '#e8562a';
    ctx.fillRect(-48, -14, 12, 13);
    ctx.fillStyle = '#475569';
    ctx.fillRect(24, -14, 4, 13);

    // Tie-down safety straps
    ctx.fillStyle = '#f2b63d';
    ctx.fillRect(-32, -15, 3, 16);
    ctx.fillRect(4, -15, 3, 16);

    // Heavy flatbed chassis beam
    ctx.fillStyle = '#1c2226';
    ctx.beginPath();
    ctx.roundRect(-68, -1, 102, 10, 3);
    ctx.fill();

    // Truck Cab (Signal Orange & Dark Glass)
    ctx.fillStyle = '#e8562a';
    ctx.beginPath();
    ctx.moveTo(36, 9);
    ctx.lineTo(36, -24);
    ctx.lineTo(58, -24);
    ctx.lineTo(68, -8);
    ctx.lineTo(68, 9);
    ctx.closePath();
    ctx.fill();

    // Windshield
    ctx.fillStyle = '#14181a';
    ctx.beginPath();
    ctx.moveTo(46, -20);
    ctx.lineTo(56, -20);
    ctx.lineTo(64, -8);
    ctx.lineTo(46, -8);
    ctx.closePath();
    ctx.fill();

    // Amber safety beacon pulsing on roof
    const pulse = 0.55 + 0.45 * Math.sin(now * 0.015);
    ctx.fillStyle = `rgba(242, 182, 61, ${pulse * 0.45})`;
    ctx.beginPath();
    ctx.arc(46, -28, 12, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#f2b63d';
    ctx.beginPath();
    ctx.roundRect(43, -29, 6, 5, 2);
    ctx.fill();

    // Spinning heavy-duty wheels (bottom touches y = +19.5 exactly!)
    const wheelRot = (now * 0.012) % TAU;
    [-54, -36, 16, 54].forEach(wx => {
      ctx.save();
      ctx.translate(wx, 11);
      ctx.fillStyle = '#111211';
      ctx.beginPath();
      ctx.arc(0, 0, 8.5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#f2b63d';
      ctx.beginPath();
      ctx.arc(0, 0, 3.6, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#111211';
      ctx.lineWidth = 1.4;
      ctx.rotate(wheelRot);
      ctx.beginPath();
      ctx.moveTo(-3.5, 0); ctx.lineTo(3.5, 0);
      ctx.moveTo(0, -3.5); ctx.lineTo(0, 3.5);
      ctx.stroke();
      ctx.restore();
    });

    ctx.restore();
  }

  /* ─── VECTOR 2D ASSET #3: GROUNDED CONCRETE MIXER TRUCK (TRUK MOLEN, WHEELS FLUSH AT y = +19.5) ─── */
  function drawMixerTruck(x, y, scale, angle, dir, now) {
    ctx.save();
    ctx.translate(x, y);
    if (dir < 0) ctx.scale(-1, 1);
    ctx.rotate(angle * 0.25);
    ctx.scale(scale, scale);

    // Contact shadow right on the footer top line
    ctx.fillStyle = 'rgba(17, 18, 17, 0.20)';
    ctx.beginPath();
    ctx.ellipse(0, 19.5, 58, 3.5, 0, 0, TAU);
    ctx.fill();

    // Heavy chassis beam
    ctx.fillStyle = '#1c2226';
    ctx.beginPath();
    ctx.roundRect(-52, 0, 102, 10, 3);
    ctx.fill();

    // Angled concrete mixer drum with animated rotation stripe
    ctx.save();
    ctx.translate(-16, -15);
    ctx.rotate(-0.18);
    ctx.fillStyle = '#edeae2';
    ctx.strokeStyle = '#a8a296';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-32, -9);
    ctx.lineTo(-10, -18);
    ctx.lineTo(22, -16);
    ctx.lineTo(34, -6);
    ctx.lineTo(34, 8);
    ctx.lineTo(20, 15);
    ctx.lineTo(-12, 15);
    ctx.lineTo(-32, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Animated rotating Maroon + Orange stripes on drum
    const shift = ((now * 0.018) % 16) - 8;
    ctx.fillStyle = '#7a1e24';
    ctx.fillRect(-6 + shift * 0.35, -17, 10, 32);
    ctx.fillStyle = '#e8562a';
    ctx.fillRect(6 + shift * 0.35, -16, 6, 31);
    ctx.restore();

    // Rear concrete hopper
    ctx.fillStyle = '#2b3136';
    ctx.fillRect(-52, -26, 9, 26);

    // Cab (Kencana Maroon + Orange trim + dark windshield)
    ctx.fillStyle = '#7a1e24';
    ctx.beginPath();
    ctx.moveTo(22, 10);
    ctx.lineTo(22, -24);
    ctx.lineTo(44, -24);
    ctx.lineTo(54, -8);
    ctx.lineTo(54, 10);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#e8562a';
    ctx.fillRect(22, -4, 32, 5);

    ctx.fillStyle = '#14181a';
    ctx.beginPath();
    ctx.moveTo(32, -20);
    ctx.lineTo(42, -20);
    ctx.lineTo(50, -9);
    ctx.lineTo(32, -9);
    ctx.closePath();
    ctx.fill();

    // Pulsing amber beacon
    const pulse = 0.55 + 0.45 * Math.sin(now * 0.016 + 1.2);
    ctx.fillStyle = `rgba(242, 182, 61, ${pulse * 0.45})`;
    ctx.beginPath();
    ctx.arc(32, -28, 11, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#f2b63d';
    ctx.beginPath();
    ctx.roundRect(29, -29, 6, 5, 2);
    ctx.fill();

    // Spinning wheels flush at y = +19.5
    const wheelRot = (now * 0.013) % TAU;
    [-38, -20, 38].forEach(wx => {
      ctx.save();
      ctx.translate(wx, 11);
      ctx.fillStyle = '#111211';
      ctx.beginPath();
      ctx.arc(0, 0, 8.5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#f2b63d';
      ctx.beginPath();
      ctx.arc(0, 0, 3.6, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#111211';
      ctx.lineWidth = 1.4;
      ctx.rotate(wheelRot);
      ctx.beginPath();
      ctx.moveTo(-3.5, 0); ctx.lineTo(3.5, 0);
      ctx.moveTo(0, -3.5); ctx.lineTo(0, 3.5);
      ctx.stroke();
      ctx.restore();
    });

    ctx.restore();
  }

  /* ─── VECTOR 2D ASSET #4: GROUNDED COMPACTOR ROLLER (DRUM & TIRE FLUSH AT y = +19.5) ─── */
  function drawRoller(x, y, scale, angle, dir, now) {
    ctx.save();
    ctx.translate(x, y);
    if (dir < 0) ctx.scale(-1, 1);
    ctx.rotate(angle * 0.25);
    ctx.scale(scale, scale);

    // Contact shadow
    ctx.fillStyle = 'rgba(17, 18, 17, 0.20)';
    ctx.beginPath();
    ctx.ellipse(0, 19.5, 42, 3.2, 0, 0, TAU);
    ctx.fill();

    // Engine body (Safety Gold + Maroon stripe)
    ctx.fillStyle = '#f2b63d';
    ctx.beginPath();
    ctx.roundRect(-34, -12, 42, 19, 4);
    ctx.fill();
    ctx.fillStyle = '#7a1e24';
    ctx.fillRect(-34, -3, 42, 4);

    // ROPS canopy frame
    ctx.strokeStyle = '#1c2226';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-26, -12); ctx.lineTo(-26, -34);
    ctx.moveTo(-2, -12); ctx.lineTo(-2, -34);
    ctx.moveTo(-30, -34); ctx.lineTo(4, -34);
    ctx.stroke();

    // Beacon
    const pulse = 0.55 + 0.45 * Math.sin(now * 0.017 + 2.4);
    ctx.fillStyle = `rgba(232, 86, 42, ${pulse * 0.45})`;
    ctx.beginPath();
    ctx.arc(-14, -38, 10, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#e8562a';
    ctx.beginPath();
    ctx.roundRect(-17, -39, 6, 5, 2);
    ctx.fill();

    // Front drum yoke
    ctx.fillStyle = '#1c2226';
    ctx.fillRect(4, -3, 22, 8);

    // Heavy front steel compactor drum (flush at y = +19.5)
    const wheelRot = (now * 0.013) % TAU;
    ctx.save();
    ctx.translate(24, 7.5);
    ctx.fillStyle = '#525860';
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#2a2f34';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#e8562a';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#111211';
    ctx.lineWidth = 1.4;
    ctx.rotate(wheelRot);
    ctx.beginPath();
    ctx.moveTo(-4, 0); ctx.lineTo(4, 0);
    ctx.stroke();
    ctx.restore();

    // Rear tire (flush at y = +19.5)
    ctx.save();
    ctx.translate(-22, 10);
    ctx.fillStyle = '#111211';
    ctx.beginPath();
    ctx.arc(0, 0, 9.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#e8562a';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#111211';
    ctx.lineWidth = 1.4;
    ctx.rotate(wheelRot);
    ctx.beginPath();
    ctx.moveTo(-4, 0); ctx.lineTo(4, 0);
    ctx.moveTo(0, -4); ctx.lineTo(0, 4);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  /* ─── GOLDEN LIGHT RIBBON TRAIL (Titian Safa .pita equivalent) ─── */
  function drawRibbon(trail, width, now) {
    if (trail.length < 4) return;
    const n = trail.length;
    const A = trail[n - 1], Z = trail[0];
    const life = 2200;
    const topPts = [], botPts = [];
    for (let i = 0; i < n; i++) {
      const p = trail[i];
      const q = trail[Math.min(n - 1, i + 1)];
      const o = trail[Math.max(0, i - 1)];
      const dx = q[0] - o[0], dy = q[1] - o[1];
      const len = Math.hypot(dx, dy) || 1;
      const u = Math.min(1, (now - p[2]) / life);
      const w = width * Math.pow(1 - u, 1.35) * Math.min(1, u * 12 + 0.2);
      const nx = -dy / len, ny = dx / len;
      const sx = p[0], sy = p[1] - window.scrollY;
      topPts.push(sx + nx * w, sy + ny * w);
      botPts.push(sx - nx * w, sy - ny * w);
    }
    const g = ctx.createLinearGradient(A[0], A[1] - window.scrollY, Z[0], Z[1] - window.scrollY);
    g.addColorStop(0, 'rgba(255, 240, 195, 0)');
    g.addColorStop(0.08, 'rgba(242, 182, 61, 0.78)');
    g.addColorStop(0.48, 'rgba(232, 86, 42, 0.34)');
    g.addColorStop(1, 'rgba(232, 86, 42, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(topPts[0], topPts[1]);
    for (let i = 2; i < topPts.length; i += 2) ctx.lineTo(topPts[i], topPts[i + 1]);
    for (let i = botPts.length - 2; i >= 0; i -= 2) ctx.lineTo(botPts[i], botPts[i + 1]);
    ctx.closePath();
    ctx.fill();
  }

  /* ─── SECTION ROUTES ACROSS THE WEBSITE (Generous spacing on mobile so vehicles never crowd!) ─── */
  const ROUTES = {
    '#tentang': [{ type: 'drone', dir: 1, dur: 9600, path: (s, L) => [-0.14 * L + s * 1.28 * L, 54 - Math.sin(s * Math.PI) * 32], scale: 0.92 }],
    '#projects-hero': [{ type: 'drone', dir: 1, dur: 9400, path: (s, L) => [-0.14 * L + s * 1.28 * L, 36 - Math.sin(s * Math.PI) * 24], scale: 0.92 }],
    '#layanan-kami': [{ type: 'truck', dir: -1, dur: 11400, path: (s, L) => [-0.16 * L + s * 1.32 * L, 34], scale: 0.92 }],
    '#produk-3d': [{ type: 'orbit', dir: 1, dur: 18000 }],
    '#alur-kerja': [{ type: 'drone', dir: 1, dur: 9200, path: (s, L) => [-0.16 * L + s * 1.32 * L, 48 + Math.sin(s * Math.PI * 1.5) * 28], scale: 1.0 }],
    '#referensi-proyek': [{ type: 'drone', dir: -1, dur: 10200, path: (s, L) => [-0.14 * L + s * 1.28 * L, 42 - Math.sin(s * Math.PI) * 24], scale: 0.88 }],
    // Grounded 3-vehicle convoy driving flush right on top edge of footer.foot (wide gap on mobile!)
    'footer.foot': [
      { type: 'roller', dir: 1, dur: 13500, delay: 0,    mobDelay: 0,    path: (s, L) => [-0.16 * L + s * 1.32 * L, -19.5 * (isMobile() ? 0.58 : 1)], scale: 0.96 },
      { type: 'mixer',  dir: 1, dur: 13500, delay: 1650, mobDelay: 3800, path: (s, L) => [-0.16 * L + s * 1.32 * L, -19.5 * (isMobile() ? 0.58 : 1)], scale: 0.98 },
      { type: 'truck',  dir: 1, dur: 13500, delay: 3600, mobDelay: 7900, path: (s, L) => [-0.16 * L + s * 1.32 * L, -19.5 * (isMobile() ? 0.58 : 1)], scale: 0.98 }
    ]
  };

  const zones = Object.entries(ROUTES)
    .map(([sel, routes]) => ({
      el: document.querySelector(sel),
      routes: routes.map(r => ({ ...r, readyAt: 0 })),
      visible: false
    }))
    .filter(z => z.el);

  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      const z = zones.find(item => item.el === en.target);
      if (z) z.visible = en.isIntersecting;
    });
  }, { rootMargin: '80px 0px 80px 0px' });
  zones.forEach(z => io.observe(z.el));

  let lastT = performance.now();
  let wasDrawn = false;
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    // Spawn scheduled routes for visible sections
    for (const z of zones) {
      if (!z.visible) continue;
      for (const r of z.routes) {
        if (now > r.readyAt) {
          const rect = z.el.getBoundingClientRect();
          const mob = isMobile();
          const dly = mob && r.mobDelay != null ? r.mobDelay : (r.delay || 0);
          const dur = mob && r.type !== 'orbit' ? Math.round(r.dur * 0.85) : r.dur;
          active.push({
            ...r,
            dur,
            z,
            t0: now + dly,
            baseY: rect.top + window.scrollY,
            L: rect.width,
            trail: []
          });
          const cooldown = r.type === 'orbit' ? -200 : (mob ? 7200 : 3200);
          r.readyAt = now + dly + dur + cooldown;
        }
      }
    }

    // Idle skip: don't clear/repaint full-screen 2D canvas while user is inside the 3D Hero!
    if (active.length === 0 && sparks.length === 0) {
      if (wasDrawn) { ctx.clearRect(0, 0, W, H); wasDrawn = false; }
      return;
    }
    wasDrawn = true;
    ctx.clearRect(0, 0, W, H);

    // Update & render active flyers/cruisers
    for (let i = active.length - 1; i >= 0; i--) {
      const f = active[i];
      const s = (now - f.t0) / f.dur;
      if (s < 0) continue;
      const done = s > 1;

      if (!done) {
        let x, y;
        if (f.type === 'orbit') {
          const stageEl = document.getElementById('stage-3d');
          if (!stageEl) { active.splice(i, 1); continue; }
          const pr = stageEl.getBoundingClientRect();
          const a = -s * TAU * 2.5 + 1.1;
          f.behind = Math.sin(a) < -0.1;
          x = pr.left + pr.width * (0.5 + 0.44 * Math.cos(a));
          y = pr.top + window.scrollY + pr.height * (0.68 + 0.12 * Math.sin(a)) - Math.sin(s * 24) * 8;
          f.trail.push([x, y, now, f.behind]);
          if (!f.behind && Math.random() < dt * 26) emitSpark(x, y, Math.cos(a) > 0 ? 1 : -1, 0.6);
        } else {
          const [px, py] = f.path(s, f.L);
          x = f.dir < 0 ? f.L - px : px;
          y = f.baseY + py + (f.type === 'drone' ? Math.sin(now * 0.004) * 6 : 0);
          const vx = f.px == null ? f.dir : x - f.px;
          const vy = f.py == null ? 0 : y - f.py;
          f.ang = (f.ang || 0) + (Math.atan2(vy, Math.abs(vx) + 0.001) - (f.ang || 0)) * 0.1;
          f.px = x; f.py = y;
          const tailOffset = f.type === 'truck' ? 68 : f.type === 'mixer' ? 54 : f.type === 'roller' ? 36 : 34;
          f.trail.push([x - f.dir * tailOffset * (f.scale || 1), y + (f.type === 'drone' ? 0 : 8), now]);
          if (Math.random() < dt * (f.type === 'drone' ? 22 : 18)) {
            emitSpark(x - f.dir * tailOffset * (f.scale || 1), y + (f.type === 'drone' ? 0 : 10), f.dir, 0.85);
          }
        }
        f.x = x; f.y = y;
      }

      while (f.trail.length && now - f.trail[0][2] > 2200) f.trail.shift();
      if (done && !f.trail.length) { active.splice(i, 1); continue; }

      const screenY = f.y - window.scrollY;
      if (screenY < -240 || screenY > H + 240) continue;

      if (f.type === 'orbit') {
        const segs = [];
        let cur = [];
        for (const pt of f.trail) {
          if (pt[3]) { if (cur.length) { segs.push(cur); cur = []; } }
          else cur.push(pt);
        }
        if (cur.length) segs.push(cur);
        segs.forEach(seg => drawRibbon(seg, 6.5, now));
        if (!done && !f.behind) ctx.drawImage(glowStamp, f.x - 20, screenY - 20, 40, 40);
      } else {
        drawRibbon(f.trail, f.type === 'drone' ? 5.5 : 4.5, now);
        if (!done) {
          const sc = (f.scale || 1) * (isMobile() ? 0.58 : 1);
          if (f.type === 'drone') drawDrone(f.x, screenY, sc, f.ang || 0, f.dir, now);
          else if (f.type === 'mixer') drawMixerTruck(f.x, screenY, sc, f.ang || 0, f.dir, now);
          else if (f.type === 'roller') drawRoller(f.x, screenY, sc, f.ang || 0, f.dir, now);
          else drawFlatbedTruck(f.x, screenY, sc, f.ang || 0, f.dir, now);
        }
      }
    }

    // Update & render golden blueprint sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      const u = (now - p.born) / p.life;
      if (u >= 1) { sparks.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;
      const sy = p.y - window.scrollY;
      if (sy < -40 || sy > H + 40) continue;
      const alpha = Math.sin(u * Math.PI) * 0.85;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, sy);
      ctx.rotate(p.rot);
      const img = p.hex ? hexSpark : glowStamp;
      ctx.drawImage(img, -p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    }
  }
  requestAnimationFrame(frame);
})();
