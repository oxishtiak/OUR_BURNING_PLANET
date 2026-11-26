import { useEffect, useState } from 'react'

/** True while the element is anywhere in the viewport. Used to park 3D render loops. */
export function useInView(ref, rootMargin = '0px') {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin, threshold: 0 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, rootMargin])

  return visible
}
