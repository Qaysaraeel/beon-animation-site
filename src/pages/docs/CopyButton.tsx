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
      className="-mr-2 min-h-9 cursor-pointer rounded-md px-2 text-[13px] text-[#0066cc] transition-colors hover:bg-black/[0.04]"
    >
      <span aria-live="polite">{done ? t(docsUi.copied) : t(docsUi.copy)}</span>
    </button>
  )
}
