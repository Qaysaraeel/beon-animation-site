import { motion } from 'motion/react'
import { styles } from '../../data/styles'
import type { StyleId } from '../../data/types'
import { useLang } from '../../i18n/lang'
import { homeUi } from '../../i18n/ui'
import { LoopVideo } from './LoopVideo'

// Desktop anchor slots (% of stage, card centre) — kept outside the hero box (≈35–65% x, 22–82% y).
const SLOTS: [number, number, number][] = [
  [13, 26, 124],
  [29, 13, 104],
  [72, 14, 112],
  [88, 33, 128],
  [86, 74, 108],
  [64, 86, 100],
  [16, 74, 116],
]

// Deterministic pseudo-random drift per card, so it looks organic but is stable between renders.
const drift = (i: number) => {
  const r = (n: number) => Math.sin(i * 97.13 + n * 13.7) * 0.5 + 0.5
  return {
    x: [0, (r(1) - 0.5) * 24, (r(2) - 0.5) * 24, 0],
    y: [0, (r(3) - 0.5) * 24, (r(4) - 0.5) * 24, 0],
    rotate: [(r(5) - 0.5) * 6, (r(6) - 0.5) * 6, (r(5) - 0.5) * 6],
    duration: 7 + r(7) * 4,
  }
}

interface Props {
  selected: StyleId | null
  onSelect(id: StyleId): void
  layout: 'scatter' | 'orbit'
  still: boolean
}

export function FloatingCards({ selected, onSelect, layout, still }: Props) {
  const { t } = useLang()
  const n = styles.length
  return (
    <div className={layout === 'orbit' ? 'absolute inset-0' : 'absolute inset-0'}>
      <motion.div
        className="absolute inset-0"
        animate={layout === 'orbit' && !still ? { rotate: 360 } : undefined}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      >
        {styles.map((s, i) => {
          const d = drift(i)
          const pos =
            layout === 'scatter'
              ? { left: `${SLOTS[i][0]}%`, top: `${SLOTS[i][1]}%`, width: SLOTS[i][2] }
              : (() => {
                  const a = (i / n) * Math.PI * 2 - Math.PI / 2
                  return { left: `${50 + Math.cos(a) * 42}%`, top: `${50 + Math.sin(a) * 42}%`, width: 64 }
                })()
          return (
            <div key={s.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={pos}>
              <motion.div
                animate={
                  still
                    ? undefined
                    : layout === 'orbit'
                      ? { rotate: -360 }
                      : { x: d.x, y: d.y, rotate: d.rotate }
                }
                transition={
                  layout === 'orbit'
                    ? { duration: 80, repeat: Infinity, ease: 'linear' }
                    : { duration: d.duration, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }
                }
              >
                <button
                  type="button"
                  data-static={still ? 'true' : 'false'}
                  onClick={() => onSelect(s.id)}
                  aria-label={`${t(homeUi.styleWord)} ${s.no}: ${s.name}`}
                  className="group block aspect-[9/16] w-full cursor-pointer rounded-xl focus-visible:outline-offset-4"
                >
                  {selected === s.id ? (
                    <span className="block h-full w-full" />
                  ) : (
                    <motion.span
                      layoutId={`card-${s.id}`}
                      whileHover={{ scale: 1.07, rotate: 0 }}
                      whileTap={{ scale: 0.96 }}
                      className="block h-full w-full overflow-hidden rounded-xl bg-card shadow-[0_10px_30px_-12px_rgba(15,23,42,0.45)] ring-1 ring-black/5"
                    >
                      <LoopVideo s={s} />
                    </motion.span>
                  )}
                </button>
              </motion.div>
            </div>
          )
        })}
      </motion.div>
    </div>
  )
}
