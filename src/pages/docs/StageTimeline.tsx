import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { stages } from '../../data/docs'
import { useLang } from '../../i18n/lang'
import { docsUi } from '../../i18n/ui'

export function StageTimeline() {
  const { t } = useLang()
  const [cur, setCur] = useState(0)
  const s = stages[cur]
  return (
    <div className="mt-4">
      <div role="tablist" aria-label={t(docsUi.stage)} className="relative grid grid-cols-6 gap-1 rounded-2xl bg-muted p-1">
        {stages.map((st, i) => (
          <button
            key={st.no}
            role="tab"
            id={`stage-tab-${st.no}`}
            aria-selected={i === cur}
            aria-controls="stage-panel"
            onClick={() => setCur(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') setCur((v) => Math.min(stages.length - 1, v + 1))
              if (e.key === 'ArrowLeft') setCur((v) => Math.max(0, v - 1))
            }}
            className="relative min-h-11 cursor-pointer rounded-xl px-1 text-xs sm:text-sm"
          >
            {i === cur && (
              <motion.span layoutId="stage-pill" className="absolute inset-0 rounded-xl bg-card shadow-sm" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
            )}
            <span className="relative flex flex-col items-center leading-tight">
              <span className="font-medium tabular-nums">{st.no}</span>
              <span className="hidden sm:block">{t(st.name)}</span>
              <span className="sr-only sm:hidden">{t(st.name)}</span>
            </span>
          </button>
        ))}
      </div>
      <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${s.no}`} className="mt-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={s.no}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
            className="grid gap-2 sm:grid-cols-2"
          >
            <div className="rounded-xl bg-card p-3 ring-1 ring-border">
              <p className="font-medium tabular-nums text-xs text-muted-foreground">{t(docsUi.claudeSends)}</p>
              <p>{t(s.claudeSends)}</p>
            </div>
            <div className="rounded-xl bg-card p-3 ring-1 ring-border">
              <p className="font-medium tabular-nums text-xs text-muted-foreground">{t(docsUi.youReply)}</p>
              <p>{t(s.youReply)}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
