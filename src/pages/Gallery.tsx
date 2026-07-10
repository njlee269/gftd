import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion'
import { artworks, krw, GFTD_FEE, type Artwork } from '../data/artworks'
import { Reveal, asset } from '../components/shared'

// canvas is the only category we sell right now
const list: Artwork[] = artworks.filter((a) => a.category === 'canvas')

/* ---- arc geometry ----
   a gentle, wide curve — a cut strip of paintings, not a closed carousel.
   the far cards swing out toward the screen edges and slide off (fade to 0)
   rather than wrapping around, so it reads like walking along a gallery wall. */
const STEP = 27 // deg between cards — wide enough to leave a clear gap between pieces
const RADIUS = 520 // px — cylinder radius; smaller = tighter wrap around the viewer
const MAXANG = 84 // half-width of the visible arc; cards fade out as they swing past
const SENS = 0.26 // deg of arc rotation per px dragged
const WHEEL_STEP = 140 // higher = less scroll-sensitive (more wheel travel per card)

function cos(deg: number) {
  return Math.cos((deg * Math.PI) / 180)
}

const pad = (n: number) => String(n).padStart(2, '0')

/* ---- bag (lightweight, persisted) — a full cart page comes later ---- */
const BAG_KEY = 'gftd-bag'
const readBag = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(BAG_KEY) || '[]') as string[]
  } catch {
    return []
  }
}
const addToBag = (id: string) => {
  const cur = readBag()
  if (!cur.includes(id)) {
    cur.push(id)
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(cur))
    } catch {
      /* storage unavailable — the demo just skips persistence */
    }
  }
}

/* ---- checkout: payment rails ---- */
type PayId = 'crypto' | 'kakao' | 'naver' | 'toss' | 'paypal' | 'wise'
const METHODS: { id: PayId; label: string; sub: string; icon: string }[] = [
  { id: 'crypto', label: 'Crypto wallet', sub: 'ETH · USDC on Base', icon: '🪙' },
  { id: 'kakao', label: 'KakaoPay', sub: '카카오페이', icon: '💛' },
  { id: 'naver', label: 'NaverPay', sub: '네이버페이', icon: '💚' },
  { id: 'toss', label: 'TossPay', sub: '토스', icon: '💙' },
  { id: 'paypal', label: 'PayPal', sub: 'international', icon: '🅿️' },
  { id: 'wise', label: 'Wise', sub: 'multi-currency', icon: '💸' },
]
// display-only reference rates (KRW per unit) — no live pricing in the demo
const KRW_PER_ETH = 4_800_000
const KRW_PER_USDC = 1_380
const shortAddr = (a: string) => a.slice(0, 6) + '…' + a.slice(-4)

function PaymentSheet({
  art,
  gift,
  onClose,
}: {
  art: Artwork
  gift: boolean
  onClose: () => void
}) {
  const [method, setMethod] = useState<PayId | null>(null)
  const [addr, setAddr] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const eth = (art.price / KRW_PER_ETH).toFixed(4)
  const usdc = Math.round(art.price / KRW_PER_USDC).toLocaleString('en-US')

  const connect = async () => {
    setNote(null)
    const provider = (window as unknown as { ethereum?: { request: (a: { method: string }) => Promise<string[]> } }).ethereum
    if (!provider) {
      setNote('No wallet found — install MetaMask, or use a fiat option below.')
      return
    }
    try {
      const accts = await provider.request({ method: 'eth_requestAccounts' })
      if (accts?.[0]) setAddr(accts[0])
    } catch {
      setNote('Wallet connection was cancelled.')
    }
  }

  return (
    <motion.div
      className="detail-scrim"
      style={{ zIndex: 210, background: 'rgba(20,20,20,0.42)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => {
        e.stopPropagation()
        onClose()
      }}
    >
      <motion.div
        className="glass-strong pay-sheet"
        initial={{ scale: 0.92, y: 26, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 26, opacity: 0 }}
        transition={{ duration: 0.34, ease: [0.2, 0.8, 0.2, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {done ? (
          <div style={{ textAlign: 'center', padding: '8px 4px' }}>
            <img src={asset('brand/flowerboi.png')} alt="" style={{ width: 96, margin: '0 auto 6px', mixBlendMode: 'multiply' }} />
            <h3 className="display" style={{ fontSize: 24, marginBottom: 10 }}>Almost yours ✼</h3>
            <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink-60)', marginBottom: 8 }}>
              <strong>{art.title}</strong> · {krw(art.price)} · via {METHODS.find((m) => m.id === method)?.label}
            </p>
            <p style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-40)', marginBottom: 20 }}>
              Demo build — no real charge or transfer. Live rails (crypto + KakaoPay / NaverPay / TossPay / PayPal / Wise) plug in here next. Ships insured, in GFTD packaging, with a handwritten note{gift ? ', gift-wrapped ✼' : ''}.
            </p>
            <button className="btn" onClick={onClose}>Can&rsquo;t wait ✼</button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
              <span className="eyebrow">Checkout</span>
              <span style={{ fontSize: 12, color: 'var(--ink-40)' }}>{art.title}</span>
            </div>
            <div className="display" style={{ fontSize: 34, margin: '2px 0 2px' }}>{krw(art.price)}</div>
            <p style={{ fontSize: 12, color: 'var(--ink-40)', marginBottom: 18 }}>
              ≈ {eth} ETH · {usdc} USDC{gift ? ' · gift-wrapped ✼' : ''}
            </p>

            <p className="eyebrow" style={{ marginBottom: 10 }}>Pay with</p>
            <div className="pay-grid">
              {METHODS.map((m) => (
                <button
                  key={m.id}
                  className={'pay-method' + (method === m.id ? ' on' : '')}
                  onClick={() => {
                    setMethod(m.id)
                    setNote(null)
                  }}
                >
                  <span className="pay-icon">{m.icon}</span>
                  <span className="pay-label">{m.label}</span>
                  <span className="pay-sub">{m.sub}</span>
                </button>
              ))}
            </div>

            {method === 'crypto' && (
              <div className="pay-panel">
                {addr ? (
                  <>
                    <p style={{ fontSize: 13, marginBottom: 4 }}>
                      Wallet connected · <strong>{shortAddr(addr)}</strong>
                    </p>
                    <p style={{ fontSize: 12, color: 'var(--ink-40)', marginBottom: 14 }}>
                      Pay {eth} ETH or {usdc} USDC on Base. (Demo — no transaction is sent.)
                    </p>
                    <button className="btn red" onClick={() => setDone(true)}>Confirm crypto payment</button>
                  </>
                ) : (
                  <>
                    <button className="btn" onClick={connect}>Connect wallet</button>
                    <p style={{ fontSize: 12, color: 'var(--ink-40)', marginTop: 10 }}>
                      Connect once, pay in ETH or USDC. WalletConnect &amp; more added at launch.
                    </p>
                  </>
                )}
              </div>
            )}

            {method && method !== 'crypto' && (
              <div className="pay-panel">
                <p style={{ fontSize: 13, marginBottom: 12, color: 'var(--ink-60)' }}>
                  You&rsquo;ll be handed off to <strong>{METHODS.find((m) => m.id === method)?.label}</strong> to complete payment. (Demo — no real charge.)
                </p>
                <button className="btn red" onClick={() => setDone(true)}>
                  Continue to {METHODS.find((m) => m.id === method)?.label}
                </button>
              </div>
            )}

            {note && <p style={{ fontSize: 12, color: 'var(--red)', marginTop: 12 }}>{note}</p>}
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

/* ============ one card on the arc ============ */
function ArcCard({
  art,
  index,
  rot,
  onClick,
}: {
  art: Artwork
  index: number
  rot: ReturnType<typeof useMotionValue<number>>
  onClick: (i: number) => void
}) {
  // concave arc: the viewer stands inside the curve. the centred piece is face-on,
  // and pieces to either side sweep FORWARD (toward you) and turn away as they go —
  // circling around your head and off the screen edges, never receding into the distance.
  const transform = useTransform(rot, (r) => {
    const w = index * STEP + r
    const a = Math.max(-MAXANG, Math.min(MAXANG, w))
    const rad = (a * Math.PI) / 180
    const x = RADIUS * Math.sin(rad)
    const z = RADIUS * (1 - Math.cos(rad)) // sides come toward the viewer, not away
    return `translateX(${x}px) translateZ(${z}px) rotateY(${-a}deg)`
  })
  const opacity = useTransform(rot, (r) => {
    const w = index * STEP + r
    if (Math.abs(w) > MAXANG) return 0
    return Math.max(0.06, cos(w) * 0.9 + 0.14)
  })
  const filter = useTransform(rot, (r) => `brightness(${(0.5 + 0.5 * Math.max(0, cos(index * STEP + r))).toFixed(3)})`)
  const zIndex = useTransform(rot, (r) => Math.round((cos(index * STEP + r) + 1) * 50))
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? 'auto' : 'none'))

  return (
    <motion.button
      className="arc-card"
      style={{ opacity, zIndex, transform, pointerEvents }}
      onClick={() => onClick(index)}
    >
      <motion.div className="arc-card-face" style={{ filter }}>
        <img src={asset(art.image)} alt={art.title} draggable={false} loading="lazy" />
        {art.status === 'sold' && <span className="badge sold-tag">SOLD</span>}
      </motion.div>
    </motion.button>
  )
}

/* ============ floating detail overlay ============ */
function Detail({ art, onClose }: { art: Artwork; onClose: () => void }) {
  const [gift, setGift] = useState(false)
  const [pay, setPay] = useState(false)
  const [showPrice, setShowPrice] = useState(false) // AI breakdown stays hidden until asked for
  const [bagged, setBagged] = useState(readBag().includes(art.id))
  const artistCut = Math.round(art.price * (1 - GFTD_FEE))
  const sold = art.status === 'sold'

  const buy = (asGift: boolean) => {
    setGift(asGift)
    setPay(true)
  }
  const bag = () => {
    addToBag(art.id)
    setBagged(true)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      className="detail-scrim"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button className="detail-close" onClick={onClose} aria-label="Close">✕</button>

      <div className="detail-room" onClick={(e) => e.stopPropagation()}>
        {/* floating painting */}
        <motion.div
          className="detail-art"
          initial={{ x: -70, opacity: 0, rotateY: 12 }}
          animate={{ x: 0, opacity: 1, rotateY: 0 }}
          exit={{ x: -50, opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="detail-glow" />
          <motion.img
            src={asset(art.image)}
            alt={art.title}
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          {art.status === 'sold' && (
            <span className="badge sold-tag" style={{ position: 'absolute', top: 14, left: 14 }}>SOLD</span>
          )}
        </motion.div>

        {/* floating info panel */}
        <motion.div
          className="detail-panel glass-strong"
          initial={{ x: 70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 50, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1], delay: 0.05 }}
        >
          <p className="eyebrow">{art.medium} · {art.year}</p>
          <h1 className="display" style={{ fontSize: 'clamp(28px, 3.6vw, 46px)', margin: '10px 0 6px' }}>
            {art.title}
          </h1>
          <p style={{ fontSize: 14, color: 'var(--ink-60)', marginBottom: 16 }}>
            {art.artist} <span style={{ opacity: 0.6 }}>{art.artistHandle}</span> · Songdo, KR
          </p>
          <p className="serif-note" style={{ fontSize: 16, lineHeight: 1.65, marginBottom: 16 }}>
            “{art.story}”
          </p>
          <p style={{ fontSize: 12.5, color: 'var(--ink-40)', marginBottom: 22 }}>
            {art.size.w} × {art.size.h} × {art.size.d} cm · signed · one of one
          </p>

          {/* just the price up front — the AI valuation is tucked away until asked for */}
          <div className="detail-priceline">
            <div className="display" style={{ fontSize: 40, lineHeight: 1 }}>
              {sold ? '—' : krw(art.price)}
            </div>
            <button
              className="price-toggle"
              onClick={() => setShowPrice((v) => !v)}
              aria-expanded={showPrice}
            >
              <span className="price-toggle-dot" />
              {showPrice ? 'hide price breakdown' : 'how is this priced?'}
            </button>
          </div>

          {/* AI fair-price breakdown — collapsed by default */}
          <AnimatePresence initial={false}>
            {showPrice && (
              <motion.div
                key="breakdown"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.34, ease: [0.2, 0.8, 0.2, 1] }}
                style={{ overflow: 'hidden' }}
              >
                <div className="detail-price glass" style={{ marginTop: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
                    <span className="eyebrow">AI fair price</span>
                    <span style={{ fontSize: 11.5, color: 'var(--ink-40)' }}>
                      range {krw(art.aiPrice.low)}–{krw(art.aiPrice.high)}
                    </span>
                  </div>
                  {art.aiPrice.factors.map((f) => (
                    <div key={f.label} style={{ marginBottom: 9 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 }}>
                        <strong>{f.label}</strong>
                        <span style={{ color: 'var(--ink-40)' }}>{f.note}</span>
                      </div>
                      <div className="ai-bar">
                        <motion.i initial={{ width: 0 }} animate={{ width: `${f.weight * 100}%` }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }} />
                      </div>
                    </div>
                  ))}
                  <p style={{ fontSize: 11.5, color: 'var(--ink-40)', marginTop: 10 }}>
                    Artist receives {krw(artistCut)} (85%). GFTD keeps 15% — not 50%.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* actions: purchase · gift · bag */}
          <div className="detail-actions">
            <button className="btn red" disabled={sold} onClick={() => buy(false)}>
              {sold ? 'Gone to a good home' : 'Purchase'}
            </button>
            <button className="btn" disabled={sold} onClick={() => buy(true)}>
              Gift ✼
            </button>
            <button
              className={'btn ghost' + (bagged ? ' on' : '')}
              disabled={sold}
              onClick={bag}
            >
              {bagged ? 'In your bag ✓' : 'Bag'}
            </button>
          </div>
        </motion.div>
      </div>

      {/* checkout payment sheet */}
      <AnimatePresence>
        {pay && <PaymentSheet art={art} gift={gift} onClose={() => setPay(false)} />}
      </AnimatePresence>
    </motion.div>
  )
}

/* ============ gallery page ============ */
export default function Gallery() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<Artwork | null>(null)
  const N = list.length

  const rot = useMotionValue(0)
  const drag = useRef({ down: false, startX: 0, startRot: 0, moved: 0 })
  const wheelAcc = useRef(0)

  const snapTo = (idx: number) => {
    const i = Math.max(0, Math.min(N - 1, idx))
    setActive(i)
    animate(rot, -i * STEP, { type: 'spring', stiffness: 130, damping: 20 })
  }

  // keyboard arrows (disabled while the overlay is open)
  useEffect(() => {
    if (open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') snapTo(active + 1)
      if (e.key === 'ArrowLeft') snapTo(active - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, open]) // eslint-disable-line react-hooks/exhaustive-deps

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { down: true, startX: e.clientX, startRot: rot.get(), moved: 0 }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.down) return
    const dx = e.clientX - drag.current.startX
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx))
    const next = drag.current.startRot + dx * SENS
    rot.set(Math.max(-(N - 1) * STEP, Math.min(0, next)))
  }
  const onPointerUp = () => {
    if (!drag.current.down) return
    drag.current.down = false
    if (drag.current.moved > 6) snapTo(Math.round(-rot.get() / STEP))
  }
  const onWheel = (e: React.WheelEvent) => {
    // accumulate wheel travel so a flick of the trackpad moves one piece, not five
    wheelAcc.current += e.deltaY + e.deltaX
    if (wheelAcc.current > WHEEL_STEP) {
      snapTo(active + 1)
      wheelAcc.current = 0
    } else if (wheelAcc.current < -WHEEL_STEP) {
      snapTo(active - 1)
      wheelAcc.current = 0
    }
  }

  const cardClick = (i: number) => {
    if (drag.current.moved > 6) return // it was a drag, not a click
    // any painting you can see is clickable — tap it to open its details
    setActive(i)
    setOpen(list[i])
  }

  const current = list[active]

  return (
    <section className="section" style={{ paddingTop: 130, overflow: 'hidden' }}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">The wall · {N} pieces, all one of one</p>
          <h1 className="display" style={{ fontSize: 'clamp(40px, 7vw, 84px)', margin: '14px 0 6px' }}>
            Gallery
          </h1>
          <p style={{ fontSize: 14, color: 'var(--ink-40)', marginBottom: 4 }}>
            Original canvas — hand-painted, one of one.
          </p>
        </Reveal>
      </div>

      {/* arc stage */}
      <div
        className="gal-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onWheel={onWheel}
      >
        <div className="gal-arc">
          {list.map((art, i) => (
            <ArcCard key={art.id} art={art} index={i} rot={rot} onClick={cardClick} />
          ))}
        </div>
      </div>

      {/* caption + controls */}
      <div className="gal-caption">
        <button className="gal-nav" onClick={() => snapTo(active - 1)} disabled={active === 0} aria-label="Previous">←</button>
        <div className="gal-caption-text">
          <h3>{current?.title}</h3>
          <span>
            {current?.status === 'sold' ? 'SOLD' : krw(current?.price ?? 0)} · {pad(active + 1)} / {pad(N)}
          </span>
          <em>click any piece for details</em>
        </div>
        <button className="gal-nav" onClick={() => snapTo(active + 1)} disabled={active === N - 1} aria-label="Next">→</button>
      </div>

      <AnimatePresence>
        {open && <Detail art={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  )
}
