import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { docSteps } from '../../data/docs'
import { useLang } from '../../i18n/lang'
import { CopyButton } from './CopyButton'
import { StageTimeline } from './StageTimeline'

const EASE = [0.32, 0.72, 0, 1] as const

export function Stepper() {
  const { t } = useLang()
  const [open, setOpen] = useState(1)
  return (
    <ol className="divide-y divide-black/[0.06] overflow-hidden rounded-[18px] bg-white/85 ring-1 ring-black/[0.06] backdrop-blur">
      {docSteps.map((s) => {
        const isOpen = open === s.no
        return (
          <li key={s.no}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`step-${s.no}`}
              onClick={() => setOpen(isOpen ? 0 : s.no)}
              className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-black/[0.015] sm:px-6 sm:py-5"
            >
              <span className="w-6 shrink-0 text-[13px] text-[#86868b] tabular-nums">{String(s.no).padStart(2, '0')}</span>
              <span className="flex-1 text-[17px] font-semibold tracking-[-0.02em] text-[#1d1d1f] sm:text-[19px]">{t(s.title)}</span>
              <motion.svg
                viewBox="0 0 16 16"
                className="size-4 shrink-0 text-[#86868b]"
                aria-hidden
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <path d="m3.5 6 4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </motion.svg>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`step-${s.no}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ height: { duration: 0.45, ease: EASE }, opacity: { duration: 0.25 } }}
                  className="overflow-hidden"
                >
                  <div className="pr-5 pb-6 pl-[60px] sm:pr-6 sm:pl-[64px]">
                    <p className="text-[15px] leading-relaxed text-[#6e6e73]">{t(s.body)}</p>
                    {s.example && (
                      <div className="mt-4 rounded-xl bg-[#f5f5f7]">
                        <div className="flex items-center justify-between gap-2 px-4 pt-2.5">
                          <span className="text-[12px] text-[#86868b]">{s.example.kind === 'folder' ? 'folder' : 'prompt'}</span>
                          <CopyButton text={s.example.text} />
                        </div>
                        <pre className="overflow-x-auto px-4 pt-1 pb-4 font-mono text-[12px] leading-relaxed whitespace-pre text-[#1d1d1f] sm:text-[13px]">
                          <code>{s.example.text}</code>
                        </pre>
                      </div>
                    )}
                    {s.no === 3 && <StageTimeline />}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ol>
  )
}
