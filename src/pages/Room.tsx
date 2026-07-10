import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'

/* every product image, bundled at build time — drop more in and they appear */
const modules = import.meta.glob('../assets/room/*.jpg', { eager: true, query: '?url', import: 'default' })
const IMAGES: string[] = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url as string)

/* ---- cylinder geometry ---- */
const RINGS = 2
const PER_RING = Math.ceil(IMAGES.length / RINGS)
const STEP = 360 / PER_RING
const TILE_W = 160
const TILE_H = 200
const GAP = 44
const RADIUS = Math.round(((TILE_W + GAP) * PER_RING) / (2 * Math.PI))
const ROW_Y = 250 // vertical distance between the two rings
const SENS = 0.26
const FRICTION = 0.94
const AUTO = 0.03

type TileDef = { img: string; baseAngle: number; y: number }

const tiles: TileDef[] = IMAGES.map((img, t) => {
  const ring = Math.floor(t / PER_RING)
  const idx = t % PER_RING
  return {
    img,
    baseAngle: idx * STEP + ring * (STEP / 2),
    y: (ring - (RINGS - 1) / 2) * ROW_Y,
  }
})

function cosAt(worldAngle: number) {
  return Math.cos((worldAngle * Math.PI) / 180)
}

function Tile({ def, rot }: { def: TileDef; rot: ReturnType<typeof useMotionValue<number>> }) {
  const { img, baseAngle, y } = def
  const opacity = useTransform(rot, (r) => {
    const c = cosAt(baseAngle + r)
    return Math.max(0.05, (c + 0.3) / 1.3)
  })
  const brightness = useTransform(rot, (r) => {
    const c = cosAt(baseAngle + r)
    return `brightness(${(0.4 + 0.6 * Math.max(0, c)).toFixed(3)})`
  })
  return (
    <motion.div
      className="room-tile"
      style={{
        width: TILE_W,
        height: TILE_H,
        marginLeft: -TILE_W / 2,
        marginTop: -TILE_H / 2,
        opacity,
        transform: `rotateY(${baseAngle}deg) translateZ(${RADIUS}px) translateY(${y}px)`,
      }}
    >
      <motion.div className="room-tile-face" style={{ filter: brightness }}>
        <img src={img} alt="" draggable={false} loading="lazy" />
      </motion.div>
    </motion.div>
  )
}

export default function Room() {
  const rot = useMotionValue(0)
  const drag = useRef({ active: false, lastX: 0 })
  const vel = useRef(0)
  const idle = useRef(false)

  useEffect(() => {
    let raf = 0
    const tick = () => {
      if (!drag.current.active) {
        if (Math.abs(vel.current) > 0.02) {
          rot.set(rot.get() + vel.current)
          vel.current *= FRICTION
        } else {
          vel.current = 0
          if (idle.current) rot.set(rot.get() + AUTO)
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const wake = setTimeout(() => (idle.current = true), 1400)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(wake)
    }
  }, [rot])

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { active: true, lastX: e.clientX }
    vel.current = 0
    idle.current = false
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.active) return
    const dx = e.clientX - drag.current.lastX
    drag.current.lastX = e.clientX
    const d = dx * SENS
    rot.set(rot.get() + d)
    vel.current = d
  }
  const onPointerUp = () => {
    drag.current.active = false
    idle.current = true
  }
  const onWheel = (e: React.WheelEvent) => {
    idle.current = false
    const d = (e.deltaY + e.deltaX) * 0.04
    rot.set(rot.get() + d)
    vel.current = d * 0.5
  }

  // the room is its own sealed space: no page scroll while you're in it
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  return (
    <div
      className="room"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      onWheel={onWheel}
    >
      <div className="room-head">
        <p className="eyebrow" style={{ color: 'rgba(255,255,255,.5)' }}>
          The Room · {IMAGES.length} pieces, one of one
        </p>
        <h1 className="display room-title">BLACK ROOM</h1>
        <p className="room-hint">drag · scroll to explore the wall</p>
      </div>

      <div className="room-stage">
        <motion.div className="room-cylinder" style={{ rotateY: rot, rotateX: 4 }}>
          {tiles.map((def, i) => (
            <Tile key={i} def={def} rot={rot} />
          ))}
        </motion.div>
      </div>

      <div className="room-fog" />
    </div>
  )
}
