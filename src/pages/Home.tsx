import { useCallback, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import type { StyleId } from '../data/types'
import { PixelAvatar } from '../avatar/PixelAvatar'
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
  const [ready, setReady] = useState(false)
  const onLoaded = useCallback(() => {
    setReady(true)
    setBubble(1)
  }, [])
  const bubbles = homeUi.bubbles

  const avatar = (size: number) => (
      <button
        type="button"
        onClick={() => setBubble((b) => (b + 1) % bubbles.length)}
        className="group relative cursor-pointer rounded-3xl"
        aria-label={t(bubbles[(bubble + 1) % bubbles.length])}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={bubble}
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.95 }}
            aria-live="polite"
            className="absolute -top-12 left-1/2 -translate-x-1/2 rounded-xl bg-card px-3.5 py-1.5 text-[15px] whitespace-nowrap shadow-[0_6px_20px_-8px_rgba(15,23,42,0.25)] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-card"
          >
            {t(bubbles[bubble])}
          </motion.span>
        </AnimatePresence>
        <motion.span
          className="block"
          whileHover={still ? undefined : { rotate: [0, -4, 4, 0], transition: { duration: 0.5 } }}
          whileTap={{ scale: 0.94 }}
        >
          <PixelAvatar size={size} />
        </motion.span>
      </button>
  )

  const hero = (
    <div className="pointer-events-none flex flex-col items-center gap-3 text-center [&>*]:pointer-events-auto">
      {avatar(200)}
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
        {desktop ? (
          <>
            <FloatingCards selected={selected} onSelect={setSelected} layout="scatter" still={still} />
            <div className="pointer-events-none absolute inset-0 grid place-items-center pt-10">{hero}</div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-10 px-4 pt-16">
            <div className="relative aspect-square w-full max-w-[420px]">
              <FloatingCards selected={selected} onSelect={setSelected} layout="orbit" still={still} />
              <div className="pointer-events-none absolute inset-0 grid place-items-center [&>*]:pointer-events-auto">
                {avatar(116)}
              </div>
            </div>
            <div className="text-center">
              <h1 className="sr-only">{t(homeUi.heroTitle)}</h1>
              <HeroText still={still} />
            </div>
          </div>
        )}
      </section>
      <StyleDetail id={selected} onClose={() => setSelected(null)} onNavigate={setSelected} />
    </LayoutGroup>
  )
}
