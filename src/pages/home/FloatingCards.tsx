import { useEffect, useRef, useState } from 'react'
import { motion, motionValue, type MotionValue } from 'motion/react'
import { styles } from '../../data/styles'
import type { StyleId } from '../../data/types'
import { useLang } from '../../i18n/lang'
import { homeUi } from '../../i18n/ui'
import { LoopVideo } from './LoopVideo'

const WIDTHS = [124, 104, 112, 128, 108, 100, 116]
const NAV_H = 84 // keep cards below the navbar
const PAD = 12

interface Body {
  x: MotionValue<number>
  y: MotionValue<number>
  rot: MotionValue<number>
  vx: number
  vy: number
  w: number
  h: number
  dragging: boolean
}

/** Central box (avatar + hero text) that cards steer around. */
function heroBox(W: number, H: number) {
  const w = Math.min(420, W * 0.5)
  const h = Math.min(380, H * 0.48)
  return { x0: (W - w) / 2, y0: (H - h) / 2 + 20, x1: (W + w) / 2, y1: (H + h) / 2 + 20 }
}

/** Random non-overlapping start positions outside the hero box. */
function scatter(bodies: Body[], W: number, H: number) {
  const hb = heroBox(W, H)
  const placed: { x: number; y: number; w: number; h: number }[] = []
  for (const b of bodies) {
    let best = { x: PAD, y: NAV_H, score: -Infinity }
    for (let i = 0; i < 300; i++) {
      const x = PAD + Math.random() * Math.max(1, W - b.w - 2 * PAD)
      const y = NAV_H + Math.random() * Math.max(1, H - b.h - NAV_H - PAD)
      const hitsHero = x < hb.x1 && x + b.w > hb.x0 && y < hb.y1 && y + b.h > hb.y0
      const gap = Math.min(
        Infinity,
        ...placed.map((p) => Math.hypot(x + b.w / 2 - (p.x + p.w / 2), y + b.h / 2 - (p.y + p.h / 2))),
      )
      const score = (hitsHero ? -1000 : 0) + Math.min(gap, 400)
      if (score > best.score) best = { x, y, score }
    }
    placed.push({ x: best.x, y: best.y, w: b.w, h: b.h })
    b.x.set(best.x)
    b.y.set(best.y)
    const a = Math.random() * Math.PI * 2
    b.vx = Math.cos(a) * 18
    b.vy = Math.sin(a) * 18
  }
}

interface Props {
  selected: StyleId | null
  onSelect(id: StyleId): void
  /** card scale: 1 on desktop, smaller on phones */
  scale: number
  still: boolean
}

export function FloatingCards({ selected, onSelect, scale, still }: Props) {
  const { t } = useLang()
  const stage = useRef<HTMLDivElement>(null)
  const size = useRef({ W: 0, H: 0 })
  const [bodies] = useState<Body[]>(() =>
    styles.map(() => ({
      x: motionValue(0),
      y: motionValue(0),
      rot: motionValue(0),
      vx: 0,
      vy: 0,
      w: 0,
      h: 0,
      dragging: false,
    })),
  )
  const [top, setTop] = useState<number | null>(null)
  const dragged = useRef<boolean[]>(styles.map(() => false))
  const down = useRef<({ x: number; y: number } | null)[]>(styles.map(() => null))

  // measure the stage; scatter once, then keep cards inside on resize
  useEffect(() => {
    const el = stage.current
    if (!el) return
    let first = true
    const measure = () => {
      const W = el.clientWidth
      const H = el.clientHeight
      size.current = { W, H }
      bodies.forEach((b, i) => {
        b.w = WIDTHS[i] * scale
        b.h = (b.w * 16) / 9
      })
      if (first && W > 0) {
        scatter(bodies, W, H)
        first = false
      } else
        bodies.forEach((b) => {
          b.x.set(Math.min(Math.max(PAD, b.x.get()), W - b.w - PAD))
          b.y.set(Math.min(Math.max(NAV_H, b.y.get()), H - b.h - PAD))
        })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [bodies, scale])

  // wander: slow random steering, bounce off edges, steer around the hero and each other
  useEffect(() => {
    if (still) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const { W, H } = size.current
      const hb = heroBox(W, H)
      const hcx = (hb.x0 + hb.x1) / 2
      const hcy = (hb.y0 + hb.y1) / 2
      bodies.forEach((b, i) => {
        if (b.dragging) return
        let x = b.x.get()
        let y = b.y.get()
        const cx = x + b.w / 2
        const cy = y + b.h / 2
        // gentle random steering
        b.vx += (Math.random() - 0.5) * 40 * dt
        b.vy += (Math.random() - 0.5) * 40 * dt
        // steer away from the hero box
        if (cx > hb.x0 - b.w / 2 && cx < hb.x1 + b.w / 2 && cy > hb.y0 - b.h / 2 && cy < hb.y1 + b.h / 2) {
          const d = Math.hypot(cx - hcx, cy - hcy) || 1
          b.vx += ((cx - hcx) / d) * 160 * dt
          b.vy += ((cy - hcy) / d) * 160 * dt
        }
        // keep cards from stacking on each other
        bodies.forEach((o, j) => {
          if (j === i) return
          const dx = cx - (o.x.get() + o.w / 2)
          const dy = cy - (o.y.get() + o.h / 2)
          const d = Math.hypot(dx, dy) || 1
          const min = (b.w + o.w) * 0.7
          if (d < min) {
            b.vx += (dx / d) * 90 * dt
            b.vy += (dy / d) * 90 * dt
          }
        })
        // clamp speed into a calm range
        const sp = Math.hypot(b.vx, b.vy) || 1
        const target = Math.min(34, Math.max(12, sp * 0.995))
        b.vx = (b.vx / sp) * target
        b.vy = (b.vy / sp) * target
        x += b.vx * dt
        y += b.vy * dt
        // bounce off the stage edges
        if (x < PAD || x > W - b.w - PAD) {
          b.vx *= -1
          x = Math.min(Math.max(PAD, x), W - b.w - PAD)
        }
        if (y < NAV_H || y > H - b.h - PAD) {
          b.vy *= -1
          y = Math.min(Math.max(NAV_H, y), H - b.h - PAD)
        }
        b.x.set(x)
        b.y.set(y)
        b.rot.set(b.rot.get() + (Math.max(-6, Math.min(6, b.vx * 0.2)) - b.rot.get()) * 0.05)
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [bodies, still])

  return (
    <div ref={stage} className="absolute inset-0">
      {styles.map((s, i) => {
        const b = bodies[i]
        return (
          <motion.div
            key={s.id}
            className="absolute top-0 left-0 cursor-grab active:cursor-grabbing"
            style={{ x: b.x, y: b.y, rotate: b.rot, width: WIDTHS[i] * scale, zIndex: top === i ? 5 : 1, touchAction: 'none' }}
            drag
            dragConstraints={stage}
            dragElastic={0.15}
            dragMomentum={false}
            whileDrag={{ scale: 1.08 }}
            onPointerDown={(e) => {
              down.current[i] = { x: e.clientX, y: e.clientY }
              dragged.current[i] = false
              setTop(i)
            }}
            onPointerUp={(e) => {
              const d = down.current[i]
              if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 4) dragged.current[i] = true
            }}
            onDragStart={() => {
              b.dragging = true
              dragged.current[i] = true
            }}
            onDragEnd={(_, info) => {
              b.dragging = false
              // fling: keep some of the throw, then settle back into wandering
              b.vx = Math.max(-260, Math.min(260, info.velocity.x * 0.3))
              b.vy = Math.max(-260, Math.min(260, info.velocity.y * 0.3))
            }}
          >
            <button
              type="button"
              data-static={still ? 'true' : 'false'}
              onClick={() => {
                if (dragged.current[i]) {
                  dragged.current[i] = false
                  return
                }
                onSelect(s.id)
              }}
              aria-label={`${t(homeUi.styleWord)} ${s.no}: ${s.name}`}
              className="block aspect-[9/16] w-full cursor-[inherit] rounded-xl focus-visible:outline-offset-4"
            >
              {selected === s.id ? (
                <span className="block h-full w-full" />
              ) : (
                <motion.span
                  layoutId={`card-${s.id}`}
                  whileHover={{ scale: 1.05 }}
                  className="block h-full w-full overflow-hidden rounded-xl bg-card shadow-[0_10px_30px_-12px_rgba(15,23,42,0.45)] ring-1 ring-black/5"
                >
                  <LoopVideo s={s} />
                </motion.span>
              )}
            </button>
          </motion.div>
        )
      })}
    </div>
  )
}
