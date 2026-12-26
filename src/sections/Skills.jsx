import { useEffect, useMemo, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ScrollTrigger } from '../lib/gsap.js'
import { prefersReducedMotion } from '../lib/media.js'
import { getState, setState, useStore } from '../lib/store.js'
import { planets } from '../data/portfolio.js'
import { allProjects } from '../data/projects.js'

export default function Skills() {
  const root = useRef(null)
  const tabs = useRef([])
  const index = useStore((s) => s.planet)
  const planet = planets[index]
  const usedIn = useMemo(() => allProjects.filter(({ tech }) => tech.some((name) => planet.match.includes(name))), [planet])

  // Scrolling through the section travels from planet to planet.
  useEffect(() => {
    if (prefersReducedMotion()) return
    let last = -1
    const trigger = ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: ({ progress }) => {
        const next = Math.min(planets.length - 1, Math.floor(progress * planets.length))
        if (next !== last && !getState().explore) setState({ planet: next })
        last = next
      },
    })
    return () => trigger.kill()
  }, [])

  const onKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (index + step + planets.length) % planets.length
    setState({ planet: next })
    tabs.current[next].focus({ preventScroll: true })
  }

  return (
    <section id="skills" ref={root} className="skills" aria-labelledby="skills-title">
      <div className="skills__stage container">
        <h2 id="skills-title">Technology galaxy</h2>
        <div className="skills__console">
          <div className="skills__panel panel" role="tabpanel" id="planet-panel" aria-labelledby={`planet-${index}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={planet.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.18 }}>
                <div>
                  <h3>{planet.name}</h3>
                  <p>{planet.note}</p>
                </div>
                <ul className="tags tags--bright" aria-label={`${planet.name} technologies`}>{planet.tech.map((name) => <li key={name}>{name}</li>)}</ul>
                {usedIn.length > 0 && <p className="skills__used">Used in {usedIn.slice(0, 3).map((p) => p.title).join(', ')}{usedIn.length > 3 && ` and ${usedIn.length - 3} more`}</p>}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="skills__tabs" role="tablist" aria-label="Skill planets" onKeyDown={onKeyDown}>
            {planets.map(({ name, colors }, i) => (
              <button key={name} ref={(el) => { tabs.current[i] = el }} type="button" role="tab" id={`planet-${i}`} aria-selected={i === index} aria-controls="planet-panel" tabIndex={i === index ? 0 : -1} onClick={() => setState({ planet: i })}>
                <span className="skills__dot" style={{ background: `radial-gradient(circle at 32% 28%, ${colors[3]}, ${colors[2]} 38%, ${colors[0]} 88%)` }} aria-hidden="true" />
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
