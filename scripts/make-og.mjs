// Build public/og.png (1200x630): pixel avatar + style posters on the sky background.
import sharp from 'sharp'
import { readFileSync } from 'node:fs'

const src = readFileSync('src/avatar/avatarData.ts', 'utf8')
const palette = JSON.parse(src.match(/palette: (\[.*?\])/)[1])
const rows = JSON.parse(src.match(/rows: (\[[\s\S]*?\])/)[1])
const CH = '0123456789ab'
const S = 9
const avatarSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${rows[0].length * S}" height="${rows.length * S}" shape-rendering="crispEdges">${rows
  .flatMap((r, y) => [...r].map((c, x) => (c === '.' ? '' : `<rect x="${x * S}" y="${y * S}" width="${S}" height="${S}" fill="${palette[CH.indexOf(c)]}"/>`)))
  .join('')}</svg>`

const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6eff9"/><stop offset="1" stop-color="#dbe7f5"/></linearGradient>
<radialGradient id="r" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#r)"/>
<text x="600" y="520" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="44" font-weight="700" fill="#09090b">Satu brief, tujuh style animasi.</text>
<text x="600" y="570" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#475569">Qaysar · Claude Code + Remotion · Beon Intermedia</text>
</svg>`

const ids = ['3d-ricks-clip', 'pop-comic-page', 'pixel-rpg-quest', 'blueprint-simulator']
const spots = [
  [70, 70, -6],
  [250, 150, 4],
  [860, 60, 5],
  [1010, 170, -4],
]
const card = async (id, rot) => {
  const w = 150
  const h = Math.round((w * 16) / 9)
  const img = await sharp(`public/videos/${id}-poster.jpg`).resize(w, h, { fit: 'cover' }).toBuffer()
  const mask = Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="14" fill="#fff"/></svg>`)
  const rounded = await sharp(img).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()
  return sharp(rounded).rotate(rot, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
}
const layers = [{ input: Buffer.from(avatarSvg), top: 150, left: Math.round(600 - (rows[0].length * S) / 2) }]
for (let i = 0; i < ids.length; i++) layers.push({ input: await card(ids[i], spots[i][2]), left: spots[i][0], top: spots[i][1] })
await sharp(Buffer.from(bg)).composite(layers).png({ compressionLevel: 9 }).toFile('public/og.png')
console.log('public/og.png written')
