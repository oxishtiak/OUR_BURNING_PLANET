export function goToSection(index) {
  const el = document.querySelectorAll('[data-section]')[index]
  if (!el) return
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { duration: 1.15, offset: 0 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export function toggleFullscreen() {
  const doc = document
  if (!doc.fullscreenElement) {
    doc.documentElement.requestFullscreen?.().catch(() => {})
  } else {
    doc.exitFullscreen?.().catch(() => {})
  }
}
