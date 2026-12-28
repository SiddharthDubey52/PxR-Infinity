// Honeycomb page wall. No dependencies. Animates transform and opacity only.
// Markup: <div class="comb"><button class="cell" type="button">…</button>…</div>, biggest page first.
export function honeycomb(root, { across = 9.2, acrossPhone = 3.7, stretch = 2, onFocus = () => {} } = {}) {
  const els = [...root.querySelectorAll('.cell')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const cells = els.map((el) => ({ el, on: true, x: 0, y: 0, vx: 0, vy: 0, s: 0, vs: 0, tx: 0, ty: 0 }));
  const pan = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
  let W = 1, H = 1, size = 100, focus = 0, mode = 'spring', omega = 6;
  let visible = false, playing = !calm.matches, hover = false, idleAt = 0, raf = 0, last = 0, drag = null, order = [];

  // Critically damped spring, exact step: smooth at any frame rate, never overshoots.
  const spring = (o, k, v, target, w, dt) => {
    const d = o[k] - target, e = Math.exp(-w * dt), c = o[v] + w * d;
    o[k] = target + (d + c * dt) * e;
    o[v] = (o[v] - w * c * dt) * e;
  };
  const spots = (n) => {
    const out = [], h = Math.sqrt(3) / 2;
    for (let r = -8; r <= 8; r++) for (let q = -16; q <= 16; q++) out.push([q + (Math.abs(r) % 2) / 2, r * h]);
    return out.sort((a, b) => Math.hypot(a[0] / stretch, a[1]) - Math.hypot(b[0] / stretch, b[1]) || a[1] - b[1] || a[0] - b[0]).slice(0, n);
  };
  const layout = () => {
    order = cells.map((c, i) => i).filter((i) => cells[i].on);
    spots(order.length).forEach(([x, y], k) => { const c = cells[order[k]]; c.tx = x * size; c.ty = y * size; });
  };
  const setFocus = (i, user = false) => {
    if (i == null) return;
    if (i !== focus || user) {
      els[focus].classList.remove('on'); els[focus].tabIndex = -1;
      focus = i; els[i].classList.add('on'); els[i].tabIndex = 0; onFocus(i, user);
    }
  };
  const goTo = (i, w = 6, user = false) => { setFocus(i, user); mode = 'spring'; omega = w; pan.tx = cells[i].tx; pan.ty = cells[i].ty; wake(); };
  const nearest = (x, y) => order.reduce((b, i) => { const d = Math.hypot(cells[i].tx - x, cells[i].ty - y); return d < b[1] ? [i, d] : b; }, [order[0], Infinity])[0];

  const draw = () => {
    const rx = W / 2, ry = H / 2;
    for (const c of cells) {
      const x = c.x - pan.x, y = c.y - pan.y, r = Math.hypot(x / rx, y / ry), k = 1 + r * r * r;
      const pull = 0.95 / Math.cbrt(k) + 0.05 / k;            // draws outer cells inwards
      const sc = Math.max(0, Math.pow(k, -1.4) * c.s);        // shrinks them at the same rate
      c.sx = rx + x * pull; c.sy = ry + y * pull; c.sc = sc;
      c.el.style.transform = `translate3d(${(c.sx - size / 2).toFixed(2)}px,${(c.sy - size / 2).toFixed(2)}px,0) scale(${sc.toFixed(4)})`;
      c.el.style.opacity = Math.min(1, sc * 5).toFixed(3);
      c.el.style.visibility = sc < 0.03 ? 'hidden' : 'visible';
    }
  };
  const tick = (now) => {
    raf = 0;
    const dt = Math.min(0.034, (now - last) / 1000 || 0.016); last = now;
    let moving = !!drag;
    for (const [n, c] of cells.entries()) {
      if (calm.matches) { c.x = c.tx; c.y = c.ty; c.s = c.on ? 1 : 0; c.vx = c.vy = c.vs = 0; continue; }
      if (c.wait > 0) { c.wait -= dt; moving = true; continue; }
      spring(c, 'x', 'vx', c.tx, 7, dt); spring(c, 'y', 'vy', c.ty, 7, dt); spring(c, 's', 'vs', c.on ? 1 : 0, 9, dt);
      if (Math.abs(c.x - c.tx) + Math.abs(c.y - c.ty) > 0.1 || Math.abs(c.s - (c.on ? 1 : 0)) > 0.002) moving = true;
    }
    if (!drag) {
      if (calm.matches) { pan.x = pan.tx; pan.y = pan.ty; }
      else if (mode === 'glide') {
        pan.x += pan.vx * dt; pan.y += pan.vy * dt;
        const f = Math.exp(-3.4 * dt); pan.vx *= f; pan.vy *= f; moving = true;
        const i = nearest(pan.x, pan.y); setFocus(i);
        const off = Math.hypot(cells[i].tx - pan.x, cells[i].ty - pan.y);
        if (Math.hypot(pan.vx, pan.vy) < 90 || off > size * 0.9) goTo(i, 6);
      } else {
        spring(pan, 'x', 'vx', pan.tx, omega, dt); spring(pan, 'y', 'vy', pan.ty, omega, dt);
        if (Math.hypot(pan.x - pan.tx, pan.y - pan.ty) > 0.1) moving = true;
      }
    }
    draw();
    if (playing && !calm.matches && !drag && !hover && mode === 'spring' && now > idleAt && order.length > 1) {
      idleAt = now + 2600; goTo(order[(order.indexOf(focus) + 1) % order.length], 2.6);
    }
    if (visible && (moving || (playing && !calm.matches))) wake();
  };
  const wake = () => { if (!raf && visible) { if (performance.now() - last > 100) last = performance.now(); raf = requestAnimationFrame(tick); } };
  const rest = (ms = 4000) => { idleAt = performance.now() + ms; };

  const measure = () => {
    const w = root.clientWidth; if (!w) return;
    const old = size; W = w; H = root.clientHeight; size = W / (W < 480 ? acrossPhone : across);
    root.style.setProperty('--size', size + 'px'); layout();
    const k = size / old; for (const c of cells) { c.x *= k; c.y *= k; }
    pan.tx = cells[focus].tx; pan.ty = cells[focus].ty; pan.x = pan.tx; pan.y = pan.ty; draw(); wake();
  };
  const at = (e) => { const b = root.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const on = (t, n, f, o) => { t.addEventListener(n, f, o); off.push(() => t.removeEventListener(n, f, o)); };
  const off = [];
  on(root, 'pointerdown', (e) => { if (e.button) return; const [x, y] = at(e); drag = { id: e.pointerId, x, y, x0: x, y0: y, t: performance.now(), far: false }; pan.vx = pan.vy = 0; wake(); });
  on(root, 'pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const [x, y] = at(e), now = performance.now(), dt = Math.max(0.004, (now - drag.t) / 1000);
    if (!drag.far && Math.hypot(x - drag.x0, y - drag.y0) < 6) return;
    if (!drag.far) { drag.far = true; root.setPointerCapture(e.pointerId); root.classList.add('grab'); }
    const i = nearest(pan.x, pan.y), out = Math.hypot(cells[i].tx - pan.x, cells[i].ty - pan.y) / size;
    const give = out > 0.7 ? 0.35 : 1, dx = -(x - drag.x) * give, dy = -(y - drag.y) * give;
    pan.x += dx; pan.y += dy;
    pan.vx = pan.vx * 0.6 + (dx / dt) * 0.4; pan.vy = pan.vy * 0.6 + (dy / dt) * 0.4;
    drag.x = x; drag.y = y; drag.t = now; setFocus(i); wake();
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null; root.classList.remove('grab'); rest();
    if (!d.far) {
      if (e.type === 'pointerup') { const [x, y] = at(e); const hit = order.find((i) => Math.hypot(cells[i].sx - x, cells[i].sy - y) < Math.max(22, (size * cells[i].sc) / 2)); if (hit != null) goTo(hit, 7, true); }
      return wake();
    }
    if (performance.now() - d.t > 80) pan.vx = pan.vy = 0;
    const v = Math.hypot(pan.vx, pan.vy), m = 2600; if (v > m) { pan.vx *= m / v; pan.vy *= m / v; }
    mode = 'glide'; wake();
  };
  on(root, 'pointerup', drop); on(root, 'pointercancel', drop);
  on(root, 'pointerenter', (e) => { if (e.pointerType === 'mouse') hover = true; });
  on(root, 'pointerleave', (e) => { if (e.pointerType === 'mouse') { hover = false; rest(1200); wake(); } });
  on(root, 'dragstart', (e) => e.preventDefault());
  on(root, 'scroll', () => { root.scrollTop = root.scrollLeft = 0; });
  on(root, 'click', (e) => { if (e.detail === 0) { const i = els.indexOf(e.target.closest('.cell')); if (i >= 0) { rest(); goTo(i, 7, true); } } });
  on(root, 'keydown', (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return;
    e.preventDefault(); rest(8000); goTo(order[(order.indexOf(focus) + step + order.length) % order.length], 7, true); els[focus].focus({ preventScroll: true });
  });
  on(calm, 'change', () => { playing = !calm.matches; wake(); });

  els.forEach((el, i) => { el.tabIndex = i ? -1 : 0; });
  root.classList.add('live'); els[0].classList.add('on'); measure(); onFocus(0, false);
  for (const [n, c] of cells.entries()) { c.x = c.tx; c.y = c.ty; c.wait = n * 0.018; }
  pan.x = pan.tx; pan.y = pan.ty; draw();
  const ro = new ResizeObserver(measure); ro.observe(root);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { rest(2600); wake(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } }, { threshold: 0.2 });
  io.observe(root);
  return {
    filter(test) { cells.forEach((c, i) => { c.on = test(i); els[i].inert = !c.on; }); layout(); rest(); goTo(order[0], 7, true); },
    play(v) { playing = v; if (v) rest(300); wake(); },
    get playing() { return playing; },
    destroy() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); off.forEach((f) => f()); },
  };
}
