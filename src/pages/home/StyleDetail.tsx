import { useEffect, useRef } from 'react'
import { motion, useIsPresent } from 'motion/react'
import { styles } from '../../data/styles'
import type { StyleId } from '../../data/types'
import { Dialog } from '../../components/Dialog'
import { Stat, WindowCarousel, useWindowBox } from '../../components/WindowCarousel'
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
      data-full
      src={src}
      poster={poster}
      preload="none"
      controls
      playsInline
      className="h-full w-full bg-black object-cover"
    />
  )
}

export function StyleDetail({ id, onClose, onNavigate }: Props) {
  const { t } = useLang()
  const { w, h } = useWindowBox(9 / 16, 0.5, 600)
  const cur = styles.findIndex((s) => s.id === id)
  const s = cur >= 0 ? styles[cur] : null
  const windowRef = useRef<HTMLDivElement>(null)

  const fullscreen = () => {
    const v = windowRef.current?.querySelector('video') as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null
    if (!v) return
    if (v.requestFullscreen) v.requestFullscreen().catch(() => v.webkitEnterFullscreen?.())
    else v.webkitEnterFullscreen?.()
  }

  return (
    <Dialog
      open={!!s}
      onClose={onClose}
      labelledBy="style-title"
      closeLabel={t(homeUi.close)}
      backdrop="light"
      hideClose
      className="max-w-none"
    >
      {s && (
        <div className="flex flex-col items-center">
          <WindowCarousel
            count={styles.length}
            cur={cur}
            onSelect={(i) => onNavigate(styles[i].id)}
            onClose={onClose}
            onFull={fullscreen}
            w={w}
            h={h}
            layoutId={(i) => `card-${styles[i].id}`}
            label={(i) => styles[i].name}
            title={`${String(s.no).padStart(2, '0')} · ${s.group}`}
            active={<FullVideo key={s.id} src={s.fullSrc} poster={s.poster} />}
            thumb={(i) => <img src={styles[i].poster} alt="" draggable={false} className="block h-full w-full object-cover" />}
            prevLabel={t(homeUi.prev)}
            nextLabel={t(homeUi.next)}
            windowRef={windowRef}
          />

          {/* info under the window */}
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex w-full max-w-[560px] flex-col items-center px-4 text-center"
          >
            <p className="text-[12px] font-medium tracking-[0.08em] text-[#86868b] uppercase">
              Style {String(s.no).padStart(2, '0')} · {s.group}
            </p>
            <h2 id="style-title" className="mt-1 text-[28px] leading-tight font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-[32px]">
              {s.name}
            </h2>
            <p className="mt-1 text-[15px] text-[#6e6e73]">{t(s.tagline)}</p>

            <dl className="mt-6 grid w-full grid-cols-3">
              <Stat label={t(homeUi.statToken)} value={`${s.tokenPct[0]}–${s.tokenPct[1]}%`} sub={t(homeUi.tokenShort)} />
              <Stat label={t(homeUi.statRender)} value={t(homeUi.renderBig)} sub={t(homeUi.renderShort)} />
              <Stat label={t(homeUi.statFormat)} value={`${s.durationSec} ${t(homeUi.seconds)}`} sub={s.formats} />
            </dl>

            <p className="mt-5 text-[13px] text-[#86868b]">
              {t(homeUi.bestFor)} <span className="text-[#1d1d1f]">{s.bestFor.map((b) => t(b)).join(' · ')}</span>
            </p>
          </motion.div>
        </div>
      )}
    </Dialog>
  )
}
