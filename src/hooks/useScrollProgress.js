import { useEffect } from 'react'
import { useStore } from '../store/useStore'

/** Tracks scroll progress and the section crossing the viewport centre. */
export function useSectionTracking() {
  useEffect(() => {
    const setActive = useStore.getState().setActive
    const setProgress = useStore.getState().setProgress

    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const els = Array.from(document.querySelectorAll('[data-section]'))
    if (!els.length) return () => window.removeEventListener('scroll', onScroll)

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(Number(visible.target.dataset.index))
      },
      { rootMargin: '-35% 0px -35% 0px', threshold: [0, 0.1, 0.3, 0.6, 1] },
    )
    els.forEach((el) => io.observe(el))

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])
}
