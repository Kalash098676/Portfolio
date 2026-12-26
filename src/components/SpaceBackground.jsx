import { Component, lazy, Suspense, useEffect, useState } from 'react'
import { isSmallScreen, prefersReducedMotion } from '../lib/media.js'
import { setState, useStore } from '../lib/store.js'
import { ScrollTrigger } from '../lib/gsap.js'

const Universe = lazy(() => import('../three/Universe.jsx'))

const hasWebGL = () => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

class Guard extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error) {
    console.warn('3D scene unavailable, showing the static background instead.', error)
    setState({ scene: 'failed', explore: false })
  }
  render() { return this.state.failed ? null : this.props.children }
}

/* The 3D universe behind the page. It is requested only when the browser is
   idle, so text and navigation are usable first. */
export default function SpaceBackground() {
  const [start, setStart] = useState(false)
  const [dim, setDim] = useState(false)
  const scene = useStore((s) => s.scene)
  const explore = useStore((s) => s.explore)

  useEffect(() => {
    const begin = () => {
      if (hasWebGL()) document.fonts.load("600 40px 'Oxanium Variable'").finally(() => setStart(true))
      else setState({ scene: 'failed' })
    }
    if (window.requestIdleCallback) {
      const id = window.requestIdleCallback(begin, { timeout: 1200 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(begin, 200)
    return () => clearTimeout(id)
  }, [])

  // With reduced motion the camera stays at home, so dim it behind later sections.
  useEffect(() => {
    if (!prefersReducedMotion()) return
    const trigger = ScrollTrigger.create({ trigger: '#about', start: 'top 70%', end: 'max', onToggle: (t) => setDim(t.isActive) })
    return () => trigger.kill()
  }, [])

  return (
    <div className="space" data-state={scene} data-dim={(dim && !explore) || undefined} data-explore={explore || undefined} aria-hidden="true">
      {start && (
        <Guard>
          <Suspense fallback={null}>
            <Universe small={isSmallScreen()} still={prefersReducedMotion()} />
          </Suspense>
        </Guard>
      )}
    </div>
  )
}
