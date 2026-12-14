import { useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router'
import { Navbar } from './components/Navbar'
import { PageTransition } from './components/PageTransition'
import { PixelDust } from './components/PixelDust'
import { AvatarHost } from './avatar/GlidingAvatar'
import { Home } from './pages/Home'
import { Brand } from './pages/Brand'
import { Docs } from './pages/Docs'

const ORDER: Record<string, number> = { '/': 0, '/brand': 1, '/dokumentasi': 2 }
const order = (p: string) => ORDER[p] ?? 0

export default function App() {
  const location = useLocation()
  const stage = useRef<HTMLDivElement>(null)
  // direction of travel in the nav, so pages push the right way
  const [nav, setNav] = useState({ path: location.pathname, dir: 1 })
  if (nav.path !== location.pathname)
    setNav({ path: location.pathname, dir: order(location.pathname) >= order(nav.path) ? 1 : -1 })
  const page = (el: React.ReactNode) => <PageTransition dir={nav.dir}>{el}</PageTransition>

  return (
    <div
      ref={stage}
      className="stage relative m-2 min-h-[calc(100dvh-16px)] overflow-clip rounded-[20px] sm:m-3 sm:min-h-[calc(100dvh-24px)] sm:rounded-[28px]"
    >
      <PixelDust />
      <Navbar />
      <AvatarHost stage={stage}>
        {/* both pages share one grid cell while one slides out and the other in */}
        <div className="grid min-h-[inherit] grid-cols-[minmax(0,1fr)]">
          <AnimatePresence initial={false} custom={nav.dir}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={page(<Home />)} />
              <Route path="/brand" element={page(<Brand />)} />
              <Route path="/dokumentasi" element={page(<Docs />)} />
              <Route path="*" element={page(<Home />)} />
            </Routes>
          </AnimatePresence>
        </div>
      </AvatarHost>
    </div>
  )
}
