import { readFileSync } from 'node:fs'

test('vercel rewrites every path to index.html (deep links)', () => {
  const cfg = JSON.parse(readFileSync('vercel.json', 'utf8'))
  expect(cfg.rewrites).toEqual([{ source: '/(.*)', destination: '/index.html' }])
})

test('index.html has OG tags pointing at /og.png', () => {
  const html = readFileSync('index.html', 'utf8')
  expect(html).toMatch(/property="og:image" content="[^"]*\/og\.png"/)
  expect(html).toMatch(/property="og:title"/)
  expect(html).toMatch(/name="description"/)
})
