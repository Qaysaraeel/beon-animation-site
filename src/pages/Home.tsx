import { useCallback, useState } from 'react'
import { LayoutGroup, motion } from 'motion/react'
import type { StyleId } from '../data/types'
import { TalkingAvatar } from '../avatar/TalkingAvatar'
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
  const [ready, setReady] = useState(false)
  const onLoaded = useCallback(() => setReady(true), [])
  const hero = (
    <div className="pointer-events-none flex flex-col items-center gap-3 text-center [&>*]:pointer-events-auto">
      <TalkingAvatar size={desktop ? 200 : 128} bubbles={homeUi.bubbles} active={ready} />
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
