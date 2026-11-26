import { X } from 'lucide-react'
import { sections } from '../../data/content'
import { useStore } from '../../store/useStore'
import { goToSection } from '../../lib/nav'

export default function Overview() {
  const open = useStore((s) => s.overviewOpen)
  const toggleOverview = useStore((s) => s.toggleOverview)

  return (
    <div
      className={`overview ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Section overview"
      aria-hidden={!open}
      inert={open ? undefined : ''}
    >
      <div className="overview__head">
        <div>
          <p className="kicker" style={{ marginBottom: '0.4rem' }}>
            {sections.length} sections
          </p>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)' }}>Jump anywhere</h2>
        </div>
        <button type="button" className="btn btn--ghost" onClick={toggleOverview}>
          <X size={16} aria-hidden="true" /> Close
        </button>
      </div>
      <div className="overview__grid">
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className="overview__card"
            onClick={() => {
              goToSection(i)
              toggleOverview()
            }}
          >
            <span className="overview__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="overview__name">{s.title}</span>
            <span className="mono" style={{ fontSize: '0.62rem', color: 'rgba(242,247,255,.4)' }}>
              {s.label}
            </span>
          </button>
        ))}
      </div>
      <p className="source" style={{ marginTop: '2rem' }}>
        <strong>Presenter</strong>
        <span>← → to move · N notes · O this grid · F fullscreen · P exit presenter mode</span>
      </p>
    </div>
  )
}
