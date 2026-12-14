export type Lang = 'id' | 'en'
export type I18n = Record<Lang, string>

export type StyleId =
  | '3d-ricks-clip'
  | 'flat-hud-explainer'
  | 'cut-paper-collage'
  | 'pop-comic-page'
  | 'blueprint-simulator'
  | 'pixel-rpg-quest'
  | 'ricks-stickman'

export interface StyleItem {
  id: StyleId
  no: number
  name: string
  group: '2D' | '3D'
  tokenPct: [number, number]
  tagline: I18n
  /** two "best for" chips, from Beon Animation/docs/STYLES.md "Memilih style" */
  bestFor: [I18n, I18n]
  /** aspect ratios delivered */
  formats: string
  durationSec: number
  loopSrc: string
  fullSrc: string
  poster: string
}

export type BrandId = 'jh' | 'mebiso' | 'ngalup'
export interface BrandItem {
  id: BrandId
  name: string
  logo: string
  palette: { name: string; hex: string }[]
  about: I18n
  talent: I18n
  rules: I18n[]
}

export interface DocStep {
  no: 1 | 2 | 3 | 4
  title: I18n
  body: I18n
  example?: { kind: 'folder' | 'command'; text: string }
}

export interface Stage {
  no: 0 | 1 | 2 | 3 | 4 | 5
  name: I18n
  claudeSends: I18n
  youReply: I18n
}
