import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { artworks, krw, GFTD_FEE } from '../data/artworks'
import { Reveal, asset } from '../components/shared'

export default function Artwork() {
  const { id } = useParams()
  const art = artworks.find((a) => a.id === id)
  const [gift, setGift] = useState(true)
  const [showCheckout, setShowCheckout] = useState(false)

  if (!art)
    return (
      <section className="section" style={{ paddingTop: 160, textAlign: 'center' }}>
        <h1 className="display" style={{ fontSize: 44 }}>Piece not found</h1>
        <Link to="/gallery" className="btn" style={{ marginTop: 24 }}>
          Back to gallery
        </Link>
      </section>
    )

  const artistCut = Math.round(art.price * (1 - GFTD_FEE))

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="wrap detail-grid">
        {/* image */}
        <Reveal>
          <motion.div
            style={{
              borderRadius: 'var(--r-lg)',
              overflow: 'hidden',
              background: '#fff',
              border: '1px solid var(--ink-08)',
              boxShadow: 'var(--shadow-soft)',
              position: 'relative',
            }}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.4 }}
          >
            <img src={asset(art.image)} alt={art.title} />
            {art.status === 'sold' && (
              <span className="badge sold-tag" style={{ position: 'absolute', top: 18, left: 18 }}>
                SOLD
              </span>
            )}
          </motion.div>
        </Reveal>

        {/* info */}
        <div>
          <Reveal delay={0.08}>
            <p className="eyebrow">
              {art.medium} · {art.year}
            </p>
            <h1 className="display" style={{ fontSize: 'clamp(32px, 4.6vw, 54px)', margin: '12px 0 8px' }}>
              {art.title}
            </h1>
            <p style={{ fontSize: 15, color: 'var(--ink-60)', marginBottom: 22 }}>
              {art.artist} <span style={{ opacity: 0.6 }}>{art.artistHandle}</span> · Songdo, KR
            </p>
            <p className="serif-note" style={{ fontSize: 18, lineHeight: 1.7, marginBottom: 26 }}>
              “{art.story}”
            </p>
            <p style={{ fontSize: 13.5, color: 'var(--ink-60)', marginBottom: 30 }}>
              {art.size.w} × {art.size.h} × {art.size.d} cm · signed · one of one
            </p>
          </Reveal>

          {/* AI price card */}
          <Reveal delay={0.16}>
            <div className="glass" style={{ padding: '26px 26px 20px', marginBottom: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                <span className="eyebrow">AI fair price</span>
                <span style={{ fontSize: 12, color: 'var(--ink-40)' }}>
                  range {krw(art.aiPrice.low)}–{krw(art.aiPrice.high)}
                </span>
              </div>
              <div className="display" style={{ fontSize: 40, margin: '2px 0 18px' }}>
                {krw(art.price)}
              </div>
              {art.aiPrice.factors.map((f) => (
                <div key={f.label} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 5 }}>
                    <strong>{f.label}</strong>
                    <span style={{ color: 'var(--ink-40)' }}>{f.note}</span>
                  </div>
                  <div className="ai-bar">
                    <motion.i
                      initial={{ width: 0 }}
                      whileInView={{ width: `${f.weight * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                    />
                  </div>
                </div>
              ))}
              <p style={{ fontSize: 12, color: 'var(--ink-40)', marginTop: 14 }}>
                Artist receives {krw(artistCut)} (85%). GFTD keeps 15% — not 50%.
              </p>
            </div>
          </Reveal>

          {/* buy */}
          <Reveal delay={0.22}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                className="btn red"
                disabled={art.status === 'sold'}
                onClick={() => setShowCheckout(true)}
              >
                {art.status === 'sold' ? 'Gone to a good home' : gift ? 'Gift this piece ✼' : 'Collect this piece'}
              </button>
              <button className="chip" onClick={() => setGift(!gift)}>
                {gift ? '🎁 gift-wrapped · free' : '📦 plain shipping'}
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* checkout modal */}
      <AnimatePresence>
        {showCheckout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCheckout(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgba(20,20,20,0.25)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong"
              style={{ padding: 36, maxWidth: 430, width: '100%', textAlign: 'center' }}
            >
              <img
                src={asset('brand/flowerboi.png')}
                alt=""
                style={{ width: 110, margin: '0 auto 8px', mixBlendMode: 'multiply' }}
              />
              <h3 className="display" style={{ fontSize: 26, marginBottom: 10 }}>
                Almost yours
              </h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-60)', marginBottom: 8 }}>
                <strong>{art.title}</strong> · {krw(art.price)}
                {gift && ' · gift-wrapped ✼'}
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.65, color: 'var(--ink-40)', marginBottom: 22 }}>
                This is the demo build — payments (Toss / KakaoPay / Stripe) land in
                the next milestone. The piece ships insured, in GFTD packaging,
                with the artist&rsquo;s handwritten note.
              </p>
              <button className="btn" onClick={() => setShowCheckout(false)}>
                Can&rsquo;t wait ✼
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* more from artist */}
      <div className="wrap" style={{ marginTop: 90 }}>
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: 24 }}>
            More from {art.artist}
          </p>
        </Reveal>
        <div className="grid">
          {artworks
            .filter((a) => a.id !== art.id)
            .slice(0, 4)
            .map((a, i) => (
              <Reveal key={a.id} delay={i * 0.06}>
                <Link to={`/art/${a.id}`} className="art-card" style={{ display: 'block' }}>
                  <div className="img-box">
                    <img src={asset(a.image)} alt={a.title} loading="lazy" />
                  </div>
                  {a.status === 'sold' && <span className="badge sold-tag">SOLD</span>}
                  <div className="meta">
                    <h3>{a.title}</h3>
                    <span className="price">{a.status === 'sold' ? '—' : krw(a.price)}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  )
}
