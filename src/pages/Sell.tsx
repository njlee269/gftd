import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal, asset } from '../components/shared'

type Step = 0 | 1 | 2 | 3

export default function Sell() {
  const [step, setStep] = useState<Step>(0)
  const [photo, setPhoto] = useState<string | null>(null)
  const [form, setForm] = useState({
    title: '',
    story: '',
    w: '',
    h: '',
    d: '',
    medium: 'Acrylic on canvas',
  })

  const onFile = (f: File | null) => {
    if (!f) return
    setPhoto(URL.createObjectURL(f))
  }

  const aiSuggested = 180000 + (form.title.length + form.story.length) * 700

  const steps = ['Shoot', 'Details', 'AI price', 'In review']

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="wrap" style={{ maxWidth: 720 }}>
        <Reveal>
          <p className="eyebrow">Artist studio</p>
          <h1 className="display" style={{ fontSize: 'clamp(36px, 6vw, 68px)', margin: '14px 0 10px' }}>
            Sell your art
          </h1>
          <p className="serif-note" style={{ fontSize: 18, marginBottom: 36 }}>
            Phone photo in, gallery listing out. You keep 85%.
          </p>
        </Reveal>

        {/* stepper */}
        <Reveal delay={0.08}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 34, flexWrap: 'wrap' }}>
            {steps.map((s, i) => (
              <span key={s} className={'chip' + (step === i ? ' active' : '')}>
                {i + 1}. {s}
              </span>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          {/* STEP 0 — photo */}
          {step === 0 && (
            <motion.div
              key="s0"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="glass"
              style={{ padding: 34 }}
            >
              <h3 style={{ fontWeight: 700, fontSize: 19, marginBottom: 8 }}>
                Take a photo of your piece
              </h3>
              <p style={{ fontSize: 14, color: 'var(--ink-60)', marginBottom: 22, lineHeight: 1.6 }}>
                Natural light, straight-on. Our AI will cut it out and place it on
                a clean white product shot — like every piece in the gallery.
              </p>
              <label
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  border: '2px dashed var(--ink-08)',
                  borderRadius: 'var(--r-md)',
                  padding: photo ? 12 : '60px 20px',
                  cursor: 'pointer',
                  background: 'rgba(255,255,255,0.5)',
                }}
              >
                {photo ? (
                  <img src={photo} alt="your piece" style={{ maxHeight: 320, borderRadius: 12 }} />
                ) : (
                  <>
                    <span style={{ fontSize: 34 }}>📸</span>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>Tap to upload</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => onFile(e.target.files?.[0] ?? null)}
                />
              </label>
              <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn" disabled={!photo} onClick={() => setStep(1)}>
                  AI clean-up ✨ →
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 1 — details */}
          {step === 1 && (
            <motion.div
              key="s1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="glass"
              style={{ padding: 34 }}
            >
              <div
                style={{
                  display: 'flex',
                  gap: 18,
                  alignItems: 'center',
                  marginBottom: 26,
                  padding: 16,
                  borderRadius: 'var(--r-md)',
                  background: '#fff',
                  border: '1px solid var(--ink-08)',
                }}
              >
                {photo && (
                  <img src={photo} alt="" style={{ width: 84, height: 84, objectFit: 'cover', borderRadius: 10 }} />
                )}
                <div style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink-60)' }}>
                  <strong style={{ color: 'var(--ink)' }}>AI clean-up complete ✓</strong>
                  <br />
                  Background lifted to gallery white · color corrected · straightened
                </div>
              </div>
              <div className="field">
                <label>Title</label>
                <input
                  value={form.title}
                  placeholder="I WILL BE OKAY"
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>
              <div className="field">
                <label>The story</label>
                <textarea
                  rows={3}
                  value={form.story}
                  placeholder="What was happening when you made this?"
                  onChange={(e) => setForm({ ...form, story: e.target.value })}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                <div className="field">
                  <label>Width cm</label>
                  <input value={form.w} placeholder="45.5" onChange={(e) => setForm({ ...form, w: e.target.value })} />
                </div>
                <div className="field">
                  <label>Height cm</label>
                  <input value={form.h} placeholder="53" onChange={(e) => setForm({ ...form, h: e.target.value })} />
                </div>
                <div className="field">
                  <label>Depth cm</label>
                  <input value={form.d} placeholder="3.5" onChange={(e) => setForm({ ...form, d: e.target.value })} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                <button className="btn ghost" onClick={() => setStep(0)}>
                  ← Back
                </button>
                <button className="btn" disabled={!form.title} onClick={() => setStep(2)}>
                  Get my AI price →
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2 — price */}
          {step === 2 && (
            <motion.div
              key="s2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="glass"
              style={{ padding: 34, textAlign: 'center' }}
            >
              <p className="eyebrow">AI fair price for “{form.title || 'Untitled'}”</p>
              <motion.div
                className="display"
                style={{ fontSize: 54, margin: '14px 0 6px' }}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 14 }}
              >
                ₩{aiSuggested.toLocaleString('ko-KR')}
              </motion.div>
              <p style={{ fontSize: 13, color: 'var(--ink-40)', marginBottom: 24 }}>
                based on size, medium, story depth & comparable GFTD sales
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  maxWidth: 380,
                  margin: '0 auto 26px',
                  fontSize: 13.5,
                }}
              >
                <div className="glass-strong" style={{ padding: 16, borderRadius: 14 }}>
                  You keep
                  <div style={{ fontWeight: 800, fontSize: 20 }}>
                    ₩{Math.round(aiSuggested * 0.85).toLocaleString('ko-KR')}
                  </div>
                </div>
                <div className="glass-strong" style={{ padding: 16, borderRadius: 14 }}>
                  GFTD fee
                  <div style={{ fontWeight: 800, fontSize: 20 }}>15%</div>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
                <button className="btn ghost" onClick={() => setStep(1)}>
                  ← Edit
                </button>
                <button className="btn red" onClick={() => setStep(3)}>
                  Submit for curation ✼
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3 — review */}
          {step === 3 && (
            <motion.div
              key="s3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass"
              style={{ padding: 44, textAlign: 'center' }}
            >
              <motion.img
                src={asset('brand/flowerboi.png')}
                alt="flower boi"
                style={{ width: 150, margin: '0 auto 14px', mixBlendMode: 'multiply' }}
                animate={{ rotate: [0, -3, 3, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <h3 className="display" style={{ fontSize: 30, marginBottom: 10 }}>
                In review ✓
              </h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: 'var(--ink-60)', maxWidth: 400, margin: '0 auto' }}>
                flower boi delivered your piece to the curator. You&rsquo;ll hear
                back within 48 hours. If it&rsquo;s a yes — you&rsquo;re on the
                wall and the whole world can gift you.
              </p>
              <button className="btn ghost" style={{ marginTop: 26 }} onClick={() => { setStep(0); setPhoto(null); setForm({ ...form, title: '', story: '' }) }}>
                Submit another piece
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
