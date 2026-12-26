import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap.js'

/* Any element with data-reveal rises into place the first time it is seen.
   Opacity is used rather than visibility so keyboard focus still reaches it. */
export function useReveal() {
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const items = gsap.utils.toArray('[data-reveal]')
      gsap.set(items, { opacity: 0, y: 44 })
      ScrollTrigger.batch(items, {
        start: 'top 94%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.09,
            overwrite: true,
            clearProps: 'transform,opacity',
          }),
      })
    })
    return () => mm.revert()
  }, [])
}
