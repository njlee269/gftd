import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { artworks, krw } from '../data/artworks'
import { Reveal, asset } from '../components/shared'

const cats = [
  { id: 'all', label: 'All pieces' },
  { id: 'canvas', label: 'Canvas' },
  { id: 'drawing', label: 'Works on paper' },
  { id: 'crochet', label: 'Crochet' },
] as const

export default function Gallery() {
  const [cat, setCat] = useState<string>('all')
  const list = artworks.filter((a) => cat === 'all' || a.category === cat)

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">The wall · {artworks.length} pieces, all one of one</p>
          <h1 className="display" style={{ fontSize: 'clamp(40px, 7vw, 84px)', margin: '14px 0 30px' }}>
            Gallery
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 40 }}>
            {cats.map((c) => (
              <button
                key={c.id}
                className={'chip' + (cat === c.id ? ' active' : '')}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </Reveal>
        <motion.div layout className="grid">
          <AnimatePresence mode="popLayout">
            {list.map((a) => (
              <motion.div
                layout
                key={a.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <Link to={`/art/${a.id}`} className="art-card" style={{ display: 'block' }}>
                  <div className="img-box">
                    <img src={asset(a.image)} alt={a.title} loading="lazy" />
                  </div>
                  {a.status === 'sold' && (
                    <span className="badge sold-tag">SOLD</span>
                  )}
                  <div className="meta">
                    <h3>{a.title}</h3>
                    <span className="price">
                      {a.status === 'sold' ? '—' : krw(a.price)}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
