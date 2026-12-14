import type { BrandItem } from './types'

// Condensed from Beon Animation/.claude/skills/beon-brand-*/SKILL.md
export const brands: BrandItem[] = [
  {
    id: 'jh',
    name: 'Jagoan Hosting',
    logo: '/brand/jh.svg',
    palette: [
      { name: 'Jagoan Orange', hex: '#F15A24' },
      { name: 'Ink Black', hex: '#121820' },
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Abu terang', hex: '#EBEEF2' },
    ],
    about: { id: 'Hosting, domain, cloud/VPS, dan edukasi IT.', en: 'Hosting, domains, cloud/VPS and IT education.' },
    talent: {
      id: 'Rambut spiky, jaket hitam kerah oranye. Perannya pemberi ilmu.',
      en: 'Spiky hair, black jacket with an orange collar. The one who teaches.',
    },
    rules: [
      { id: 'JH pemberi ilmu, bukan contoh buruk.', en: 'JH teaches; it is never the bad example.' },
      { id: 'Server tetap karakter server yang bermuka.', en: 'Servers stay servers, with faces and moods.' },
      { id: 'Konsep teknis jadi benda fisik: website = toko.', en: 'Tech becomes physical: a website is a shop.' },
    ],
  },
  {
    id: 'mebiso',
    name: 'Mebiso',
    logo: '/brand/mebiso.svg',
    palette: [
      { name: 'Navy', hex: '#092647' },
      { name: 'Biru', hex: '#036CC5' },
      { name: 'Kuning', hex: '#FFDB21' },
      { name: 'Off-white', hex: '#F7F7F7' },
    ],
    about: {
      id: 'Perlindungan dan penelusuran HKI, khususnya merek dagang.',
      en: 'IP protection and search, mainly trademarks.',
    },
    talent: {
      id: 'Belum ada talent resmi. Arah: konsultan merek ramah, navy + aksen kuning.',
      en: 'No official talent yet. Direction: a friendly brand consultant in navy with yellow accents.',
    },
    rules: [
      { id: 'Mebiso pelindung dan penasihat.', en: 'Mebiso is the protector and advisor.' },
      { id: 'Contoh merek di animasi selalu fiktif.', en: 'Example brands are always fictional.' },
      { id: 'Tidak menjanjikan merek pasti diterima.', en: 'Never promise a trademark will be approved.' },
    ],
  },
  {
    id: 'ngalup',
    name: 'Ngalup.co',
    logo: '/brand/ngalup.svg',
    palette: [
      { name: 'Biru', hex: '#1454B6' },
      { name: 'Navy', hex: '#0B376A' },
      { name: 'Kuning', hex: '#FDC346' },
      { name: 'Off-white', hex: '#F7F7F7' },
    ],
    about: {
      id: 'Ekosistem startup dan komunitas di Malang.',
      en: 'The startup and community ecosystem in Malang.',
    },
    talent: {
      id: 'Belum ada talent resmi. Arah: host komunitas energik, hoodie biru + lanyard kuning.',
      en: 'No official talent yet. Direction: an energetic community host, blue hoodie and yellow lanyard.',
    },
    rules: [
      { id: 'Ngalup penghubung dan pemandu ekosistem.', en: 'Ngalup connects and guides the ecosystem.' },
      { id: 'Komunitas = titik-titik yang tersambung.', en: 'Community = connected dots, like the logo mark.' },
      { id: 'Startup dan mitra di contoh selalu fiktif.', en: 'Example startups and partners are always fictional.' },
    ],
  },
]
