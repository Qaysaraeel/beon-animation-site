import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { docSteps } from '../../data/docs'
import { useLang } from '../../i18n/lang'
import { CopyButton } from './CopyButton'
import { StageTimeline } from './StageTimeline'

export function Stepper() {
  const { t } = useLang()
  const [open, setOpen] = useState(1)
  return (
    <ol className="relative grid gap-3">
      {/* rail */}
      <span aria-hidden className="absolute top-6 bottom-6 left-[1.375rem] w-px bg-border" />
      {docSteps.map((s) => {
        const isOpen = open === s.no
        return (
          <li key={s.no} className="relative">
            <motion.div layout className="rounded-2xl bg-card/80 ring-1 ring-border backdrop-blur">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`step-${s.no}`}
                onClick={() => setOpen(isOpen ? 0 : s.no)}
                className="flex min-h-14 w-full cursor-pointer items-center gap-4 p-2 pr-4 text-left"
              >
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-full font-medium tabular-nums text-sm transition-colors ${isOpen ? 'bg-primary text-on-primary' : 'bg-muted text-foreground'}`}
                  style={{ marginLeft: '0.375rem' }}
                >
                  {s.no}
                </span>
                <span className="flex-1 font-heading text-lg font-medium">{t(s.title)}</span>
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} aria-hidden className="text-xl text-muted-foreground">
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`step-${s.no}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 sm:pl-14">
                      <p className="text-muted-foreground">{t(s.body)}</p>
                      {s.example && (
                        <div className="mt-3 overflow-hidden rounded-xl bg-primary text-on-primary">
                          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-1.5">
                            <span className="font-medium tabular-nums text-xs opacity-70">{s.example.kind === 'folder' ? 'folder' : 'prompt'}</span>
                            <CopyButton text={s.example.text} />
                          </div>
                          <pre className="overflow-x-auto p-3 text-xs leading-relaxed whitespace-pre sm:text-sm">
                            <code>{s.example.text}</code>
                          </pre>
                        </div>
                      )}
                      {s.no === 3 && <StageTimeline />}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </li>
        )
      })}
    </ol>
  )
}
