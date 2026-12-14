import { TalkingAvatar } from '../avatar/TalkingAvatar'
import { useState } from 'react'
import { LayoutGroup } from 'motion/react'
import type { BrandId } from '../data/types'
import { useLang } from '../i18n/lang'
import { brandUi } from '../i18n/ui'
import { BrandDetail } from './brand/BrandDetail'
import { Clothesline } from './brand/Clothesline'

export function Brand() {
  const { t } = useLang()
  const [open, setOpen] = useState<BrandId | null>(null)
  return (
    <LayoutGroup>
      <section className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col items-center px-4 pt-20 sm:pt-24">
        <div className="mb-3 flex justify-center">
          <TalkingAvatar size={72} bubbles={brandUi.bubbles} />
        </div>
        <h1 className="font-heading text-4xl font-medium tracking-tight sm:text-5xl">{t(brandUi.title)}</h1>
        <p className="mt-2 text-center text-muted-foreground">{t(brandUi.sub)}</p>
        <div className="mt-10 w-full">
          <Clothesline open={open} onOpen={setOpen} />
        </div>
        <p className="font-medium tabular-nums text-xs text-muted-foreground">{t(brandUi.hint)}</p>
      </section>
      <BrandDetail id={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </LayoutGroup>
  )
}
