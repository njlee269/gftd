import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { NavLink, Link } from 'react-router-dom'

const BASE = import.meta.env.BASE_URL

export const asset = (p: string) => BASE + p

export function Nav() {
  const links = [
    { to: '/', label: 'Home' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/room', label: 'The Room' },
    { to: '/sell', label: 'Sell your art' },
    { to: '/curate', label: 'Curation' },
    { to: '/about', label: 'About' },
  ]
  return (
    <div className="nav-shell">
      <motion.nav
        className="nav glass-strong"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Link to="/">
          <img className="mark" src={asset('brand/logo.png')} alt="GFTD" />
        </Link>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) => 'link' + (isActive ? ' on' : '')}
            end={l.to === '/'}
          >
            {l.label}
          </NavLink>
        ))}
      </motion.nav>
    </div>
  )
}

export function Reveal({
  children,
  delay = 0,
  y = 28,
}: {
  children: ReactNode
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Marquee() {
  const words = [
    'ART, GIFTED',
    '✼',
    'NO 50% COMMISSION',
    '✼',
    'ARTISTS KEEP 85%',
    '✼',
    'CURATED, NOT CROWDED',
    '✼',
    'GFTD BLESSED',
    '✼',
  ]
  const row = words.join('  ')
  return (
    <div className="marquee">
      <div className="marquee-inner">
        <span>{row}</span>
        <span aria-hidden>{row}</span>
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div
        className="wrap"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 40,
          justifyContent: 'space-between',
        }}
      >
        <div>
          <img
            src={asset('brand/logo.png')}
            alt="GFTD"
            style={{ height: 34, mixBlendMode: 'multiply', marginBottom: 14 }}
          />
          <div>
            GFTD — art, gifted. Every piece curated by a human, priced with
            help from a machine.
          </div>
        </div>
        <div>
          상호: 온갓 (ON GOD) · 대표: 이은재
          <br />
          사업자등록번호: 766-69-00562 · 통신판매업 신고
          <br />
          인천광역시 연수구 송도과학로28번길 50
          <br />© {new Date().getFullYear()} GFTD. All pieces one of one.
        </div>
      </div>
    </footer>
  )
}
