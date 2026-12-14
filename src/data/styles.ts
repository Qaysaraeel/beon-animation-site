import type { I18n, StyleId, StyleItem } from './types'

const v = (id: StyleId) => ({
  loopSrc: `/videos/${id}-loop.mp4`,
  fullSrc: `/videos/${id}-full.mp4`,
  poster: `/videos/${id}-poster.jpg`,
})

const item = (
  no: number,
  id: StyleId,
  name: string,
  group: '2D' | '3D',
  tagline: I18n,
): StyleItem => ({ no, id, name, group, tokenPct: group === '3D' ? [15, 20] : [8, 12], tagline, ...v(id) })

// Taglines condensed from Beon Animation/docs/STYLES.md ("Cocok untuk").
export const styles: StyleItem[] = [
  item(1, '3d-ricks-clip', '3D Ricks Clip', '3D', {
    id: 'Dunia miniatur 3D, karakter chibi, gerak memantul.',
    en: 'A 3D miniature world, chibi characters, bouncy motion.',
  }),
  item(2, 'flat-hud-explainer', 'Flat HUD Explainer', '2D', {
    id: 'Vektor datar 2.5D + HUD. Rapi dan modern.',
    en: 'Flat 2.5D vectors + HUD. Clean and modern.',
  }),
  item(3, 'cut-paper-collage', 'Cut-Paper Collage', '2D', {
    id: 'Kertas guntingan ala stop-motion. Hangat, handmade.',
    en: 'Stop-motion cut paper. Warm and handmade.',
  }),
  item(4, 'pop-comic-page', 'Pop Comic Page', '2D', {
    id: 'Halaman komik pop di meja gambar. Ramai dan lucu.',
    en: 'A pop comic page on the drawing desk. Loud and funny.',
  }),
  item(5, 'blueprint-simulator', 'Blueprint Simulator', '2D', {
    id: 'Blueprint teknik + panel kontrol. Pas untuk topik teknis.',
    en: 'Engineering blueprint + control panel. Made for technical topics.',
  }),
  item(6, 'pixel-rpg-quest', 'Pixel RPG Quest', '2D', {
    id: 'Game pixel 16-bit. Konsep jadi mekanik RPG.',
    en: 'A 16-bit pixel game. Concepts become RPG mechanics.',
  }),
  item(7, 'ricks-stickman', 'Ricks Stickman', '2D', {
    id: 'Set 3D detail + talent stickman 2D. Komedi promo.',
    en: 'Detailed 3D sets + 2D stickman talent. Promo comedy.',
  }),
]
