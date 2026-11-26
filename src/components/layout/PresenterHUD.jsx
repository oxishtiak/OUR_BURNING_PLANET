import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, StickyNote } from 'lucide-react'
import { sections } from '../../data/content'
import { useStore } from '../../store/useStore'
import { goToSection } from '../../lib/nav'

function format(total) {
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function PresenterHUD() {
  const presenter = useStore((s) => s.presenter)
  const active = useStore((s) => s.active)
  const toggleNotes = useStore((s) => s.toggleNotes)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (!presenter) return
    const t = window.setInterval(() => setSeconds((v) => v + 1), 1000)
    return () => window.clearInterval(t)
  }, [presenter])

  if (!presenter) return null

  const section = sections[active] ?? sections[0]

  return (
    <div className="hud" role="status" aria-live="polite">
      <span className="hud__count mono">
        {String(active + 1).padStart(2, '0')}/{sections.length}
      </span>
      <span className="hud__sep" aria-hidden="true" />
      <span className="hud__section">{section.title}</span>
      <span className="hud__sep" aria-hidden="true" />
      <span className="mono">{format(seconds)}</span>
      <span className="hud__sep" aria-hidden="true" />
      <button type="button" onClick={() => goToSection(Math.max(0, active - 1))} aria-label="Previous section">
        <ChevronLeft size={13} aria-hidden="true" />
      </button>
      <button type="button" onClick={() => goToSection(Math.min(sections.length - 1, active + 1))} aria-label="Next section">
        <ChevronRight size={13} aria-hidden="true" />
      </button>
      <button type="button" onClick={toggleNotes} aria-label="Speaker notes (N)">
        <StickyNote size={13} aria-hidden="true" />
      </button>
    </div>
  )
}
