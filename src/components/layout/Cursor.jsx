import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let rx = x
    let ry = y
    let hot = false
    let seen = false
    let raf = 0

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      seen = true
      if (dot.current) {
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
        dot.current.style.opacity = '1'
      }
    }

    const onOver = (e) => {
      hot = Boolean(e.target.closest?.('a, button, [data-cursor], input, select, textarea'))
    }

    const loop = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${hot ? 1.7 : 1})`
        ring.current.style.opacity = seen ? (hot ? '1' : '0.7') : '0'
      }
      raf = window.requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    raf = window.requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor__ring" ref={ring} style={{ opacity: 0 }} />
      <div className="cursor__dot" ref={dot} style={{ opacity: 0 }} />
    </div>
  )
}
