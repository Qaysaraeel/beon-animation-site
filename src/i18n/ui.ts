import type { I18n } from '../data/types'

export const ui = {
  navHome: { id: 'Beranda', en: 'Home' },
  navBrand: { id: 'Brand', en: 'Brands' },
  navDocs: { id: 'Dokumentasi', en: 'Docs' },
  langSwitchTo: { id: 'Switch to English', en: 'Ganti ke Bahasa Indonesia' },
  github: { id: 'Repo GitHub (privat)', en: 'GitHub repo (private)' },
} satisfies Record<string, I18n>
