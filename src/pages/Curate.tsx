import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { artworks, krw } from '../data/artworks'
import { Reveal, asset } from '../components/shared'

// mock submission queue built from real pieces
const queue = artworks.slice(4, 10).map((a) => ({ ...a, status: 'in-review' as const }))

export default function Curate() {
  const [idx, setIdx] = useState(0)
  const [decisions, setDecisions] = useState<{ id: string; ok: boolean }[]>([])
  const current = queue[idx]

  const decide = (ok: boolean) => {
    if (!current) return
    setDecisions([...decisions, { id: current.id, ok }])
    setIdx(idx + 1)
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="wrap" style={{ maxWidth: 860 }}>
        <Reveal>
          <p className="eyebrow">Curator mode · the taste filter</p>
          <h1 className="display" style={{ fontSize: 'clamp(36px, 6vw, 68px)', margin: '14px 0 10px' }}>
            Yes or no.
          </h1>
          <p className="serif-note" style={{ fontSize: 18, marginBottom: 40 }}>
            Every piece on GFTD passed this exact screen. No committees, no
            politics — one curator, one gut feeling.
          </p>
        </Reveal>

        <AnimatePresence mode="wait">
          {current ? (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 40, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -60, rotate: -3 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              className="glass"
              style={{
                padding: 28,
                display: 'grid',
                gridTemplateColumns: 'minmax(200px, 340px) 1fr',
                gap: 28,
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  borderRadius: 'var(--r-md)',
                  overflow: 'hidden',
                  border: '1px solid var(--ink-08)',
                  background: '#fff',
                }}
              >
                <img src={asset(current.image)} alt={current.title} />
              </div>
              <div>
                <p className="eyebrow">
                  Submission {idx + 1} / {queue.length}
                </p>
                <h2 className="display" style={{ fontSize: 30, margin: '10px 0 8px' }}>
                  {current.title}
                </h2>
                <p style={{ fontSize: 13.5, color: 'var(--ink-60)', marginBottom: 14 }}>
                  {current.artist} {current.artistHandle} · {current.medium} ·{' '}
                  {current.size.w}×{current.size.h} cm
                </p>
                <p className="serif-note" style={{ fontSize: 15.5, lineHeight: 1.65, marginBottom: 12 }}>
                  “{current.story}”
                </p>
                <p style={{ fontSize: 13, color: 'var(--ink-40)', marginBottom: 24 }}>
                  AI fair price: <strong style={{ color: 'var(--ink)' }}>{krw(current.aiPrice.suggested)}</strong>{' '}
                  ({krw(current.aiPrice.low)}–{krw(current.aiPrice.high)})
                </p>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button className="btn red" style={{ minWidth: 120 }} onClick={() => decide(false)}>
                    ✕ Not for us
                  </button>
                  <button className="btn" style={{ minWidth: 120 }} onClick={() => decide(true)}>
                    ✓ On the wall
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass"
              style={{ padding: 48, textAlign: 'center' }}
            >
              <img
                src={asset('brand/flowerboi.png')}
                alt=""
                style={{ width: 130, margin: '0 auto 10px', mixBlendMode: 'multiply' }}
              />
              <h2 className="display" style={{ fontSize: 32, marginBottom: 12 }}>
                Queue clear ✓
              </h2>
              <p style={{ fontSize: 14.5, color: 'var(--ink-60)', marginBottom: 8 }}>
                {decisions.filter((d) => d.ok).length} accepted ·{' '}
                {decisions.filter((d) => !d.ok).length} passed
              </p>
              <p style={{ fontSize: 13, color: 'var(--ink-40)' }}>
                Accepted artists get notified instantly. Their pieces go live on
                the wall with the AI-justified price.
              </p>
              <button
                className="btn ghost"
                style={{ marginTop: 24 }}
                onClick={() => {
                  setIdx(0)
                  setDecisions([])
                }}
              >
                Reset demo queue
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {decisions.length > 0 && current && (
          <div style={{ display: 'flex', gap: 8, marginTop: 22, flexWrap: 'wrap' }}>
            {decisions.map((d) => (
              <span key={d.id} className="chip" style={{ color: d.ok ? 'var(--ink)' : 'var(--red)' }}>
                {d.ok ? '✓' : '✕'} {queue.find((q) => q.id === d.id)?.title}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
