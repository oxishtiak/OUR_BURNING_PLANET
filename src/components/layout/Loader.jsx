import { useEffect, useState } from 'react'
import { useStore } from '../../store/useStore'

export default function Loader() {
  const booted = useStore((s) => s.booted)
  const setBooted = useStore((s) => s.setBooted)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    let value = 0
    let finished = false
    const tick = window.setInterval(() => {
      value = Math.min(100, value + 7 + Math.random() * 13)
      setPct(Math.floor(value))
      if (value >= 100 && !finished) {
        finished = true
        window.clearInterval(tick)
        window.setTimeout(() => setBooted(true), 420)
      }
    }, 95)
    return () => window.clearInterval(tick)
  }, [setBooted])

  useEffect(() => {
    document.body.classList.toggle('is-locked', !booted)
    return () => document.body.classList.remove('is-locked')
  }, [booted])

  return (
    <div className={`loader ${booted ? 'is-done' : ''}`} aria-hidden={booted}>
      <div className="loader__inner">
        <div className="loader__orb" />
        <p className="loader__label">Our Burning Planet</p>
        <div className="loader__bar" aria-hidden="true">
          <span style={{ width: `${pct}%` }} />
        </div>
        <p className="loader__pct">{String(pct).padStart(3, '0')}%</p>
      </div>
    </div>
  )
}
