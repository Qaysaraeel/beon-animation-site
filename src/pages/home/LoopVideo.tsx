import { useEffect, useRef } from 'react'
import type { StyleItem } from '../../data/types'

/** Muted looping preview; paused while off-screen or while the tab is hidden. */
export function LoopVideo({ s, className = '' }: { s: StyleItem; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    let visible = true
    const sync = () => {
      if (visible && !document.hidden) v.play().catch(() => {})
      else v.pause()
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    })
    io.observe(v)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])
  return (
    <video
      ref={ref}
      data-loop
      src={s.loopSrc}
      poster={s.poster}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      aria-hidden
      className={`pointer-events-none h-full w-full object-cover ${className}`}
    />
  )
}
