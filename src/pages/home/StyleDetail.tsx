import { useEffect, useRef } from 'react'
import { motion, useIsPresent } from 'motion/react'
import { styles } from '../../data/styles'
import type { StyleId } from '../../data/types'
import { Dialog } from '../../components/Dialog'
import { useLang } from '../../i18n/lang'
import { homeUi } from '../../i18n/ui'

interface Props {
  id: StyleId | null
  onClose(): void
  onNavigate(id: StyleId): void
}

function FullVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const present = useIsPresent()
  // Closing starts an exit animation; silence the video right away, not after it.
  useEffect(() => {
    if (!present) ref.current?.pause()
  }, [present])
  useEffect(() => {
    const v = ref.current
    v?.play().catch(() => {})
    // Unmount (close or switch style) must silence this video.
    return () => v?.pause()
  }, [])
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      preload="none"
      controls
      playsInline
      className="h-full w-full bg-primary object-contain"
    />
  )
}

export function StyleDetail({ id, onClose, onNavigate }: Props) {
  const { t } = useLang()
  const i = styles.findIndex((s) => s.id === id)
  const s = i >= 0 ? styles[i] : null
  const go = (d: number) => onNavigate(styles[(i + d + styles.length) % styles.length].id)

  useEffect(() => {
    if (!s) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'VIDEO') return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  return (
    <Dialog open={!!s} onClose={onClose} labelledBy="style-title" closeLabel={t(homeUi.close)} className="max-w-4xl">
      {s && (
        <div className="flex max-h-[90dvh] flex-col gap-4 rounded-3xl bg-card p-3 shadow-2xl sm:flex-row sm:gap-6 sm:p-4">
          <motion.div
            layoutId={`card-${s.id}`}
            className="mx-auto aspect-[9/16] h-[52dvh] shrink-0 overflow-hidden rounded-2xl sm:h-[78dvh] sm:max-h-[720px]"
          >
            <FullVideo key={s.id} src={s.fullSrc} poster={s.poster} />
          </motion.div>
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.3 }}
            className="flex min-w-0 flex-1 flex-col gap-4 overflow-y-auto px-1 pb-1 sm:py-4 sm:pr-4"
          >
            <div className="flex items-center gap-2 font-medium tabular-nums text-sm text-muted-foreground">
              <span>{String(s.no).padStart(2, '0')}</span>
              <span className="rounded-md bg-muted px-2 py-0.5 text-foreground">{s.group}</span>
            </div>
            <h2 id="style-title" className="font-heading text-3xl font-medium tracking-tight sm:text-4xl">
              {s.name}
            </h2>
            <p className="text-muted-foreground">{t(s.tagline)}</p>
            <dl className="grid gap-3">
              <div className="rounded-2xl bg-muted/70 p-4">
                <dt className="text-sm text-muted-foreground">{t(homeUi.tokenLabel)}</dt>
                <dd className="font-heading text-3xl font-medium">{`${s.tokenPct[0]}–${s.tokenPct[1]}%`}</dd>
                <dd className="text-xs text-muted-foreground">{t(homeUi.tokenNote)}</dd>
              </div>
              <div className="rounded-2xl bg-muted/70 p-4">
                <dt className="text-sm text-muted-foreground">{t(homeUi.renderLabel)}</dt>
                <dd className="font-medium">{t(homeUi.renderValue)}</dd>
              </div>
            </dl>
            <div className="mt-auto flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t(homeUi.prev)}
                className="min-h-11 flex-1 cursor-pointer rounded-xl border border-border px-4 transition-colors hover:bg-muted"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t(homeUi.next)}
                className="min-h-11 flex-1 cursor-pointer rounded-xl bg-primary px-4 text-on-primary transition-opacity hover:opacity-90"
              >
                →
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </Dialog>
  )
}
