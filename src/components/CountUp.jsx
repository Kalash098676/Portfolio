import { useEffect, useRef } from 'react'
import { animate } from 'framer-motion'
import { prefersReducedMotion } from '../lib/media.js'

/* Counts up to a value such as "$997K" or "182,115", keeping its format. */
export default function CountUp({ value }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const [, before, number, after] = value.match(/^(\D*)([\d,.]+)(.*)$/) ?? []
    if (!number || prefersReducedMotion()) return
    const decimals = number.split('.')[1]?.length ?? 0
    const controls = animate(0, parseFloat(number.replaceAll(',', '')), {
      duration: 1.1,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (n) => { el.textContent = before + n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + after },
      onComplete: () => { el.textContent = value },
    })
    return () => { controls.stop(); el.textContent = value }
  }, [value])
  return <span ref={ref}>{value}</span>
}
