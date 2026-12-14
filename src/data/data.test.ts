import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { styles } from './styles'
import { brands } from './brands'
import { docSteps, stages } from './docs'

const byId = (id: string) => styles.find((s) => s.id === id)!

test('7 styles in order', () => expect(styles.map((s) => s.no)).toEqual([1, 2, 3, 4, 5, 6, 7]))

test('token ranges', () => {
  expect(byId('3d-ricks-clip').tokenPct).toEqual([15, 20])
  styles.filter((s) => s.id !== '3d-ricks-clip').forEach((s) => expect(s.tokenPct).toEqual([8, 12]))
})

test('only 3d-ricks-clip is 3D', () => {
  expect(styles.filter((s) => s.group === '3D').map((s) => s.id)).toEqual(['3d-ricks-clip'])
})

function walkI18n(v: unknown, path: string, out: string[]) {
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    if ('id' in o && 'en' in o && typeof o.id === 'string' && typeof o.en === 'string') {
      if (!o.id.trim() || !o.en.trim()) out.push(path)
      return
    }
    for (const [k, c] of Object.entries(o)) walkI18n(c, `${path}.${k}`, out)
  }
}

test('every I18n has non-empty id and en', () => {
  const bad: string[] = []
  walkI18n({ styles, brands, docSteps, stages }, 'data', bad)
  expect(bad).toEqual([])
})

test('every asset path exists in public/', () => {
  const paths = [
    ...styles.flatMap((s) => [s.loopSrc, s.fullSrc, s.poster]),
    ...brands.map((b) => b.logo),
  ]
  const missing = paths.filter((p) => !existsSync(resolve('public' + p)))
  expect(missing).toEqual([])
})

test('brand rules length 2-3, palette hex valid', () => {
  expect(brands.map((b) => b.id)).toEqual(['jh', 'mebiso', 'ngalup'])
  for (const b of brands) {
    expect(b.rules.length).toBeGreaterThanOrEqual(2)
    expect(b.rules.length).toBeLessThanOrEqual(3)
    b.palette.forEach((p) => expect(p.hex).toMatch(/^#[0-9a-f]{6}$/i))
  }
})

test('4 doc steps, 6 stages 0..5', () => {
  expect(docSteps.map((d) => d.no)).toEqual([1, 2, 3, 4])
  expect(stages.map((s) => s.no)).toEqual([0, 1, 2, 3, 4, 5])
})

test('every style has 2 best-for chips, a format and a duration', () => {
  for (const s of styles) {
    expect(s.bestFor).toHaveLength(2)
    expect(s.formats).toContain('9:16')
    expect(s.durationSec).toBeGreaterThan(30)
  }
})
