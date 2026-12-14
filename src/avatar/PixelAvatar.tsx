import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { avatarData } from './avatarData'

const { palette, rows, eyeCells, skin, hairUntilRow } = avatarData
const CH = '0123456789ab'
type Look = -1 | 0 | 1

/** Grid of palette chars with blink / gaze applied. */
export function buildGrid({ blinking, lookX }: { blinking: boolean; lookX: Look }): string[][] {
  const g = rows.map((r) => [...r])
  const maxRow = Math.max(...eyeCells.map(([r]) => r))
  for (const [r, c] of eyeCells) g[r][c] = skin
  for (const [r, c] of eyeCells) {
    if (blinking && r !== maxRow) continue
    g[r][c + lookX] = rows[r][c]
  }
  return g
}

export interface Run {
  x: number
  y: number
  w: number
  fill: string
}

/** Merge horizontal same-colour cells into runs → far fewer <rect>s. */
export function toRuns(g: string[][]): Run[] {
  const out: Run[] = []
  g.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      let w = 1
      while (row[x + w] === ch) w++
      if (ch !== '.') out.push({ x, y, w, fill: palette[CH.indexOf(ch)] })
      x += w
    }
  })
  return out
}

function useAutoBlink(enabled: boolean) {
  const [blink, setBlink] = useState(false)
  useEffect(() => {
    if (!enabled) return
    let t: number
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true)
        t = window.setTimeout(() => {
          setBlink(false)
          loop()
        }, 140)
      }, 3000 + Math.random() * 3000)
    }
    loop()
    return () => window.clearTimeout(t)
  }, [enabled])
  return blink
}

function usePointerLook(ref: React.RefObject<SVGSVGElement | null>, enabled: boolean): Look {
  const [look, setLook] = useState<Look>(0)
  useEffect(() => {
    if (!enabled) return
    const onMove = (e: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect()
      if (!box) return
      const dx = e.clientX - (box.left + box.width / 2)
      setLook(Math.abs(dx) < box.width * 0.6 ? 0 : dx > 0 ? 1 : -1)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [ref, enabled])
  return look
}

interface Props {
  size: number
  /** controlled gaze; omit to follow the pointer */
  lookX?: Look
  /** controlled blink; omit for random blinking */
  blinking?: boolean
  label?: string
}

export function PixelAvatar({ size, lookX, blinking, label = 'Avatar pixel Qaysar' }: Props) {
  const ref = useRef<SVGSVGElement>(null)
  const reduce = useReducedMotion()
  const autoBlink = useAutoBlink(blinking === undefined)
  const autoLook = usePointerLook(ref, lookX === undefined)
  const g = buildGrid({ blinking: blinking ?? autoBlink, lookX: lookX ?? autoLook })
  const runs = toRuns(g)
  const W = rows[0].length
  const H = rows.length
  const rect = (r: Run) => <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
  return (
    <svg
      ref={ref}
      role="img"
      aria-label={label}
      viewBox={`0 0 ${W} ${H}`}
      width={size}
      height={(size * H) / W}
      shapeRendering="crispEdges"
      style={{ overflow: 'visible' }}
    >
      <motion.g
        // bend from the hairline so no gap opens between hair and face
        style={{ transformBox: 'view-box', transformOrigin: `${W / 2}px ${hairUntilRow}px` }}
        animate={reduce ? undefined : { skewX: [0, 2, 0, -2, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {runs.filter((r) => r.y < hairUntilRow).map(rect)}
      </motion.g>
      {runs.filter((r) => r.y >= hairUntilRow).map(rect)}
    </svg>
  )
}
