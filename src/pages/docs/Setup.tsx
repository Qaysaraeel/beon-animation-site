import { brands } from '../../data/brands'
import { installCmd, setupItems } from '../../data/docs'
import { styles } from '../../data/styles'
import { useLang } from '../../i18n/lang'
import { docsUi } from '../../i18n/ui'
import { CodeBlock } from './CodeBlock'
import { toolIcons } from './toolIcons'

export function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-4 px-1">
      <p className="text-[12px] font-medium tracking-[0.08em] text-[#86868b] uppercase">{eyebrow}</p>
      <h2 className="mt-1 text-[22px] font-semibold tracking-[-0.025em] text-[#1d1d1f] sm:text-[24px]">{title}</h2>
    </div>
  )
}

function ToolIcon({ name, dim }: { name: string; dim?: boolean }) {
  const ic = toolIcons[name]
  if (!ic) return null
  return (
    <span
      aria-hidden
      className={`grid size-9 shrink-0 place-items-center rounded-[10px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.06] ${dim ? 'opacity-60' : ''}`}
    >
      <svg viewBox="0 0 24 24" className="size-[18px]" fill={ic.color}>
        <path d={ic.d} />
      </svg>
    </span>
  )
}

const Chip = ({ children }: { children: string }) => (
  <li className="rounded-full bg-black/[0.05] px-2.5 py-1 font-mono text-[12px] text-[#1d1d1f]">{children}</li>
)

/** Tools to install, the install commands, and the skills that ship with the repo. */
export function Setup() {
  const { t } = useLang()
  return (
    <div className="grid gap-5">
      <SectionHead eyebrow={t(docsUi.setupEyebrow)} title={t(docsUi.setupTitle)} />

      <ul className="-mt-1 grid overflow-hidden rounded-[18px] bg-white/85 ring-1 ring-black/[0.06] backdrop-blur sm:grid-cols-2">
        {setupItems.map((it, i) => (
          <li
            key={it.name}
            className={`border-black/[0.06] px-5 py-4 sm:px-6 ${i > 0 ? 'border-t' : ''} ${i === 1 ? 'sm:border-t-0' : ''} ${i % 2 === 1 ? 'sm:border-l' : ''}`}
          >
            <div className="flex gap-3.5">
              <ToolIcon name={it.name} dim={it.optional} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className={`text-[15px] font-semibold tracking-[-0.015em] ${it.optional ? 'text-[#6e6e73]' : 'text-[#1d1d1f]'}`}>{it.name}</span>
                  <span className="shrink-0 text-[12px] text-[#86868b] tabular-nums">{t(it.version)}</span>
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-[#6e6e73]">{t(it.use)}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <CodeBlock label={t(docsUi.installTitle)} text={installCmd} />

      <div className="rounded-[18px] bg-white/85 px-5 py-5 ring-1 ring-black/[0.06] backdrop-blur sm:px-6">
        <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">{t(docsUi.skillsTitle)}</h3>
        <p className="mt-1 text-[13px] leading-relaxed text-[#6e6e73]">{t(docsUi.skillsNote)}</p>
        <p className="mt-4 text-[12px] text-[#86868b]">{t(docsUi.skillsStyle)}</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {styles.map((s) => (
            <Chip key={s.id}>{`beon-${s.id}`}</Chip>
          ))}
        </ul>
        <p className="mt-4 text-[12px] text-[#86868b]">{t(docsUi.skillsBrand)}</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {brands.map((b) => (
            <Chip key={b.id}>{`beon-brand-${b.id}`}</Chip>
          ))}
        </ul>
      </div>
    </div>
  )
}
