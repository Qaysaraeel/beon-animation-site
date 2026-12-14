import { useEffect, useState } from 'react'
import { useLang } from '../../i18n/lang'
import { homeUi } from '../../i18n/ui'

/** Types a line, holds, deletes, moves to the next. Reduced motion: swaps whole lines. */
export function HeroText({ still }: { still: boolean }) {
  const { t } = useLang()
  const lines = homeUi.heroLines.map(t)
  const [i, setI] = useState(0)
  const [n, setN] = useState(still ? Infinity : 0)
  const [del, setDel] = useState(false)
  const line = lines[i % lines.length]

  useEffect(() => {
    if (still) {
      const id = window.setTimeout(() => setI((v) => v + 1), 3500)
      return () => window.clearTimeout(id)
    }
    let delay = del ? 28 : 55
    if (!del && n >= line.length) delay = 1800
    const id = window.setTimeout(() => {
      if (!del && n >= line.length) setDel(true)
      else if (del && n <= 0) {
        setDel(false)
        setI((v) => v + 1)
      } else setN((v) => v + (del ? -1 : 1))
    }, delay)
    return () => window.clearTimeout(id)
  }, [n, del, line.length, still, i])

  return (
    <p aria-hidden className="h-7 text-[17px] text-[#5b6b8c]">
      {still ? line : line.slice(0, n)}
      {!still && <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-[#5b6b8c]" />}
    </p>
  )
}
