import { AnimatePresence } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router'
import { Navbar } from './components/Navbar'
import { PageTransition } from './components/PageTransition'
import { Home } from './pages/Home'
import { Brand } from './pages/Brand'
import { Docs } from './pages/Docs'

export default function App() {
  const location = useLocation()
  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/brand" element={<PageTransition><Brand /></PageTransition>} />
          <Route path="/dokumentasi" element={<PageTransition><Docs /></PageTransition>} />
          <Route path="*" element={<PageTransition><Home /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </>
  )
}
