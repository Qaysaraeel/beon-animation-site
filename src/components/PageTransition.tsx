import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

const slide = {
  enter: (dir: number) => ({ opacity: 0, x: `${dir * 30}%` }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: `${dir * -30}%` }),
}
const fade = { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } }

/** Side push between pages; dir 1 = moving right in the nav, -1 = moving left. */
export function PageTransition({ children, dir = 1 }: { children: ReactNode; dir?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.main
      custom={dir}
      variants={reduce ? fade : slide}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-[1] col-start-1 row-start-1 min-h-[inherit]"
    >
      {children}
    </motion.main>
  )
}
