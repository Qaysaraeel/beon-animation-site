import { motion } from 'motion/react'
import { brands } from '../../data/brands'
import type { BrandId } from '../../data/types'
import { Dialog } from '../../components/Dialog'
import { WindowCarousel, useWindowBox } from '../../components/WindowCarousel'
import { useLang } from '../../i18n/lang'
import { brandUi } from '../../i18n/ui'
import { BrandArt } from './brandLook'

interface Props {
  id: BrandId | null
  onClose(): void
  onNavigate(id: BrandId): void
}

export function BrandDetail({ id, onClose, onNavigate }: Props) {
  const { t } = useLang()
  const { w, h } = useWindowBox(4 / 5, 0.4, 440)
  const cur = brands.findIndex((x) => x.id === id)
  const b = cur >= 0 ? brands[cur] : null
  const no = (i: number) => String(i + 1).padStart(2, '0')

  return (
    <Dialog
      open={!!b}
      onClose={onClose}
      labelledBy="brand-title"
      closeLabel={t(brandUi.close)}
      backdrop="light"
      hideClose
      className="max-w-none"
    >
      {b && (
        <div className="flex max-h-[calc(100dvh-24px)] flex-col items-center overflow-x-hidden overflow-y-auto py-2">
          <WindowCarousel
            count={brands.length}
            cur={cur}
            onSelect={(i) => onNavigate(brands[i].id)}
            onClose={onClose}
            w={w}
            h={h}
            layoutId={(i) => `brand-${brands[i].id}`}
            label={(i) => brands[i].name}
            title={`${no(cur)} · ${b.name}`}
            active={<BrandArt b={b} big />}
            thumb={(i) => <BrandArt b={brands[i]} big />}
            prevLabel={t(brandUi.prev)}
            nextLabel={t(brandUi.next)}
          />

          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex w-full max-w-[620px] flex-col items-center px-4 text-center"
          >
            <p className="text-[12px] font-medium tracking-[0.08em] text-[#86868b] uppercase">
              Brand {no(cur)} / {no(brands.length - 1)}
            </p>
            <h2 id="brand-title" className="mt-1 text-[28px] leading-tight font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-[32px]">
              {b.name}
            </h2>
            <p className="mt-1 text-[15px] text-[#6e6e73]">{t(b.about)}</p>

            {/* palette */}
            <ul className="mt-6 grid w-full grid-cols-4" aria-label={t(brandUi.palette)}>
              {b.palette.map((p) => (
                <li key={p.hex} className="flex flex-col items-center">
                  <span className="size-9 rounded-full ring-1 ring-black/10" style={{ background: p.hex }} />
                  <span className="mt-2 text-[12px] text-[#1d1d1f]">{p.name}</span>
                  <span className="font-mono text-[11px] text-[#86868b]">{p.hex}</span>
                </li>
              ))}
            </ul>

            {/* talent + rules */}
            <div className="mt-6 grid w-full gap-5 text-left sm:grid-cols-2 sm:gap-8">
              <section>
                <h3 className="text-[12px] text-[#86868b]">{t(brandUi.talent)}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-[#1d1d1f]">{t(b.talent)}</p>
              </section>
              <section>
                <h3 className="text-[12px] text-[#86868b]">{t(brandUi.rules)}</h3>
                <ol className="mt-1 grid gap-1">
                  {b.rules.map((r, i) => (
                    <li key={i} className="flex gap-2 text-[14px] leading-relaxed text-[#1d1d1f]">
                      <span className="text-[#86868b] tabular-nums">{i + 1}.</span>
                      <span>{t(r)}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </motion.div>
        </div>
      )}
    </Dialog>
  )
}
