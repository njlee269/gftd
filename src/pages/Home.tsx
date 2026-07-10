import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { asset } from '../components/shared'
import BrushCanvas from '../components/BrushCanvas'

export default function Home() {
  // the landing is a single sealed canvas — no scrolling past it, nothing below
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  return (
    <div
      className="hero-brush hero-home"
      style={{
        height: '100svh',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '110px 20px 40px',
        textAlign: 'center',
      }}
    >
      {/* the whole hero is a drawable canvas */}
      <BrushCanvas />

      <p className="eyebrow hero-in" style={{ animationDelay: '0.1s', marginBottom: 'clamp(14px, 2vh, 26px)', position: 'relative', zIndex: 2 }}>
        A curated gallery for art that actually feels like something
      </p>

      {/* flower boi — the main character, big and centered */}
      <div className="hero-in" style={{ animationDelay: '0.22s', position: 'relative', zIndex: 2 }}>
        <img className="hero-boi hero-float" src={asset('brand/flowerboi.png')} alt="flower boi" />
      </div>

      <h1 className="hero-word hero-in" style={{ animationDelay: '0.36s', position: 'relative', zIndex: 2, margin: 'clamp(6px, 1.4vh, 16px) 0 0' }}>
        GFTD
      </h1>

      <p className="hand hero-tag hero-in" style={{ animationDelay: '0.5s', position: 'relative', zIndex: 2 }}>
        art, gifted — because your walls deserve better,
        <br />
        and artists deserve more than half.
      </p>

      <div
        className="hero-in"
        style={{
          animationDelay: '0.64s',
          display: 'flex',
          gap: 12,
          marginTop: 'clamp(18px, 3vh, 34px)',
          position: 'relative',
          zIndex: 3,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <Link to="/gallery" className="btn hand">
          See gallery ↗
        </Link>
        <Link to="/sell" className="btn ghost hand">
          Sell your art
        </Link>
      </div>
    </div>
  )
}
