/**
 * Page globe: the homepage page wall as a wide, slowly turning globe (Sid, Dec 2026). No dependencies;
 * animates transform and opacity only. Same contract as lib/vendor/honeycomb.js: play(), playing, destroy().
 *
 * Markup: <div class="pxr-globe"><button class="cell">…</button>…</div>, biggest page first. Cells marked
 * data-dup are repeat copies that keep the globe full on wide screens; they are hidden from assistive
 * tech, never focusable, and dropped on narrow screens.
 *
 * At rest the front half fills a wide band. Dragging turns it left, right, up or down, and pages go round
 * the back and come back, so it never "ends". Tapping a circle brings it to the front; arrow keys move
 * to the next or previous page; it stops off screen and stays still with prefers-reduced-motion.
 */
export type Globe = { play(v: boolean): void; readonly playing: boolean; destroy(): void }

type P = { x: number; y: number; z: number }

export function globe(root: HTMLElement, { onFocus = (() => {}) as (page: number, user: boolean) => void } = {}): Globe {
  const all = [...root.querySelectorAll<HTMLElement>('.cell')]
  const real = all.filter((el) => !el.dataset.dup)
  const pageOf = (el: HTMLElement) => (el.dataset.dup ? Number(el.dataset.dup) : real.indexOf(el))
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const rot = { yaw: 0, pitch: 0, vy: 0, vp: 0, ty: null as number | null, tp: null as number | null }
  let els: HTMLElement[] = []
  let pts: P[] = []
  let proj: { x: number; y: number; z: number; s: number }[] = []
  let rows = 3
  let cols = 1
  let W = 1
  let H = 1
  let Rx = 1
  let Ry = 1
  let size = 80
  let focusEl: HTMLElement | null = null
  let focusPage = -1
  let visible = false
  let playing = !calm.matches
  let hover = false
  let raf = 0
  let last = 0
  let idleAt = 0
  let drag: { id: number; x: number; y: number; x0: number; y0: number; t: number; far: boolean } | null = null

  // Rows of latitude over the whole globe, fewer circles near the top and bottom, so it stays full at
  // any tilt. The biggest pages take the slots nearest the front.
  let step = 0.5
  const layout = (list: HTMLElement[]) => {
    const n = list.length
    const lats = n >= 90 ? [-1.35, -0.9, -0.45, 0, 0.45, 0.9, 1.35] : n >= 24 ? [-0.9, -0.45, 0, 0.45, 0.9] : [-0.5, 0, 0.5]
    step = lats[1] - lats[0]
    rows = lats.length
    const weights = lats.map((l) => Math.cos(l))
    const sum = weights.reduce((a, b) => a + b, 0)
    const counts = weights.map((w) => Math.max(1, Math.round((n * w) / sum)))
    counts[Math.floor(rows / 2)] += n - counts.reduce((a, b) => a + b, 0) // exact total on the equator
    cols = counts[Math.floor(rows / 2)]
    const slots = lats.flatMap((lat, r) =>
      Array.from({ length: counts[r] }, (_, c) => {
        const a = ((c + (r % 2) * 0.5) / counts[r]) * 2 * Math.PI
        return { x: Math.sin(a) * Math.cos(lat), y: Math.sin(lat), z: Math.cos(a) * Math.cos(lat) }
      }),
    )
    // Real pages first in size order, then the copies, each to the next-best slot
    els = [...list.filter((el) => !el.dataset.dup), ...list.filter((el) => el.dataset.dup)]
    pts = slots.sort((a, b) => b.z - a.z + (Math.abs(a.y) - Math.abs(b.y)) * 0.6).slice(0, n)
    proj = new Array(n)
    for (const el of all) el.style.display = list.includes(el) ? '' : 'none'
  }

  const setFocus = (el: HTMLElement, user: boolean) => {
    focusEl?.classList.remove('on')
    focusEl = el
    el.classList.add('on')
    const page = pageOf(el)
    real.forEach((r, i) => (r.tabIndex = i === page ? 0 : -1))
    if (page !== focusPage || user) {
      focusPage = page
      onFocus(page, user)
    }
  }

  const project = () => {
    const cy = Math.cos(rot.yaw)
    const sy = Math.sin(rot.yaw)
    const cp = Math.cos(rot.pitch)
    const sp = Math.sin(rot.pitch)
    let front: HTMLElement | null = null
    let bestZ = -2
    for (let i = 0; i < els.length; i++) {
      const p = pts[i]
      const x1 = p.x * cy + p.z * sy
      const z1 = -p.x * sy + p.z * cy
      const y1 = p.y * cp - z1 * sp
      const z2 = p.y * sp + z1 * cp
      const s = 4 / (4 - z2) // perspective
      proj[i] = { x: W / 2 + x1 * Rx * s, y: H / 2 + y1 * Ry * s, z: z2, s }
      const depth = (z2 + 1) / 2 // 0 back … 1 front
      const el = els[i]
      el.style.transform = `translate3d(${(proj[i].x - size / 2).toFixed(2)}px,${(proj[i].y - size / 2).toFixed(2)}px,0) scale(${(s * (0.4 + 0.6 * depth)).toFixed(4)})`
      const vis = Math.min(1, Math.max(0, (depth - 0.3) / 0.6))
      el.style.opacity = (vis * vis).toFixed(3)
      el.style.visibility = vis < 0.02 ? 'hidden' : 'visible'
      el.style.zIndex = String(Math.round(depth * 100))
      el.style.filter = depth < 0.45 ? 'grayscale(0.6)' : ''
      if (z2 > bestZ && Math.abs(y1) < 0.3) {
        bestZ = z2
        front = el
      }
    }
    // While turning to a page the visitor picked, keep that page highlighted
    if (!drag && rot.ty == null && front && front !== focusEl) setFocus(front, false)
  }

  const wake = () => {
    if (!raf && visible) {
      if (performance.now() - last > 100) last = performance.now()
      raf = requestAnimationFrame(tick)
    }
  }

  // Turn the globe so this circle faces the viewer
  const bringToFront = (el: HTMLElement) => {
    const i = els.indexOf(el)
    if (i < 0) return
    const p = pts[i]
    const yaw = Math.atan2(-p.x, p.z)
    const pitch = Math.max(-0.55, Math.min(0.55, Math.atan2(p.y, Math.hypot(p.x, p.z))))
    let d = yaw - rot.yaw
    d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI // shortest way round
    rot.ty = rot.yaw + d
    rot.tp = pitch
    rot.vy = 0
    rot.vp = 0
    idleAt = performance.now() + 5000
    setFocus(el, true)
    wake()
  }

  // The copy of a page that is nearest the front (pages can appear twice on wide screens)
  const nearestCopy = (page: number) => {
    let best = real[page]
    let z = -2
    els.forEach((el, i) => {
      if (pageOf(el) === page && proj[i] && proj[i].z > z) {
        z = proj[i].z
        best = el
      }
    })
    return best
  }

  function tick(now: number) {
    raf = 0
    const dt = Math.min(0.034, (now - last) / 1000 || 0.016)
    last = now
    let moving = false
    if (!drag) {
      if (rot.ty != null && rot.tp != null) {
        const k = calm.matches ? 1 : 1 - Math.exp(-7 * dt)
        rot.yaw += (rot.ty - rot.yaw) * k
        rot.pitch += (rot.tp - rot.pitch) * k
        if (Math.abs(rot.ty - rot.yaw) + Math.abs(rot.tp - rot.pitch) < 0.002) {
          rot.ty = null
          rot.tp = null
        }
        moving = true
      } else if (Math.abs(rot.vy) + Math.abs(rot.vp) > 0.01 && !calm.matches) {
        rot.yaw += rot.vy * dt
        rot.pitch = Math.max(-0.55, Math.min(0.55, rot.pitch + rot.vp * dt))
        const f = Math.exp(-2.2 * dt)
        rot.vy *= f
        rot.vp *= f
        moving = true
      } else if (playing && !calm.matches && !hover && now > idleAt) {
        rot.yaw += 0.12 * dt // slow spin
        rot.pitch -= rot.pitch * (1 - Math.exp(-0.8 * dt)) // settle back to level
        moving = true
      }
    }
    project()
    if (visible && (moving || drag)) wake()
  }

  let wide: boolean | null = null
  const measure = () => {
    W = root.clientWidth
    H = root.clientHeight
    if (!W) return
    // Copies only where there is room for them
    const nowWide = W >= 640
    if (nowWide !== wide) layout(nowWide ? all : real)
    wide = nowWide
    Rx = W * 0.46 // the band runs edge to edge
    Ry = H * 0.5
    const rowGap = Ry * Math.sin(step)
    const colGap = Rx * ((2 * Math.PI) / cols)
    size = Math.max(36, Math.min(rowGap, colGap) * 0.86)
    root.style.setProperty('--size', `${size}px`)
    project()
  }

  const off: (() => void)[] = []
  const on = (t: EventTarget, name: string, f: (e: never) => void) => {
    t.addEventListener(name, f as EventListener)
    off.push(() => t.removeEventListener(name, f as EventListener))
  }
  const at = (e: PointerEvent) => {
    const b = root.getBoundingClientRect()
    return [e.clientX - b.left, e.clientY - b.top]
  }
  on(root, 'pointerdown', (e: PointerEvent) => {
    if (e.button) return
    const [x, y] = at(e)
    drag = { id: e.pointerId, x, y, x0: x, y0: y, t: performance.now(), far: false }
    rot.ty = null
    rot.tp = null
    rot.vy = 0
    rot.vp = 0
    wake()
  })
  on(root, 'pointermove', (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return
    const [x, y] = at(e)
    if (!drag.far && Math.hypot(x - drag.x0, y - drag.y0) < 6) return
    if (!drag.far) {
      drag.far = true
      root.setPointerCapture(e.pointerId)
      root.classList.add('grab')
    }
    const now = performance.now()
    const dt = Math.max(0.004, (now - drag.t) / 1000)
    const dyaw = (x - drag.x) / Rx
    const dpitch = -(y - drag.y) / Ry
    rot.yaw += dyaw
    rot.pitch = Math.max(-0.55, Math.min(0.55, rot.pitch + dpitch))
    rot.vy = rot.vy * 0.5 + (dyaw / dt) * 0.5
    rot.vp = rot.vp * 0.5 + (dpitch / dt) * 0.5
    drag.x = x
    drag.y = y
    drag.t = now
    wake()
  })
  const drop = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return
    const d = drag
    drag = null
    root.classList.remove('grab')
    idleAt = performance.now() + 3000
    if (!d.far) {
      if (e.type === 'pointerup') {
        const [x, y] = at(e)
        let hit: HTMLElement | null = null
        let z = -2
        els.forEach((el, i) => {
          const p = proj[i]
          if (p && p.z > -0.2 && p.z > z && Math.hypot(p.x - x, p.y - y) < Math.max(22, (size * p.s) / 2)) {
            z = p.z
            hit = el
          }
        })
        if (hit) bringToFront(hit)
      }
      wake()
      return
    }
    if (performance.now() - d.t > 80) {
      rot.vy = 0
      rot.vp = 0
    }
    rot.vy = Math.max(-5, Math.min(5, rot.vy))
    rot.vp = Math.max(-3, Math.min(3, rot.vp))
    wake()
  }
  on(root, 'pointerup', drop)
  on(root, 'pointercancel', drop)
  on(root, 'pointerenter', (e: PointerEvent) => {
    if (e.pointerType === 'mouse') hover = true
  })
  on(root, 'pointerleave', (e: PointerEvent) => {
    if (e.pointerType === 'mouse') {
      hover = false
      idleAt = performance.now() + 1200
      wake()
    }
  })
  on(root, 'dragstart', (e: Event) => e.preventDefault())
  on(root, 'click', (e: MouseEvent) => {
    if (e.detail === 0) {
      const el = (e.target as HTMLElement).closest<HTMLElement>('.cell')
      if (el) bringToFront(el)
    }
  })
  on(root, 'keydown', (e: KeyboardEvent) => {
    const step = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key]
    if (!step) return
    e.preventDefault()
    const page = (Math.max(0, focusPage) + step + real.length) % real.length
    bringToFront(nearestCopy(page))
    real[page].focus({ preventScroll: true })
  })
  on(calm, 'change', () => {
    playing = !calm.matches
    wake()
  })

  real.forEach((el, i) => (el.tabIndex = i ? -1 : 0))
  root.classList.add('live')
  measure()
  const ro = new ResizeObserver(measure)
  ro.observe(root)
  const io = new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting
      if (visible) wake()
      else if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    },
    { threshold: 0.2 },
  )
  io.observe(root)

  return {
    play(v: boolean) {
      playing = v
      idleAt = 0
      wake()
    },
    get playing() {
      return playing
    },
    destroy() {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      off.forEach((f) => f())
    },
  }
}
