import { AvatarSlot } from '../avatar/GlidingAvatar'
import { useLang } from '../i18n/lang'
import { docsUi } from '../i18n/ui'
import { Stepper } from './docs/Stepper'

export function Docs() {
  const { t } = useLang()
  return (
    <section className="mx-auto w-full max-w-3xl px-4 pt-20 pb-16 sm:pt-24">
      <div className="mb-3 flex justify-center">
        <AvatarSlot size={72} />
      </div>
      <h1 className="text-center font-heading text-4xl font-medium tracking-tight sm:text-5xl">{t(docsUi.title)}</h1>
      <p className="mt-2 mb-10 text-center text-muted-foreground">{t(docsUi.sub)}</p>
      <Stepper />
    </section>
  )
}
