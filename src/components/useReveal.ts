import { useLayoutEffect, useRef } from 'react'

/**
 * Fades a section up the first time it scrolls into view, once, and never again.
 *
 * Progressive enhancement: the section is rendered visible, and only hidden
 * (`data-reveal="hidden"`, styled in `src/index.css`) when it starts below the
 * fold, `IntersectionObserver` exists, and the visitor hasn't asked for reduced
 * motion. Without JavaScript, in jsdom, or under `prefers-reduced-motion`,
 * nothing is ever hidden. A section already on screen at load isn't animated,
 * so nothing above the fold blinks.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver !== 'function') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (element.getBoundingClientRect().top < window.innerHeight) return

    element.dataset.reveal = 'hidden'
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also reveal anything already scrolled past (a jump to the end of the page).
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return
        element.dataset.reveal = 'shown'
        observer.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      delete element.dataset.reveal
    }
  }, [])

  return ref
}
