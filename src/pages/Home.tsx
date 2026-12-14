import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import type { I18n, StyleId } from '../data/types'
import { AvatarSlot, pokeAvatar } from '../avatar/GlidingAvatar'
import { useLang } from '../i18n/lang'
import { homeUi } from '../i18n/ui'
import { FloatingCards } from './home/FloatingCards'
import { HeroText } from './home/HeroText'
import { Loader } from './home/Loader'
import { StyleDetail } from './home/StyleDetail'
import { useDesktop, useReduced } from './home/useMedia'

export function Home() {
  const { t } = useLang()
  const desktop = useDesktop()
  const still = useReduced()
  const [selected, setSelected] = useState<StyleId | null>(null)
  const [bubble, setBubble] = useState(0)
  const [say, setSay] = useState<I18n | null>(null) // overrides the cycling bubble (combo, nudge)
  const [combo, setCombo] = useState(0)
  const [ready, setReady] = useState(false)
  const last = useRef(0)
  const calm = useRef<ReturnType<typeof setTimeout>>(undefined)
  const onLoaded = useCallback(() => {
    setReady(true)
    setBubble(1)
  }, [])
  const bubbles = homeUi.bubbles

  // nudge once if nobody pokes the avatar for a while
  useEffect(() => {
    if (!ready) return
    const id = setTimeout(() => setSay((s) => s ?? homeUi.nudge), 9000)
    return () => clearTimeout(id)
  }, [ready, bubble])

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
    setSay(homeUi.combo[level])
    calm.current = setTimeout(() => {
      setCombo(0)
      setSay(n >= 6 ? homeUi.calmDown : null)
    }, 1300)
  }
  useEffect(() => () => clearTimeout(calm.current), [])

  const text = t(say ?? bubbles[bubble])
  const avatar = (size: number) => (
      <button
        type="button"
        onClick={poke}
        className="group relative cursor-pointer rounded-3xl"
        aria-label={t(bubbles[(bubble + 1) % bubbles.length])}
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
        <AvatarSlot size={size} />
      </button>
  )

  const hero = (
    <div className="pointer-events-none flex flex-col items-center gap-3 text-center [&>*]:pointer-events-auto">
      {avatar(desktop ? 200 : 128)}
      <h1 className="sr-only">{t(homeUi.heroTitle)}</h1>
      <HeroText still={still} />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        className="text-[13px] text-muted-foreground"
      >
        {t(homeUi.hint)}
      </motion.p>
    </div>
  )

  return (
    <LayoutGroup>
      <section className="relative mx-auto h-[calc(100dvh-16px)] min-h-[620px] w-full max-w-[1400px] overflow-hidden sm:h-[calc(100dvh-24px)]">
        <Loader onDone={onLoaded} />
        <FloatingCards selected={selected} onSelect={setSelected} scale={desktop ? 1 : 0.62} still={still} />
        <div className="pointer-events-none absolute inset-0 grid place-items-center pt-10">{hero}</div>
      </section>
      <StyleDetail id={selected} onClose={() => setSelected(null)} onNavigate={setSelected} />
    </LayoutGroup>
  )
}
