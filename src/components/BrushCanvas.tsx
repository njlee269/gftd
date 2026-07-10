import { useEffect, useRef } from 'react'

/**
 * Turns its parent into a canvas: a glass-circle cursor trails painterly,
 * multi-coloured brush dabs that fade out over ~5s. Scoped to the parent element
 * (the hero), so the rest of the page keeps a normal cursor.
 */
const LIFE = 5000 // ms a dab lives before it fully fades
const STEP_PX = 5 // distance between dabs along the stroke
const MAX_DABS = 700

type Dab = { x: number; y: number; r: number; hue: number; t: number }

export default function BrushCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const cursor = cursorRef.current
    if (!canvas || !cursor) return
    const parent = canvas.parentElement!
    const ctx = canvas.getContext('2d')!

    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = parent.getBoundingClientRect()
      canvas.width = r.width * dpr
      canvas.height = r.height * dpr
      canvas.style.width = r.width + 'px'
      canvas.style.height = r.height + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const dabs: Dab[] = []
    const BLUE = 216 // GFTD blue (~#1a6dff)
    let last: { x: number; y: number } | null = null
    // cursor follows with a soft spring
    let cx = -100
    let cy = -100
    let tx = -100
    let ty = -100
    let inside = false

    const addDab = (x: number, y: number) => {
      // small hue jitter keeps it painterly but firmly blue, never rainbow
      const hue = BLUE + (Math.random() * 12 - 6)
      dabs.push({ x, y, r: 15 + Math.random() * 12, hue, t: performance.now() })
      if (dabs.length > MAX_DABS) dabs.shift()
    }

    const onMove = (e: MouseEvent) => {
      const r = parent.getBoundingClientRect()
      tx = e.clientX
      ty = e.clientY
      inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
      if (!inside) {
        last = null
        return
      }
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      if (!last) last = { x, y }
      const dx = x - last.x
      const dy = y - last.y
      const dist = Math.hypot(dx, dy)
      const steps = Math.max(1, Math.floor(dist / STEP_PX))
      for (let i = 1; i <= steps; i++) {
        addDab(last.x + (dx * i) / steps, last.y + (dy * i) / steps)
      }
      last = { x, y }
    }
    window.addEventListener('mousemove', onMove)

    let raf = 0
    const render = () => {
      const now = performance.now()
      const r = parent.getBoundingClientRect()
      ctx.clearRect(0, 0, r.width, r.height)
      for (let i = dabs.length - 1; i >= 0; i--) {
        const d = dabs[i]
        const age = now - d.t
        if (age >= LIFE) {
          dabs.splice(i, 1)
          continue
        }
        const a = Math.pow(1 - age / LIFE, 1.4)
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r)
        g.addColorStop(0, `hsla(${d.hue}, 85%, 58%, ${0.5 * a})`)
        g.addColorStop(0.5, `hsla(${d.hue}, 85%, 55%, ${0.22 * a})`)
        g.addColorStop(1, `hsla(${d.hue}, 85%, 55%, 0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }
      // glass cursor easing toward the mouse
      cx += (tx - cx) * 0.22
      cy += (ty - cy) * 0.22
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`
      cursor.style.opacity = inside ? '1' : '0'
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="brush-canvas" aria-hidden />
      <div ref={cursorRef} className="brush-cursor" aria-hidden />
    </>
  )
}
