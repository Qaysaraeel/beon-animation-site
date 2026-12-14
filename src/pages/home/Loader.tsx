import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { styles } from '../../data/styles'
import { useLang } from '../../i18n/lang'
import { homeUi } from '../../i18n/ui'

/** Counts up while the 7 posters load; always finishes within 4 s. */
export function Loader({ onDone }: { onDone(): void }) {
  const { t } = useLang()
  const [loaded, setLoaded] = useState(0)
  const [shown, setShown] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    styles.forEach((s) => {
      const img = new Image()
      img.onload = img.onerror = () => setLoaded((v) => v + 1)
      img.src = s.poster
    })
    const cap = window.setTimeout(() => setLoaded(styles.length), 4000)
    return () => window.clearTimeout(cap)
  }, [])

  const target = Math.round((Math.min(loaded, styles.length) / styles.length) * 100)
  useEffect(() => {
    if (shown >= 100) {
      const id = window.setTimeout(() => {
        setDone(true)
        onDone()
      }, 250)
      return () => window.clearTimeout(id)
    }
    if (shown < target) {
      const id = window.setTimeout(() => setShown((v) => Math.min(target, v + 3)), 16)
      return () => window.clearTimeout(id)
    }
  }, [shown, target, onDone])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-hidden
          exit={{ opacity: 0, y: -8 }}
          className="pointer-events-none absolute top-[18%] left-1/2 z-20 -translate-x-1/2 rounded-full bg-card/90 px-4 py-1.5 font-medium tabular-nums text-sm shadow-sm"
        >
          {t(homeUi.loading)} {shown}%
        </motion.div>
      )}
    </AnimatePresence>
  )
}
