import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { I18n, Lang } from '../data/types'

interface LangApi {
  lang: Lang
  setLang(l: Lang): void
  t(s: I18n): string
}

const LangContext = createContext<LangApi | null>(null)

function readSaved(): Lang {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'id'
  } catch {
    return 'id'
  }
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setState] = useState<Lang>(readSaved)
  const setLang = useCallback((l: Lang) => {
    setState(l)
    try {
      localStorage.setItem('lang', l)
    } catch {
      // private mode: keep in memory only
    }
  }, [])
  const api = useMemo<LangApi>(
    () => ({ lang, setLang, t: (s) => s[lang] || s.id }),
    [lang, setLang],
  )
  return <LangContext.Provider value={api}>{children}</LangContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang(): LangApi {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>')
  return ctx
}
