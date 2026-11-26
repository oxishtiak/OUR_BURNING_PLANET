import { useEffect } from 'react'
import { useStore } from '../store/useStore'
import { goToSection, toggleFullscreen } from '../lib/nav'

export function usePresenterKeys() {
  useEffect(() => {
    const onKey = (e) => {
      const s = useStore.getState()
      const tag = e.target?.tagName
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable

      if (e.metaKey || e.ctrlKey || e.altKey) return

      if (e.key === 'Escape') {
        if (s.overviewOpen) s.toggleOverview()
        if (s.notesOpen) s.toggleNotes()
        return
      }

      if (typing) return

      switch (e.key) {
        case 'p':
        case 'P':
          s.togglePresenter()
          return
        case 'f':
        case 'F':
          toggleFullscreen()
          return
        case 'n':
        case 'N':
          s.toggleNotes()
          return
        case 'o':
        case 'O':
          s.toggleOverview()
          return
        default:
          break
      }

      if (!s.presenter || s.overviewOpen) return

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault()
        goToSection(Math.min(14, s.active + 1))
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        goToSection(Math.max(0, s.active - 1))
      } else if (e.key === 'Home') {
        e.preventDefault()
        goToSection(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        goToSection(14)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}
