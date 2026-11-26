import { X } from 'lucide-react'
import { notesBySection, sections } from '../../data/content'
import { useStore } from '../../store/useStore'

export default function NotesPanel() {
  const open = useStore((s) => s.notesOpen)
  const active = useStore((s) => s.active)
  const toggleNotes = useStore((s) => s.toggleNotes)
  const section = sections[active] ?? sections[0]
  const notes = notesBySection[section.id] ?? []

  return (
    <aside
      className={`panel ${open ? 'is-open' : ''}`}
      aria-hidden={!open}
      aria-label="Speaker notes"
      inert={open ? undefined : ''}
    >
      <div className="panel__head">
        <span className="panel__title">
          Notes · {String(active + 1).padStart(2, '0')} {section.label}
        </span>
        <button type="button" className="panel__close" onClick={toggleNotes} aria-label="Close notes">
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>{section.title}</h3>
      <ul>
        {notes.map((n, i) => (
          <li key={i}>{n}</li>
        ))}
      </ul>
      <p className="source" style={{ marginTop: '1.6rem' }}>
        <strong>Keys</strong>
        <span>← → sections · N notes · O overview · F fullscreen · P presenter</span>
      </p>
    </aside>
  )
}
