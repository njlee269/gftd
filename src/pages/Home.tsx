import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Link } from 'react-router-dom'
import { artworks, krw } from '../data/artworks'
import { Reveal, Marquee, asset } from '../components/shared'

const heroCards = [
  { img: 'art/art-15.jpg', top: '12%', left: '4%', w: 150, rot: -8, depth: 26 },
  { img: 'art/art-02.jpg', top: '58%', left: '9%', w: 130, rot: 6, depth: 42 },
  { img: 'art/art-08.jpg', top: '16%', left: '82%', w: 140, rot: 9, depth: 34 },
  { img: 'art/art-09.jpg', top: '60%', left: '80%', w: 155, rot: -5, depth: 22 },
  { img: 'art/art-13.jpg', top: '4%', left: '38%', w: 110, rot: -3, depth: 48 },
  { img: 'art/art-04.jpg', top: '66%', left: '46%', w: 115, rot: 4, depth: 38 },
]

function FloatCard({
  img,
  top,
  left,
  w,
  rot,
  depth,
  mx,
  my,
  i,
}: (typeof heroCards)[number] & {
  mx: ReturnType<typeof useSpring>
  my: ReturnType<typeof useSpring>
  i: number
}) {
  const x = useTransform(mx, (v: number) => v * depth)
  const y = useTransform(my, (v: number) => v * depth)
  return (
    <motion.div
      className="float-card"
      style={{ top, left, width: w, x, y }}
      initial={{ opacity: 0, scale: 0.6, rotate: rot * 2 }}
      animate={{ opacity: 1, scale: 1, rotate: rot }}
      transition={{
        delay: 0.15 + i * 0.09,
        duration: 0.9,
        ease: [0.2, 0.8, 0.2, 1],
      }}
    >
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{
          duration: 4.5 + i,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <img src={asset(img)} alt="" loading="eager" />
      </motion.div>
    </motion.div>
  )
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 50, damping: 20 })
  const my = useSpring(rawY, { stiffness: 50, damping: 20 })

  const onMove = (e: React.MouseEvent) => {
    const r = heroRef.current?.getBoundingClientRect()
    if (!r) return
    rawX.set(((e.clientX - r.left) / r.width - 0.5) * -1)
    rawY.set(((e.clientY - r.top) / r.height - 0.5) * -1)
  }

  const featured = artworks.filter((a) => a.status === 'available').slice(0, 4)

  return (
    <>
      {/* ——— HERO ——— */}
      <div
        ref={heroRef}
        onMouseMove={onMove}
        style={{
          minHeight: '100svh',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          padding: '120px 0 40px',
        }}
      >
        {heroCards.map((c, i) => (
          <FloatCard key={c.img} {...c} mx={mx} my={my} i={i} />
        ))}

        <motion.p
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ marginBottom: 18 }}
        >
          A curated gallery for art that actually feels like something
        </motion.p>

        <motion.h1
          className="display big-word"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          style={{ position: 'relative', textAlign: 'center' }}
        >
          GFTD
          <motion.img
            src={asset('brand/flowerboi.png')}
            alt="flower boi"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            style={{
              position: 'absolute',
              right: '-0.72em',
              bottom: '0.02em',
              width: '0.62em',
              mixBlendMode: 'multiply',
            }}
          />
        </motion.h1>

        <motion.p
          className="serif-note"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          style={{ fontSize: 'clamp(17px, 2.4vw, 24px)', marginTop: 10 }}
        >
          art, gifted — because your walls deserve better
          <br />
          and artists deserve more than half.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          style={{ display: 'flex', gap: 12, marginTop: 34 }}
        >
          <Link to="/gallery" className="btn">
            Enter the gallery ↗
          </Link>
          <Link to="/sell" className="btn ghost">
            Sell your art
          </Link>
        </motion.div>
      </div>

      <Marquee />

      {/* ——— FEATURED ——— */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Fresh off the wall</p>
            <h2
              className="display"
              style={{ fontSize: 'clamp(34px, 5vw, 56px)', margin: '12px 0 44px' }}
            >
              This week&rsquo;s drop
            </h2>
          </Reveal>
          <div className="grid">
            {featured.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.08}>
                <Link to={`/art/${a.id}`} className="art-card" style={{ display: 'block' }}>
                  <div className="img-box">
                    <img src={asset(a.image)} alt={a.title} loading="lazy" />
                  </div>
                  <div className="meta">
                    <h3>{a.title}</h3>
                    <span className="price">{krw(a.price)}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— HOW IT WORKS ——— */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">How GFTD works</p>
            <h2
              className="display"
              style={{ fontSize: 'clamp(34px, 5vw, 56px)', margin: '12px 0 44px' }}
            >
              Three steps. Zero gatekeeping.
              <br />
              One picky curator.
            </h2>
          </Reveal>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 22,
            }}
          >
            {[
              {
                n: '01',
                t: 'Shoot it',
                d: 'Snap your piece with your phone. Our AI lifts it onto a clean white product shot — gallery lighting included, no studio required.',
              },
              {
                n: '02',
                t: 'Price it honestly',
                d: 'The AI suggests a fair price from materials, size, your sales history and comparable works. No more guessing, no more 50% commissions.',
              },
              {
                n: '03',
                t: 'Get curated',
                d: 'A human with taste says yes or no. If it\'s a yes, you\'re on the wall. You keep 85% of every sale. Sold pieces ship gift-wrapped.',
              },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <div className="glass" style={{ padding: '34px 30px', height: '100%' }}>
                  <div
                    className="display"
                    style={{ fontSize: 44, color: 'var(--ink-08)', WebkitTextStroke: '1.5px var(--ink-40)' }}
                  >
                    {s.n}
                  </div>
                  <h3 style={{ fontSize: 20, margin: '18px 0 10px', fontWeight: 700 }}>{s.t}</h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-60)' }}>{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— MANIFESTO ——— */}
      <section className="section" style={{ background: '#fff', borderTop: '1px solid var(--ink-08)' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <Reveal>
            <img
              src={asset('brand/blessed.png')}
              alt="GFTD BLESSED"
              style={{ width: 'min(420px, 70vw)', margin: '0 auto 26px', mixBlendMode: 'multiply' }}
            />
            <p
              className="serif-note"
              style={{ fontSize: 'clamp(18px, 2.6vw, 26px)', maxWidth: 640, margin: '0 auto' }}
            >
              Galleries take 50%. We take 15%.
              <br />
              The other 35% belongs to the person who stayed up painting.
            </p>
            <div style={{ marginTop: 30 }}>
              <Link to="/about" className="btn ghost">
                Read the manifesto
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
