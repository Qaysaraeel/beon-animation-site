import { useState } from 'react'
import { useLang } from '../../i18n/lang'
import { docsUi } from '../../i18n/ui'

export function CopyButton({ text }: { text: string }) {
  const { t } = useLang()
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setDone(true)
          window.setTimeout(() => setDone(false), 1500)
        } catch {
          // clipboard blocked: leave the text selectable instead
        }
      }}
      className="min-h-9 cursor-pointer rounded-lg bg-card/10 px-3 text-xs font-medium text-on-primary ring-1 ring-white/20 transition-colors hover:bg-card/20"
    >
      <span aria-live="polite">{done ? t(docsUi.copied) : t(docsUi.copy)}</span>
    </button>
  )
}
