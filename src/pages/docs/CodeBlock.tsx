import { CopyButton } from './CopyButton'

/** Light grey code panel with a label and a Salin link. */
export function CodeBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl bg-[#f5f5f7]">
      <div className="flex items-center justify-between gap-2 px-4 pt-2.5">
        <span className="text-[12px] text-[#86868b]">{label}</span>
        <CopyButton text={text} />
      </div>
      <pre className="overflow-x-auto px-4 pt-1 pb-4 font-mono text-[12px] leading-relaxed whitespace-pre text-[#1d1d1f] sm:text-[13px]">
        <code>{text}</code>
      </pre>
    </div>
  )
}
