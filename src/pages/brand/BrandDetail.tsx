import { motion } from 'motion/react'
import { brands } from '../../data/brands'
import type { BrandId } from '../../data/types'
import { Dialog } from '../../components/Dialog'
import { useLang } from '../../i18n/lang'
import { brandUi } from '../../i18n/ui'

export function BrandDetail({ id, onClose }: { id: BrandId | null; onClose(): void }) {
  const { t } = useLang()
  const b = brands.find((x) => x.id === id)
  return (
    <Dialog open={!!b} onClose={onClose} labelledBy="brand-title" closeLabel={t(brandUi.close)} className="max-w-2xl">
      {b && (
        <motion.div
          layoutId={`brand-${b.id}`}
          className="max-h-[88dvh] overflow-y-auto rounded-3xl bg-card p-6 shadow-2xl sm:p-8"
        >
          <div className="flex items-center gap-4">
            <img src={b.logo} alt="" className="h-14 w-28 object-contain" />
            <div>
              <h2 id="brand-title" className="font-heading text-2xl font-medium sm:text-3xl">
                {b.name}
              </h2>
              <p className="text-muted-foreground">{t(b.about)}</p>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 grid gap-6"
          >
            <section>
              <h3 className="mb-2 font-medium tabular-nums text-sm text-muted-foreground">{t(brandUi.palette)}</h3>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {b.palette.map((p) => (
                  <li key={p.hex} className="overflow-hidden rounded-xl ring-1 ring-border">
                    <span className="block h-14" style={{ background: p.hex }} />
                    <span className="block px-2 py-1.5 text-xs">
                      <span className="block font-medium">{p.name}</span>
                      <span className="font-mono text-muted-foreground">{p.hex}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="mb-1 font-medium tabular-nums text-sm text-muted-foreground">{t(brandUi.talent)}</h3>
              <p>{t(b.talent)}</p>
            </section>
            <section>
              <h3 className="mb-2 font-medium tabular-nums text-sm text-muted-foreground">{t(brandUi.rules)}</h3>
              <ol className="grid gap-2">
                {b.rules.map((r, i) => (
                  <li key={i} className="flex gap-3 rounded-xl bg-muted/70 p-3">
                    <span className="font-medium tabular-nums text-accent">{i + 1}</span>
                    <span>{t(r)}</span>
                  </li>
                ))}
              </ol>
            </section>
          </motion.div>
        </motion.div>
      )}
    </Dialog>
  )
}
