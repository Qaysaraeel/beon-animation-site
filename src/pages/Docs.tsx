import { useLang } from '../i18n/lang'
import { docsUi } from '../i18n/ui'
import { Stepper } from './docs/Stepper'

export function Docs() {
  const { t } = useLang()
  return (
    <section className="mx-auto w-full max-w-3xl px-4 pt-28 pb-16 sm:pt-32">
      <h1 className="text-center font-heading text-4xl font-semibold tracking-tight sm:text-5xl">{t(docsUi.title)}</h1>
      <p className="mt-2 mb-10 text-center text-muted-foreground">{t(docsUi.sub)}</p>
      <Stepper />
    </section>
  )
}
