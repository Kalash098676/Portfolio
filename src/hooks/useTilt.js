import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import { hasFinePointer, prefersReducedMotion } from '../lib/media.js'

/* 3D tilt towards the cursor, plus --mx / --my for the light on the border. */
export function useTilt(max = 7) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !hasFinePointer() || prefersReducedMotion()) return
    gsap.set(el, { transformPerspective: 900 })
    const rotateX = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3' })
    const rotateY = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3' })

    const move = (e) => {
      const box = el.getBoundingClientRect()
      const x = (e.clientX - box.left) / box.width
      const y = (e.clientY - box.top) / box.height
      rotateX((0.5 - y) * max)
      rotateY((x - 0.5) * max)
      el.style.setProperty('--mx', `${x * 100}%`)
      el.style.setProperty('--my', `${y * 100}%`)
    }
    const leave = () => {
      rotateX(0)
      rotateY(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      gsap.killTweensOf(el)
    }
  }, [max])

  return ref
}
