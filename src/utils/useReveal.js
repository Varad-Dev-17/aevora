import { useEffect } from 'react'

/**
 * Attaches a single IntersectionObserver for Hallmark's reveal-once pattern.
 * Content remains visible when scripting is disabled or reduced motion is active.
 */
export function useReveal(deps = []) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]'))
    if (!nodes.length) return

    if (typeof IntersectionObserver === 'undefined' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((el) => el.classList.add('is-in'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px' }
    )

    nodes.forEach((el) => {
      if (!el.classList.contains('is-in')) {
        io.observe(el)
      }
    })

    return () => io.disconnect()
  }, deps)
}

