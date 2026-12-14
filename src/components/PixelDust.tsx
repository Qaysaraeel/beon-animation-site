import { useEffect, useRef } from 'react'

const CELL = 6 // grid pitch, px
const DOT = 3 // square size, px
const LIFE = 520 // ms a dot takes to fade
const SPREAD = 160 // px radius of the scatter
const FOLLOW = 0.08 // how fast the emitter catches up with the cursor
const INK = '16,54,99'

/**
 * Background texture that reacts to the cursor: grid-aligned pixel dots trail
 * the pointer, a soft glow follows the motion, and a click sends out a ring of dots.
 * Pointer events are read from the parent element; the canvas itself ignores them.
 */
export function PixelDust({ className = '' }: { className?: string }) {
  const dotsRef = useRef<HTMLCanvasElement>(null)
  const glowRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const dots = dotsRef.current
    const glow = glowRef.current
    const host = dots?.parentElement
    if (!dots || !glow || !host) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const dx = dots.getContext('2d')
    const gx = glow.getContext('2d')
    if (!dx || !gx) return

    let dpr = 1
    const fit = () => {
      dpr = Math.min(2, devicePixelRatio || 1)
      dots.width = host.clientWidth * dpr
      dots.height = host.clientHeight * dpr
      glow.width = host.clientWidth / 2
      glow.height = host.clientHeight / 2
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(host)

    const cells = new Map<number, { x: number; y: number; l: number }>()
    const blobs: { x: number; y: number; vx: number; vy: number; r: number; l: number }[] = []
    const rings: { x: number; y: number; t0: number; seed: number }[] = []
    let target: { x: number; y: number } | null = null
    let em: { x: number; y: number } | null = null
    let lastMove = 0
    let prev = 0
    let raf = 0
    const bell = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5

    const frame = (t: number) => {
      const dt = Math.min(64, t - (prev || t))
      prev = t
      if (target && em) {
        const nx = em.x + (target.x - em.x) * FOLLOW
        const ny = em.y + (target.y - em.y) * FOLLOW
        const d = Math.hypot(nx - em.x, ny - em.y)
        if (d > 2 && t - lastMove < 90)
          blobs.push({ x: nx, y: ny, vx: (nx - em.x) * 0.9, vy: (ny - em.y) * 0.9, r: 80 + Math.min(80, d * 3), l: 1 })
        em = { x: nx, y: ny }
        const n = Math.min(110, Math.round(d * 5))
        for (let i = 0; i < n; i++) {
          const sp = SPREAD * (Math.random() < 0.55 ? 0.38 : 1)
          const cx = Math.round((em.x + bell() * sp) / CELL)
          const cy = Math.round((em.y + bell() * sp) / CELL)
          const key = cx * 4096 + cy
          const c = cells.get(key)
          if (c) c.l = Math.min(1, c.l + 0.3)
          else cells.set(key, { x: cx, y: cy, l: 0.45 + Math.random() * 0.55 })
        }
      }

      dx.clearRect(0, 0, dots.width, dots.height)
      dx.fillStyle = `rgb(${INK})`
      for (const [k, c] of cells) {
        c.l -= dt / LIFE
        if (c.l <= 0) {
          cells.delete(k)
          continue
        }
        dx.globalAlpha = c.l * 0.2 * (0.72 + 0.28 * Math.sin(t * 0.011 + c.x * 0.9 + c.y * 1.3))
        dx.fillRect(c.x * CELL * dpr, c.y * CELL * dpr, DOT * dpr, DOT * dpr)
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        const p = rings[i]
        const q = (t - p.t0) / 700
        if (q >= 1) {
          rings.splice(i, 1)
          continue
        }
        const r = 6 + (1 - (1 - q) ** 3) * 90
        const steps = Math.max(10, Math.round((2 * Math.PI * r) / CELL))
        dx.globalAlpha = (1 - q) * 0.24
        for (let k = 0; k < steps; k++) {
          if ((Math.sin(k * 12.9898 + p.seed) * 43758.5453) % 1 > 0.75) continue
          const a = (k / steps) * Math.PI * 2
          const cx = Math.round((p.x + Math.cos(a) * r) / CELL)
          const cy = Math.round((p.y + Math.sin(a) * r) / CELL)
          dx.fillRect(cx * CELL * dpr, cy * CELL * dpr, DOT * dpr, DOT * dpr)
        }
      }

      gx.clearRect(0, 0, glow.width, glow.height)
      for (let i = blobs.length - 1; i >= 0; i--) {
        const o = blobs[i]
        const k = dt / 16.7
        o.x += o.vx * k
        o.y += o.vy * k
        o.vx *= 0.93 ** k
        o.vy *= 0.93 ** k
        o.r += 2 * k
        o.l -= dt / 1000
        if (o.l <= 0) {
          blobs.splice(i, 1)
          continue
        }
        const g = gx.createRadialGradient(o.x / 2, o.y / 2, 0, o.x / 2, o.y / 2, o.r / 2)
        g.addColorStop(0, `rgba(255,255,255,${(o.l * o.l * 0.35).toFixed(3)})`)
        g.addColorStop(1, 'rgba(255,255,255,0)')
        gx.fillStyle = g
        gx.beginPath()
        gx.arc(o.x / 2, o.y / 2, o.r / 2, 0, Math.PI * 2)
        gx.fill()
      }

      const moving = target && em && Math.hypot(target.x - em.x, target.y - em.y) > 0.5
      raf = cells.size || blobs.length || rings.length || moving ? requestAnimationFrame(frame) : 0
      if (!raf) prev = 0
    }
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    const local = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      target = local(e)
      if (!em) em = { ...target }
      lastMove = performance.now()
      wake()
    }
    const onLeave = () => {
      target = null
      em = null
    }
    const onDown = (e: PointerEvent) => {
      rings.push({ ...local(e), t0: performance.now(), seed: Math.random() * 100 })
      wake()
    }
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    host.addEventListener('pointerdown', onDown)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      host.removeEventListener('pointerdown', onDown)
    }
  }, [])

  return (
    <>
      <canvas ref={glowRef} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
      <canvas ref={dotsRef} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
    </>
  )
}
