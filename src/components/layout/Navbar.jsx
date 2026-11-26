import { LayoutGrid, Maximize, Presentation } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { goToSection, toggleFullscreen } from '../../lib/nav'

export default function Navbar() {
  const presenter = useStore((s) => s.presenter)
  const togglePresenter = useStore((s) => s.togglePresenter)
  const toggleOverview = useStore((s) => s.toggleOverview)

  return (
    <nav className="nav" aria-label="Primary">
      <button type="button" className="nav__brand" onClick={() => goToSection(0)}>
        <span className="nav__dot" aria-hidden="true" />
        Our Burning Planet
      </button>

      <div className="nav__links">
        <button
          type="button"
          className={`nav__btn ${presenter ? 'is-on' : ''}`}
          onClick={togglePresenter}
          aria-pressed={presenter}
          title="Toggle presenter mode (P)"
        >
          <Presentation size={14} aria-hidden="true" />
          <span>Presenter</span>
          <kbd className="kbd">P</kbd>
        </button>
        <button
          type="button"
          className="nav__btn"
          onClick={toggleOverview}
          title="Section overview (O)"
        >
          <LayoutGrid size={14} aria-hidden="true" />
          <span>Contents</span>
        </button>
        <button
          type="button"
          className="nav__btn"
          onClick={toggleFullscreen}
          aria-label="Toggle fullscreen"
          title="Fullscreen (F)"
        >
          <Maximize size={14} aria-hidden="true" />
        </button>
      </div>
    </nav>
  )
}
