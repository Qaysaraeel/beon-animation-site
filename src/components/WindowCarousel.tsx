import { useEffect, useState, type ReactNode, type Ref } from 'react'
import { motion } from 'motion/react'
import { useLang } from '../i18n/lang'
import { homeUi } from '../i18n/ui'

export const TITLE_H = 34
const GAP = 22
const SCALES = [1, 0.8, 0.66, 0.55]
const spring = { type: 'spring', stiffness: 260, damping: 32 } as const

/** Window body size: `frac` of the viewport height (capped at `max`), at width/height `aspect`. */
export function useWindowBox(aspect: number, frac: number, max: number) {
  const calc = () => {
    let h = Math.min(window.innerHeight * frac, max) - TITLE_H
    let w = h * aspect
    if (w > window.innerWidth * 0.66) {
      w = window.innerWidth * 0.66
      h = w / aspect
    }
    return { w, h }
  }
  const [s, setS] = useState(calc)
  useEffect(() => {
    const on = () => setS(calc())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  })
  return s
}

function TrafficLights({ onClose, onFull }: { onClose(): void; onFull?(): void }) {
  const { t } = useLang()
  const dot = 'grid size-3 cursor-pointer place-items-center rounded-full ring-1 ring-black/10'
  const glyph = 'size-2 opacity-0 transition-opacity group-hover/l:opacity-100'
  return (
    <div className="group/l flex items-center gap-2">
      <button type="button" aria-label={t(homeUi.close)} onClick={onClose} className={`${dot} bg-[#ff5f57]`}>
        <svg viewBox="0 0 8 8" className={glyph} aria-hidden>
          <path d="M2 2l4 4M6 2L2 6" stroke="#4d0000" strokeWidth="1.2" />
        </svg>
      </button>
      <button type="button" aria-label={t(homeUi.minimize)} onClick={onClose} className={`${dot} bg-[#febc2e]`}>
        <svg viewBox="0 0 8 8" className={glyph} aria-hidden>
          <path d="M1.5 4h5" stroke="#5a3a00" strokeWidth="1.2" />
        </svg>
      </button>
      {onFull ? (
        <button type="button" aria-label={t(homeUi.fullscreen)} onClick={onFull} className={`${dot} bg-[#28c840]`}>
          <svg viewBox="0 0 8 8" className={glyph} aria-hidden>
            <path d="M2 5.5V2h3.5zM6 2.5V6H2.5z" fill="#0a4a12" />
          </svg>
        </button>
      ) : (
        <span aria-hidden className="size-3 rounded-full bg-[#28c840] ring-1 ring-black/10" />
      )}
    </div>
  )
}

function Arrow({ dir, label, onClick }: { dir: 1 | -1; label: string; onClick(): void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-1/2 z-20 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/80 text-[#1d1d1f] shadow-[0_2px_10px_rgba(0,0,0,0.08)] ring-1 ring-black/5 backdrop-blur transition hover:bg-white ${dir < 0 ? 'left-3 sm:left-8' : 'right-3 sm:right-8'}`}
    >
      <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
        <path
          d={dir < 0 ? 'M10 3 5 8l5 5' : 'm6 3 5 5-5 5'}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

interface Props {
  count: number
  cur: number
  onSelect(i: number): void
  onClose(): void
  /** green light; without it the light is decorative */
  onFull?(): void
  w: number
  h: number
  layoutId(i: number): string
  /** aria-label of a neighbour card */
  label(i: number): string
  /** text in the active window's title bar */
  title: ReactNode
  /** body of the active window, h tall */
  active: ReactNode
  /** body of a neighbour card, h tall */
  thumb(i: number): ReactNode
  prevLabel: string
  nextLabel: string
  windowRef?: Ref<HTMLDivElement>
  windowClass?: string
}

/**
 * The active item plays in a macOS-style window; neighbours line up beside it,
 * smaller and faded. Swipe, click a neighbour, use the arrows or the arrow keys.
 */
export function WindowCarousel(p: Props) {
  const { count: n, cur, w, h } = p
  const go = (d: number) => p.onSelect((cur + d + n) % n)
  const ring = (i: number) => {
    let o = i - cur
    if (o > n / 2) o -= n
    if (o < -n / 2) o += n
    return o
  }
  const xAt = (o: number) => {
    let x = 0
    for (let k = 1; k <= Math.abs(o); k++) x += (SCALES[k - 1] * w) / 2 + GAP + (SCALES[k] * w) / 2
    return Math.sign(o) * x
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'VIDEO') return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  return (
    <>
      <div className="relative">
        <Arrow dir={-1} label={p.prevLabel} onClick={() => go(-1)} />
        <Arrow dir={1} label={p.nextLabel} onClick={() => go(1)} />
        <motion.div
          className="relative w-screen touch-pan-y"
          style={{ height: h + TITLE_H }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60 || info.velocity.x < -400) go(1)
            else if (info.offset.x > 60 || info.velocity.x > 400) go(-1)
          }}
        >
          {Array.from({ length: n }, (_, i) => {
            const o = ring(i)
            const a = Math.abs(o)
            if (a > 3) return null
            return (
              <motion.div
                key={i}
                className="absolute top-0 left-1/2"
                style={{ width: w, marginLeft: -w / 2, zIndex: 10 - a }}
                initial={false}
                animate={{ x: xAt(o), scale: SCALES[a], opacity: a === 0 ? 1 : a === 1 ? 0.75 : a === 2 ? 0.4 : 0 }}
                transition={spring}
              >
                {a === 0 ? (
                  <motion.div
                    ref={p.windowRef}
                    layoutId={p.layoutId(i)}
                    className={`overflow-hidden rounded-[14px] bg-white/80 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.45),0_0_0_1px_rgba(0,0,0,0.08)] backdrop-blur-xl ${p.windowClass ?? ''}`}
                  >
                    <div className="relative flex items-center px-3.5" style={{ height: TITLE_H }}>
                      <TrafficLights onClose={p.onClose} onFull={p.onFull} />
                      <span className="pointer-events-none absolute inset-x-0 truncate px-[68px] text-center text-[12px] font-medium text-black/50">
                        {p.title}
                      </span>
                    </div>
                    <div style={{ height: h }}>{p.active}</div>
                  </motion.div>
                ) : (
                  <button
                    type="button"
                    tabIndex={a === 1 ? 0 : -1}
                    aria-label={p.label(i)}
                    onClick={() => p.onSelect(i)}
                    className="block w-full cursor-pointer overflow-hidden rounded-[12px] shadow-[0_20px_50px_-20px_rgba(15,23,42,0.35)] ring-1 ring-black/5"
                    style={{ marginTop: TITLE_H / 2, height: h }}
                  >
                    {p.thumb(i)}
                  </button>
                )}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
      <div className="mt-4 flex items-center gap-1.5" aria-hidden>
        {Array.from({ length: n }, (_, i) => (
          <motion.span
            key={i}
            className="h-1.5 rounded-full bg-black/20"
            animate={{ width: i === cur ? 20 : 6, backgroundColor: i === cur ? '#1d1d1f' : 'rgba(0,0,0,0.2)' }}
            transition={spring}
          />
        ))}
      </div>
    </>
  )
}

/** Apple-style centred stat: small label, big value, small caption. */
export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: string }) {
  return (
    <div className="flex min-w-0 flex-col items-center px-2">
      <dt className="text-[12px] text-[#86868b]">{label}</dt>
      <dd className="mt-1 text-[22px] leading-none font-semibold tracking-[-0.025em] text-[#1d1d1f] sm:text-[24px]">{value}</dd>
      {sub && <dd className="mt-1.5 text-[11px] leading-snug text-[#86868b]">{sub}</dd>}
    </div>
  )
}
