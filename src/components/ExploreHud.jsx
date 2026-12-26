import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { moveTour, openProject, setState, stopExplore, TOUR, useStore } from '../lib/store.js'

const WORLDS = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['analytics', 'Data'], ['achievements', 'Achievements'], ['contact', 'Contact']]

/* Controls for Explore mode. Everything works with buttons and arrow keys, so
   nobody has to understand the 3D controls. */
export default function ExploreHud() {
  const stop = useStore((s) => s.stop)
  const projectOpen = useStore((s) => !!s.project)
  const place = TOUR[stop]
  const next = useRef(null)

  useEffect(() => {
    const before = document.activeElement
    next.current.focus({ preventScroll: true })
    document.documentElement.classList.add('is-exploring')
    return () => {
      document.documentElement.classList.remove('is-exploring')
      requestAnimationFrame(() => before?.focus?.({ preventScroll: true }))
    }
  }, [])

  useEffect(() => {
    if (projectOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') stopExplore()
      if (e.key === 'ArrowRight') moveTour(1)
      if (e.key === 'ArrowLeft') moveTour(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [projectOpen])

  const read = () => {
    stopExplore()
    requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(place.id).scrollIntoView({ behavior: 'instant' })))
  }

  return (
    <motion.div className="explore" role="region" aria-label="Explore the universe" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="explore__top hud">
        <div className="explore__worlds" role="group" aria-label="Worlds">
          {WORLDS.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={place.id === id} onClick={() => setState({ stop: TOUR.findIndex((t) => t.id === id) })}>{label}</button>
          ))}
        </div>
        <button type="button" className="button button--small" onClick={stopExplore}><X size={17} aria-hidden="true" /> Exit</button>
      </div>
      <div className="explore__bottom hud panel">
        <button type="button" className="icon-button" aria-label="Previous place" onClick={() => moveTour(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
        <div className="explore__info" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={stop} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
              <h2>{place.title}</h2>
              <p>{place.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="explore__actions">
          {place.project
            ? <button type="button" className="button button--small button--primary" onClick={() => openProject(place.project)}>Open project</button>
            : <button type="button" className="button button--small button--primary" onClick={read}>Read section</button>}
        </div>
        <button ref={next} type="button" className="icon-button" aria-label="Next place" onClick={() => moveTour(1)}><ArrowRight size={20} aria-hidden="true" /></button>
      </div>
    </motion.div>
  )
}
