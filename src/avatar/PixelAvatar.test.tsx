import { render } from '@testing-library/react'
import { avatarData } from './avatarData'
import { PixelAvatar, buildGrid, toRuns } from './PixelAvatar'

const { rows, palette, eyeCells, skin } = avatarData
const CH = '0123456789ab'

test('all rows same width', () => {
  const w = rows[0].length
  rows.forEach((r) => expect(r.length).toBe(w))
})

test('every char is "." or a palette index', () => {
  rows.join('').split('').forEach((c) => {
    if (c !== '.') expect(CH.indexOf(c)).toBeLessThan(palette.length)
  })
})

test('renders one rect per same-colour run', () => {
  const { container } = render(<PixelAvatar size={200} blinking={false} lookX={0} />)
  const runs = toRuns(buildGrid({ blinking: false, lookX: 0 }))
  expect(container.querySelectorAll('rect').length).toBe(runs.length)
})

test('svg has crispEdges and an accessible name', () => {
  const { getByRole } = render(<PixelAvatar size={200} blinking={false} lookX={0} />)
  const svg = getByRole('img')
  expect(svg).toHaveAttribute('shape-rendering', 'crispEdges')
  expect(svg).toHaveAccessibleName()
})

test('blinking paints the upper eye cells with skin, keeps the bottom line', () => {
  const g = buildGrid({ blinking: true, lookX: 0 })
  const maxRow = Math.max(...eyeCells.map(([r]) => r))
  eyeCells.forEach(([r, c]) => expect(g[r][c]).toBe(r === maxRow ? rows[r][c] : skin))
})

test('lookX=1 shifts pupils 1 cell right', () => {
  const g = buildGrid({ blinking: false, lookX: 1 })
  eyeCells.forEach(([r, c]) => expect(g[r][c + 1]).toBe(rows[r][c]))
  // leftmost column of each eye is now skin
  expect(g[eyeCells[0][0]][eyeCells[0][1]]).toBe(skin)
})
