import { Reveal, asset } from '../components/shared'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="wrap" style={{ maxWidth: 760 }}>
        <Reveal>
          <p className="eyebrow">The manifesto</p>
          <h1 className="display" style={{ fontSize: 'clamp(36px, 6vw, 72px)', margin: '14px 0 34px' }}>
            Art shouldn&rsquo;t cost
            <br />
            the artist half.
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="serif-note" style={{ fontSize: 19, lineHeight: 1.85 }}>
            <p style={{ marginBottom: 22 }}>
              I make art. I tried to sell it the normal way. The curator loved
              it — and wanted <strong style={{ fontStyle: 'normal' }}>50%</strong>.
              Half of the canvas I stretched, half of the nights I stayed up,
              half of the story only I could tell. That math never felt like
              curation. It felt like rent.
            </p>
            <p style={{ marginBottom: 22 }}>
              GFTD exists so that anyone who makes something honest can sell it
              at a price a machine can justify and a human can love. You
              photograph your piece, our AI turns it into a gallery listing and
              suggests a fair price from real comparables. Then one curator —
              a person with taste, not a committee — says yes or no.
            </p>
            <p style={{ marginBottom: 22 }}>
              We keep <strong style={{ fontStyle: 'normal' }}>15%</strong>. The
              artist keeps 85. And because the name is GFTD, every piece can be
              sent as a gift: wrapped, handwritten note from the artist,
              no invoice in the box. Art, gifted.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <img
            src={asset('brand/blessed.png')}
            alt="GFTD BLESSED"
            style={{ width: 300, margin: '20px 0 40px', mixBlendMode: 'multiply' }}
          />
        </Reveal>

        <Reveal>
          <h2 className="display" style={{ fontSize: 30, margin: '10px 0 24px' }}>
            How a piece reaches you
          </h2>
          <div style={{ display: 'grid', gap: 14, marginBottom: 50 }}>
            {[
              ['Artist ships to GFTD', 'Accepted pieces travel to our Songdo studio first. We check condition, color and edges against the listing — nothing fake gets through.'],
              ['We package it like a gift', 'Corner protection, wrap, seal, and the artist\'s handwritten note. Even when you buy it for yourself.'],
              ['Insured delivery', 'Korea first (CJ 대한통운), international next. Full refund if it arrives damaged — the artist still gets paid; insurance covers it.'],
            ].map(([t, d], i) => (
              <div key={t} className="glass" style={{ padding: '22px 26px', display: 'flex', gap: 18 }}>
                <div className="display" style={{ fontSize: 26, color: 'var(--ink-40)', minWidth: 34 }}>
                  {i + 1}
                </div>
                <div>
                  <strong style={{ display: 'block', marginBottom: 4 }}>{t}</strong>
                  <span style={{ fontSize: 14, color: 'var(--ink-60)', lineHeight: 1.6 }}>{d}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div style={{ textAlign: 'center', padding: '30px 0 10px' }}>
            <img
              src={asset('brand/flowerboi.png')}
              alt="flower boi"
              style={{ width: 170, margin: '0 auto 16px', mixBlendMode: 'multiply' }}
            />
            <p className="serif-note" style={{ fontSize: 17, marginBottom: 26 }}>
              flower boi says: i will be okay. so will your walls.
            </p>
            <Link to="/gallery" className="btn">
              Enter the gallery ↗
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
