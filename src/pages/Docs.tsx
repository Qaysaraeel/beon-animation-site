import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { AvatarSlot } from '../avatar/GlidingAvatar'
import { brands } from '../data/brands'
import { docSteps, installCmd, setupItems, stages } from '../data/docs'
import { styles } from '../data/styles'
import { useLang } from '../i18n/lang'
import { docsUi } from '../i18n/ui'
import { CodeBlock } from './docs/CodeBlock'
import { toolIcons } from './docs/toolIcons'
import { useDesktop } from './home/useMedia'

const EASE = [0.22, 1, 0.36, 1] as const

/** Small grey caption that opens each block, like the reference's "My experience". */
const Caption = ({ children }: { children: ReactNode }) => (
  <h2 className="text-center text-[15px] text-[#86868b]">{children}</h2>
)

/** Two columns that flank the sticky avatar: left aligned right, right column dropped a bit. */
function Flank({ items }: { items: { key: string; title: string; sub: ReactNode }[] }) {
  const left = items.filter((_, i) => i % 2 === 0)
  const right = items.filter((_, i) => i % 2 === 1)
  const col = (list: typeof items, side: 'l' | 'r') => (
    <div className={`flex flex-col gap-12 sm:gap-16 ${side === 'l' ? 'items-end text-right' : 'pt-12 sm:pt-14'}`}>
      {list.map((it) => (
        <motion.div
          key={it.key}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-[260px]"
        >
          <p className="text-[14px] leading-tight font-medium text-[#1d1d1f] sm:text-[16px]">{it.title}</p>
          <div className="mt-1.5 text-[12px] leading-snug text-[#1d1d1f]/45 sm:text-[14px]">{it.sub}</div>
        </motion.div>
      ))}
    </div>
  )
  return (
    <div className="mt-12 grid grid-cols-2 gap-x-[120px] sm:gap-x-[200px]">
      {col(left, 'l')}
      {col(right, 'r')}
    </div>
  )
}

function ToolTile({ name }: { name: string }) {
  const ic = toolIcons[name]
  return (
    <li title={name} className="group">
      <span className="grid size-10 place-items-center rounded-[9px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.06] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 sm:size-11">
        <svg viewBox="0 0 24 24" className="size-5" fill={ic?.color} role="img" aria-label={name}>
          <path d={ic?.d} />
        </svg>
      </span>
    </li>
  )
}

export function Docs() {
  const { t } = useLang()
  const desktop = useDesktop()
  const avatar = desktop ? 150 : 104
  const half = Math.ceil(setupItems.length / 2)

  return (
    <div className="pb-10">
      {/* everything in here scrolls past the avatar, which stays put */}
      <section className="relative mx-auto w-full max-w-[860px] px-4 pt-[30vh] pb-[28vh]">
        <div className="sticky top-[30%] z-[2] mx-auto w-fit">
          <AvatarSlot size={avatar} follow />
        </div>

        <h1 className="sr-only">{t(docsUi.title)}</h1>
        <p className="relative mx-auto mt-10 max-w-[640px] text-center text-[24px] leading-[1.08] font-medium tracking-[-0.03em] text-[#1d1d1f] sm:text-[32px]">
          {t(docsUi.intro)}
        </p>
        <button
          type="button"
          onClick={() => document.getElementById('alur')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="absolute top-[calc(100dvh-84px)] left-1/2 z-[3] inline-flex -translate-x-1/2 cursor-pointer items-center gap-1.5 rounded-[9px] bg-[#1d1d1f] px-3.5 py-2 text-[13px] text-white transition-transform hover:-translate-x-1/2 hover:-translate-y-0.5"
        >
          {t(docsUi.scroll)}
          <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
            <path d="M6 2v8m0 0L2.5 6.5M6 10l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>

        {/* workflow */}
        <div id="alur" className="scroll-mt-[20vh] pt-[48vh]">
          <Caption>{t(docsUi.flowTitle)}</Caption>
          <Flank
            items={docSteps.map((s) => ({
              key: `s${s.no}`,
              title: `${s.no}. ${t(s.title)}`,
              sub: t(s.body),
            }))}
          />
        </div>

        {/* stages */}
        <div className="pt-[24vh]">
          <Caption>{t(docsUi.stagesTitle)}</Caption>
          <Flank
            items={stages.map((s) => ({
              key: `t${s.no}`,
              title: `${s.no} · ${t(s.name)}`,
              sub: (
                <>
                  <span className="block">{t(s.claudeSends)}</span>
                  <span className="block italic">{t(s.youReply)}</span>
                </>
              ),
            }))}
          />
        </div>

        {/* tools: the row splits in the middle to make room for the avatar */}
        <div className="flex flex-col items-center pt-[24vh]">
          <Caption>{t(docsUi.toolsTitle)}</Caption>
          <ul
            aria-label={t(docsUi.toolsTitle)}
            className="mt-10 flex max-w-[300px] flex-wrap items-center justify-center gap-2 rounded-[12px] sm:max-w-none sm:flex-nowrap border border-white bg-white/40 p-2.5 shadow-[0_12px_33px_-18px_rgba(16,54,99,0.6)] backdrop-blur-md"
          >
            {setupItems.map((it, i) => (
              <span key={it.name} className="contents">
                {i === half && <li aria-hidden className="hidden sm:block" style={{ width: avatar - 24 }} />}
                <ToolTile name={it.name} />
              </span>
            ))}
          </ul>
          <p className="mt-4 text-center text-[12px] text-[#86868b] sm:text-[13px]">{t(docsUi.toolsNote)}</p>
        </div>

        {/* bundled skills */}
        <div className="pt-[24vh]">
          <Caption>{t(docsUi.skillsTitle)}</Caption>
          <Flank
            items={[
              { key: 'k-style', title: t(docsUi.skillsStyle), sub: <SkillList names={styles.map((s) => `beon-${s.id}`)} /> },
              { key: 'k-brand', title: t(docsUi.skillsBrand), sub: <SkillList names={brands.map((b) => `beon-brand-${b.id}`)} /> },
            ]}
          />
        </div>
      </section>

      {/* after the avatar lets go: what to type */}
      <section className="mx-auto grid w-full max-w-[640px] gap-4 px-4">
        <Caption>{t(docsUi.startTitle)}</Caption>
        <CodeBlock label={t(docsUi.installTitle)} text={installCmd} />
        {docSteps
          .filter((s) => s.example)
          .map((s) => (
            <CodeBlock key={s.no} label={s.example!.kind === 'folder' ? 'folder' : 'prompt'} text={s.example!.text} />
          ))}
      </section>
    </div>
  )
}

function SkillList({ names }: { names: string[] }) {
  return (
    <ul className="grid gap-0.5 font-mono text-[10px] break-all sm:text-[12px] sm:break-normal">
      {names.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
  )
}
