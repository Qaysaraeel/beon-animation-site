import { AnimatePresence } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router'
import { Navbar } from './components/Navbar'
import { PageTransition } from './components/PageTransition'
import { PixelDust } from './components/PixelDust'
import { Home } from './pages/Home'
import { Brand } from './pages/Brand'
import { Docs } from './pages/Docs'

export default function App() {
  const location = useLocation()
  return (
    <div className="stage relative m-2 min-h-[calc(100dvh-16px)] overflow-clip rounded-[20px] sm:m-3 sm:min-h-[calc(100dvh-24px)] sm:rounded-[28px]">
      <PixelDust />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/brand" element={<PageTransition><Brand /></PageTransition>} />
          <Route path="/dokumentasi" element={<PageTransition><Docs /></PageTransition>} />
          <Route path="*" element={<PageTransition><Home /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}
