import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Nav, Footer } from './components/shared'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import Room from './pages/Room'
import Artwork from './pages/Artwork'
import Sell from './pages/Sell'
import Curate from './pages/Curate'
import About from './pages/About'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// every route enters/exits with the same soft dissolve so the site feels like
// one continuous room you move through rather than separate pages
const pageVariants = {
  initial: { opacity: 0, y: 16, scale: 0.99 },
  enter: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -16, scale: 1.01 },
}

// the room and the home canvas are sealed full-screen spaces — no footer there
function ConditionalFooter() {
  const { pathname } = useLocation()
  if (pathname === '/room' || pathname === '/') return null
  return <Footer />
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/room" element={<Room />} />
          <Route path="/art/:id" element={<Artwork />} />
          <Route path="/sell" element={<Sell />} />
          <Route path="/curate" element={<Curate />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Nav />
      <AnimatedRoutes />
      <ConditionalFooter />
    </HashRouter>
  )
}
