import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { motion, useAnimate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { PixelAvatar } from './PixelAvatar'

const BASE = 200 // the avatar is drawn once at this size and scaled to each slot
const RATIO = 33 / 35

interface Slot {
  el: HTMLElement
  size: number
  /** slot moves on scroll (position: sticky), so the avatar tracks it */
  follow?: boolean
}
const Ctx = createContext<((slot: Slot | null, el?: HTMLElement) => void) | null>(null)

/** Placeholder a page puts where the avatar should sit; the one avatar glides there. */
export function AvatarSlot({ size, follow }: { size: number; follow?: boolean }) {
  const register = useContext(Ctx)
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!register || !el) return
    register({ el, size, follow })
    return () => register(null, el)
  }, [register, size, follow])
  // without a host (unit tests, storybook-like renders) draw the avatar in place
  if (!register) return <PixelAvatar size={size} />
  return <div ref={ref} aria-hidden style={{ width: size, height: size * RATIO }} />
}

/** Offset of el inside stage, ignoring transforms (pages slide while we measure). */
function offsetIn(el: HTMLElement, stage: HTMLElement) {
  let x = 0
  let y = 0
  let n: HTMLElement | null = el
  while (n && n !== stage) {
    x += n.offsetLeft
    y += n.offsetTop
    n = n.offsetParent as HTMLElement | null
  }
  return { x, y }
}

/** Ask the avatar to react: 1 = squish, 2 = shake, 3 = spin. */
export const pokeAvatar = (level: 1 | 2 | 3) => window.dispatchEvent(new CustomEvent('avatar:poke', { detail: level }))

/** Leans a little toward the cursor (like the reference) and plays the poke reactions. */
function LivelyAvatar() {
  const reduced = useReducedMotion()
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const rx = useMotionValue(0)
  const tx = useMotionValue(0)
  const rot = useSpring(rx, { stiffness: 120, damping: 14 })
  const x = useSpring(tx, { stiffness: 120, damping: 14 })

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      const r = scope.current?.getBoundingClientRect()
      if (!r) return
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth
      rx.set(Math.max(-1, Math.min(1, dx * 2)) * 7)
      tx.set(Math.max(-1, Math.min(1, dx * 2)) * 6)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduced, rx, tx, scope])

  useEffect(() => {
    const poke = (e: Event) => {
      const el = scope.current
      if (!el || reduced) return
      const level = (e as CustomEvent<number>).detail
      if (level === 3)
        animate(el, { rotate: [0, 360], scale: [1, 0.8, 1.1, 1] }, { duration: 0.7, ease: [0.34, 1.4, 0.5, 1] })
      else if (level === 2)
        animate(el, { x: [0, -10, 9, -7, 5, 0], rotate: [0, -6, 5, -3, 0] }, { duration: 0.45 })
      else animate(el, { scaleX: [1, 1.14, 0.94, 1], scaleY: [1, 0.84, 1.08, 1] }, { duration: 0.42, ease: 'easeOut' })
    }
    window.addEventListener('avatar:poke', poke)
    return () => window.removeEventListener('avatar:poke', poke)
  }, [animate, reduced, scope])

  return (
    <motion.div style={{ rotate: rot, x }} className="origin-bottom">
      <div ref={scope} className="origin-[50%_70%]">
        <PixelAvatar size={BASE} />
      </div>
    </motion.div>
  )
}

/** One avatar for the whole site, living above the pages, that glides between slots. */
export function AvatarHost({ stage, children }: { stage: RefObject<HTMLElement | null>; children: ReactNode }) {
  const [slot, setSlot] = useState<Slot | null>(null)
  const [pos, setPos] = useState<{ x: number; y: number; s: number; jump: boolean } | null>(null)
  const first = useRef(true)
  const glideUntil = useRef(0)

  const register = useCallback((next: Slot | null, el?: HTMLElement) => {
    // a leaving page only clears the slot if it is still the current one
    setSlot((cur) => (next ? next : cur?.el === el ? null : cur))
  }, [])

  useEffect(() => {
    const st = stage.current
    if (!slot || !st) return
    // a new slot: glide there; scroll updates during the glide keep gliding
    glideUntil.current = performance.now() + 900
    const measure = () => {
      const o = offsetIn(slot.el, st)
      setPos({ x: o.x, y: o.y, s: slot.size / BASE, jump: performance.now() > glideUntil.current })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(st)
    ro.observe(slot.el)
    if (slot.follow) window.addEventListener('scroll', measure, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', measure)
    }
  }, [slot, stage])

  const instant = first.current
  useEffect(() => {
    if (pos) first.current = false
  }, [pos])

  return (
    <Ctx.Provider value={register}>
      {children}
      {pos && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 z-[3] origin-top-left"
          initial={false}
          animate={{ x: pos.x, y: pos.y, scale: pos.s, opacity: slot ? 1 : 0 }}
          transition={instant || pos.jump ? { duration: 0 } : { type: 'spring', stiffness: 110, damping: 19, mass: 1 }}
        >
          <LivelyAvatar />
        </motion.div>
      )}
    </Ctx.Provider>
  )
}
