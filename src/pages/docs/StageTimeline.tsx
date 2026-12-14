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
    <div className="mt-5">
      <div role="tablist" aria-label={t(docsUi.stage)} className="relative grid grid-cols-6 rounded-[10px] bg-black/[0.05] p-0.5">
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
            className="relative min-h-9 cursor-pointer rounded-[8px] px-1 text-[12px] text-[#1d1d1f] sm:text-[13px]"
          >
            {i === cur && (
              <motion.span layoutId="stage-pill" className="absolute inset-0 rounded-[8px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)]" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
            )}
            <span className="relative block leading-tight">
              <span className="tabular-nums sm:hidden">{st.no}</span>
              <span className="hidden sm:inline">{t(st.name)}</span>
              <span className="sr-only sm:hidden">{t(st.name)}</span>
            </span>
          </button>
        ))}
      </div>
      <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${s.no}`} className="mt-4 min-h-[76px] sm:min-h-[48px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={s.no}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div>
              <p className="text-[12px] text-[#86868b]">{t(docsUi.claudeSends)}</p>
              <p className="mt-0.5 text-[15px] text-[#1d1d1f]">{t(s.claudeSends)}</p>
            </div>
            <div>
              <p className="text-[12px] text-[#86868b]">{t(docsUi.youReply)}</p>
              <p className="mt-0.5 text-[15px] text-[#1d1d1f]">{t(s.youReply)}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
