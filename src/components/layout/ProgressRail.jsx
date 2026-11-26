import { sections } from '../../data/content'
import { useStore } from '../../store/useStore'
import { goToSection } from '../../lib/nav'

export default function ProgressRail() {
  const active = useStore((s) => s.active)

  return (
    <nav className="rail" aria-label="Section navigation">
      {sections.map((s, i) => (
        <button
          key={s.id}
          type="button"
          className={`rail__item ${active === i ? 'is-on' : ''}`}
          onClick={() => goToSection(i)}
          aria-label={`Go to ${s.label}`}
          aria-current={active === i ? 'true' : undefined}
        >
          <span className="rail__dot" aria-hidden="true" />
          <span className="rail__label">
            {String(i + 1).padStart(2, '0')} — {s.label}
          </span>
        </button>
      ))}
    </nav>
  )
}
