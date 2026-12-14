import { AvatarSlot } from '../avatar/GlidingAvatar'
import { useLang } from '../i18n/lang'
import { docsUi } from '../i18n/ui'
import { SectionHead, Setup } from './docs/Setup'
import { Stepper } from './docs/Stepper'

export function Docs() {
  const { t } = useLang()
  return (
    <section className="mx-auto w-full max-w-[720px] px-4 pt-20 pb-16 sm:pt-24">
      <div className="mb-3 flex justify-center">
        <AvatarSlot size={72} />
      </div>
      <h1 className="text-center text-4xl font-semibold tracking-[-0.035em] text-[#1d1d1f] sm:text-5xl">{t(docsUi.title)}</h1>
      <p className="mt-2 mb-10 text-center text-[17px] text-[#6e6e73]">{t(docsUi.sub)}</p>
      <Setup />
      <div className="mt-14">
        <SectionHead eyebrow={t(docsUi.flowEyebrow)} title={t(docsUi.flowTitle)} />
        <Stepper />
      </div>
    </section>
  )
}
