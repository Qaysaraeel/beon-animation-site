import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { I18n } from '../data/types'
import { useLang } from '../i18n/lang'
import { avatarUi } from '../i18n/ui'
import { AvatarSlot, pokeAvatar } from './GlidingAvatar'

/** The clickable avatar with its speech bubble: each page passes its own lines. */
export function TalkingAvatar({
  size,
  bubbles,
  follow,
  active = true,
}: {
  size: number
  bubbles: readonly I18n[]
  follow?: boolean
  /** false while something else (the loader) has the stage: no idle nudge yet */
  active?: boolean
}) {
  const { t } = useLang()
  const [bubble, setBubble] = useState(0)
  const [say, setSay] = useState<I18n | null>(null) // overrides the cycling bubble (combo, nudge)
  const [combo, setCombo] = useState(0)
  const last = useRef(0)
  const calm = useRef<ReturnType<typeof setTimeout>>(undefined)

  // nudge once if nobody pokes the avatar for a while
  useEffect(() => {
    if (!active) return
    const id = setTimeout(() => setSay((s) => s ?? avatarUi.nudge), 9000)
    return () => clearTimeout(id)
  }, [active, bubble])

  const poke = () => {
    const now = performance.now()
    const n = now - last.current < 450 ? combo + 1 : 1
    last.current = now
    setCombo(n)
    clearTimeout(calm.current)
    if (n < 3) {
      pokeAvatar(1)
      setSay(null)
      setBubble((b) => (b + 1) % bubbles.length)
      return
    }
    const level = n >= 10 ? 2 : n >= 6 ? 1 : 0
    pokeAvatar(n >= 10 && n % 5 === 0 ? 3 : n >= 6 ? 2 : 1)
    setSay(avatarUi.combo[level])
    calm.current = setTimeout(() => {
      setCombo(0)
      setSay(n >= 6 ? avatarUi.calmDown : null)
    }, 1300)
  }
  useEffect(() => () => clearTimeout(calm.current), [])

  const text = t(say ?? bubbles[bubble])
  return (
      <button
        type="button"
        onClick={poke}
        className="group relative cursor-pointer rounded-3xl"
        aria-label={t(avatarUi.label)}
      >
        <AnimatePresence mode="popLayout">
          <motion.span
            key={text}
            initial={{ opacity: 0, y: 10, scale: 0.6, rotate: -6 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: combo >= 6 ? [0, -3, 3, 0] : 0 }}
            exit={{ opacity: 0, y: -10, scale: 0.85, transition: { duration: 0.15 } }}
            transition={{ type: 'spring', stiffness: 520, damping: 22 }}
            aria-live="polite"
            className="absolute -top-12 left-1/2 -translate-x-1/2 origin-bottom rounded-xl bg-card px-3.5 py-1.5 text-[15px] whitespace-nowrap shadow-[0_6px_20px_-8px_rgba(15,23,42,0.25)] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-card"
          >
            {[...text].map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block whitespace-pre"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.022, duration: 0.25 }}
              >
                {ch}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
        <AnimatePresence>
          {combo >= 3 && (
            <motion.span
              key="combo"
              aria-hidden
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: [1.35, 1] }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.25 }}
              className="absolute -top-3 -right-4 z-[4] rounded-full bg-[#1d1d1f] px-2 py-0.5 text-[12px] font-semibold text-white tabular-nums"
            >
              <motion.span key={combo} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block">
                ×{combo}
              </motion.span>
            </motion.span>
          )}
        </AnimatePresence>
        <AvatarSlot size={size} follow={follow} />
      </button>
  )
}
