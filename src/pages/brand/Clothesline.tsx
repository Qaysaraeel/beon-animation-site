import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react'
import { brands } from '../../data/brands'
import type { BrandId, BrandItem } from '../../data/types'
import { BrandArt } from './brandLook'
import { useLang } from '../../i18n/lang'

const VB_W = 1000
const ANCHOR_Y = 40
const SAG = 46
const XS = [0.18, 0.5, 0.82]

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
  const { t } = useLang()
  const top = useTransform(tilt, (t) => ropeY(x, t))
  const sway = useTransform(tilt, (t) => -t * 0.35)
  const down = useRef<{ x: number; y: number } | null>(null)
  const moved = useRef(false)

  return (
    <motion.div className="absolute -translate-x-1/2" style={{ left: `${x * 100}%`, top }}>
      {/* clothes peg */}
      <div className="relative z-10 mx-auto -mb-3 h-7 w-3.5 rounded-[3px] bg-gradient-to-b from-[#d4a373] to-[#a06a3d] shadow-[0_2px_4px_rgba(0,0,0,0.2)] ring-1 ring-black/10">
        <span className="absolute inset-x-0 top-1/2 h-px bg-black/20" />
      </div>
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
          className="block w-[28vw] max-w-[210px] cursor-grab focus-visible:outline-offset-4"
        >
          {/* while the detail is open, keep the card's footprint but hand its layoutId to the window */}
          <motion.span
            layoutId={hidden ? undefined : `brand-${b.id}`}
            className={`block overflow-hidden rounded-[14px] bg-white p-1.5 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.45),0_2px_6px_-2px_rgba(15,23,42,0.08)] ring-1 ring-black/[0.06] ${hidden ? 'invisible' : ''}`}
          >
            <span className="block aspect-[4/3] overflow-hidden rounded-[10px] border border-black/[0.08]">
              <BrandArt b={b} />
            </span>
            <span className="block px-2 pt-3 pb-2 text-left">
              <span className="block text-[13px] font-semibold tracking-[-0.01em] text-[#1d1d1f] sm:text-[15px]">{b.name}</span>
              <span className="mt-0.5 line-clamp-2 block text-[11px] leading-snug text-[#86868b] sm:text-[12px]">{t(b.about)}</span>
            </span>
          </motion.span>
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
    <div className="relative h-[320px] w-full sm:h-[440px]">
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
