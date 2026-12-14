import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react'
import { brands } from '../../data/brands'
import type { BrandId, BrandItem } from '../../data/types'

const VB_W = 1000
const ANCHOR_Y = 40
const SAG = 46
const XS = [0.2, 0.5, 0.8]

/** Rope height at fraction x (0..1): a sag plus a tilt that follows the pointer. */
const ropeY = (x: number, tilt: number) => ANCHOR_Y + SAG * 4 * x * (1 - x) + tilt * (x - 0.5) * 2

function Card({
  b,
  x,
  tilt,
  hidden,
  still,
  onOpen,
}: {
  b: BrandItem
  x: number
  tilt: MotionValue<number>
  hidden: boolean
  still: boolean
  onOpen(id: BrandId): void
}) {
  const top = useTransform(tilt, (t) => ropeY(x, t))
  const sway = useTransform(tilt, (t) => -t * 0.35)
  const down = useRef<{ x: number; y: number } | null>(null)
  const moved = useRef(false)

  return (
    <motion.div className="absolute -translate-x-1/2" style={{ left: `${x * 100}%`, top }}>
      {/* clothes peg */}
      <div className="relative z-10 mx-auto -mb-2 h-6 w-3 rounded-sm bg-amber-700 shadow-sm ring-1 ring-black/10" />
      <motion.div style={{ rotate: still ? 0 : sway, transformOrigin: '50% 0%' }}>
        <motion.button
          type="button"
          aria-label={b.name}
          drag={!still}
          dragSnapToOrigin
          dragElastic={0.5}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 12 }}
          whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
          animate={still ? undefined : { rotate: [-2.5, 2.5] }}
          transition={{ rotate: { duration: 2.6 + x, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' } }}
          style={{ transformOrigin: '50% 0%', touchAction: 'none' }}
          onPointerDown={(e) => {
            down.current = { x: e.clientX, y: e.clientY }
            moved.current = false
          }}
          onPointerUp={(e) => {
            const d = down.current
            moved.current = !!d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 5
          }}
          onClick={() => {
            if (moved.current) {
              moved.current = false
              return
            }
            onOpen(b.id)
          }}
          className="block w-[27vw] max-w-56 cursor-grab focus-visible:outline-offset-4"
        >
          {hidden ? (
            <span className="block aspect-[4/5]" />
          ) : (
            <motion.span
              layoutId={`brand-${b.id}`}
              className="flex aspect-[4/5] flex-col items-center justify-between rounded-2xl bg-card p-3 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.5)] ring-1 ring-black/5 sm:p-5"
            >
              <span className="grid w-full flex-1 place-items-center">
                <img src={b.logo} alt="" draggable={false} className="max-h-16 w-4/5 object-contain sm:max-h-20" />
              </span>
              <span className="flex w-full flex-col items-center gap-2">
                <span className="font-heading text-xs font-semibold sm:text-base">{b.name}</span>
                <span className="flex gap-1" aria-hidden>
                  {b.palette.map((p) => (
                    <span key={p.hex} className="size-2.5 rounded-full ring-1 ring-black/10 sm:size-3" style={{ background: p.hex }} />
                  ))}
                </span>
              </span>
            </motion.span>
          )}
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

export function Clothesline({ open, onOpen }: { open: BrandId | null; onOpen(id: BrandId): void }) {
  const still = !!useReducedMotion()
  const raw = useMotionValue(0)
  const tilt = useSpring(raw, { stiffness: 60, damping: 10 })
  const d = useTransform(tilt, (t) => {
    const pts = [0, ...XS, 1].map((x) => [x * VB_W, ropeY(x, t)])
    // smooth curve through the points (quadratic via midpoints)
    let p = `M${pts[0][0]},${ANCHOR_Y}`
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2
      const my = (pts[i][1] + pts[i + 1][1]) / 2
      p += ` Q${pts[i][0]},${pts[i][1]} ${mx},${my}`
    }
    return p + ` L${VB_W},${ANCHOR_Y}`
  })

  useEffect(() => {
    if (still) return
    const onMove = (e: PointerEvent) => raw.set(((e.clientX / window.innerWidth) * 2 - 1) * 26)
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [raw, still])

  return (
    <div className="relative h-[460px] w-full sm:h-[520px]">
      <svg
        data-rope
        aria-hidden
        className="absolute inset-x-0 top-0 h-[200px] w-full overflow-visible"
        viewBox={`0 0 ${VB_W} 200`}
        preserveAspectRatio="none"
      >
        <motion.path d={d} fill="none" stroke="#8b6b4a" strokeWidth={3} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        <circle cx={0} cy={ANCHOR_Y} r={6} fill="#18181b" />
        <circle cx={VB_W} cy={ANCHOR_Y} r={6} fill="#18181b" />
      </svg>
      {brands.map((b, i) => (
        <Card key={b.id} b={b} x={XS[i]} tilt={tilt} hidden={open === b.id} still={still} onOpen={onOpen} />
      ))}
    </div>
  )
}
