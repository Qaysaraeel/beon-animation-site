import { NavLink } from 'react-router'
import { motion } from 'motion/react'
import { useLang } from '../i18n/lang'
import { ui } from '../i18n/ui'
import { Logo } from './Logo'

const GITHUB = 'https://github.com/Qaysaraeel/beon-animation'

const links = [
  { to: '/', label: ui.navHome },
  { to: '/brand', label: ui.navBrand },
  { to: '/dokumentasi', label: ui.navDocs },
] as const

export function Navbar() {
  const { lang, setLang, t } = useLang()
  const next = lang === 'id' ? 'en' : 'id'
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-2 p-2.5 sm:gap-3 sm:p-5">
      <nav
        aria-label="Main"
        className="flex items-center gap-1 rounded-2xl border border-border bg-card/80 p-1 shadow-sm backdrop-blur"
      >
        <NavLink to="/" aria-label="Qaysar" className="hidden py-1 sm:inline-flex">
          <Logo />
        </NavLink>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className="relative rounded-xl px-2.5 py-2 text-[13px] sm:px-3 sm:text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl bg-muted"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative inline-flex items-center gap-1.5">
                  <svg viewBox="0 0 8 8" className="size-2 opacity-50" aria-hidden>
                    <path d="M2.5 1.5 5 4 2.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                  {t(l.label)}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <span className="hidden min-h-11 items-center gap-2 rounded-xl border border-border bg-card/80 px-3 text-sm backdrop-blur lg:inline-flex">
          <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.2)]" aria-hidden />
          {t(ui.status)}
        </span>
        <button
          type="button"
          onClick={() => setLang(next)}
          aria-label={t(ui.langSwitchTo)}
          className="min-h-11 min-w-11 cursor-pointer rounded-xl border border-border bg-card/80 px-2 text-sm font-medium backdrop-blur transition-colors hover:bg-muted"
        >
          {next.toUpperCase()}
        </button>
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub — ${t(ui.github)}`}
          className="grid size-11 place-items-center rounded-xl bg-primary text-on-primary transition-transform hover:-translate-y-0.5"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
            <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
          </svg>
        </a>
      </div>
    </header>
  )
}
