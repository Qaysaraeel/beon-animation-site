import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'

interface Props {
  open: boolean
  onClose(): void
  labelledBy: string
  closeLabel: string
  children: ReactNode
  className?: string
  /** 'dark' dims the page; 'light' frosts it (Apple-style sheet) */
  backdrop?: 'dark' | 'light'
  /** hide the built-in × when the content has its own close control */
  hideClose?: boolean
}

const FOCUSABLE = 'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'

/** Modal dialog: focus trap, Esc / backdrop / × close, focus restore, scroll lock. */
export function Dialog(props: Props) {
  // Remember the trigger during render: child effects run before ours and would steal focus first.
  const trigger = useRef<HTMLElement | null>(null)
  if (props.open && !trigger.current) trigger.current = document.activeElement as HTMLElement | null
  const onCloseRef = useRef(props.onClose)
  onCloseRef.current = props.onClose
  useLayoutEffect(() => {
    if (!props.open && trigger.current) {
      trigger.current.focus?.()
      trigger.current = null
    }
    // Closed by Esc/×/backdrop: drop the history entry we pushed on open.
    if (!props.open && window.history.state?.beonDialog) window.history.back()
  }, [props.open])
  // Phone Back button closes the dialog instead of leaving the page.
  useEffect(() => {
    if (!props.open) return
    if (!window.history.state?.beonDialog) window.history.pushState({ ...window.history.state, beonDialog: true }, '')
    const onPop = () => onCloseRef.current()
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [props.open])
  return createPortal(<AnimatePresence>{props.open && <Inner {...props} />}</AnimatePresence>, document.body)
}

function Inner({ onClose, labelledBy, closeLabel, children, className = '', backdrop = 'dark', hideClose }: Props) {
  const panel = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !panel.current) return
      const els = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      if (!els.length) return
      const first = els[0]
      const last = els[els.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || !panel.current.contains(active))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (active === last || !panel.current.contains(active))) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [])

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-3 sm:p-6">
      <motion.div
        data-testid="dialog-backdrop"
        className={`absolute inset-0 ${backdrop === 'light' ? 'bg-[#f5f5f7]/75 backdrop-blur-2xl backdrop-saturate-150' : 'bg-primary/40 backdrop-blur-sm'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
        onClick={() => onCloseRef.current()}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`relative max-h-full w-full ${className}`}
      >
        {!hideClose && <button
          type="button"
          onClick={() => onCloseRef.current()}
          aria-label={closeLabel}
          className="absolute -top-2 -right-2 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-card text-foreground shadow-md transition-transform hover:scale-105 sm:-top-3 sm:-right-3"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>}
        {children}
      </div>
    </div>
  )
}
