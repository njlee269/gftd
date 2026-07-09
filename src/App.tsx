import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Nav, Footer } from './components/shared'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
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

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/art/:id" element={<Artwork />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/curate" element={<Curate />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </HashRouter>
  )
}
