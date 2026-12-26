import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Menu, Orbit, X } from 'lucide-react'
import { ScrollTrigger } from '../lib/gsap.js'
import { startExplore, useStore } from '../lib/store.js'
import { profile } from '../data/portfolio.js'
import SoundToggle from './SoundToggle.jsx'

const LINKS = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['analytics', 'Data Analytics'],
  ['achievements', 'Achievements'],
  ['contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const has3D = useStore((s) => s.scene !== 'failed')
  // The skills stage fills the screen, so the button would cover its controls.
  const showTop = scrolled && active !== 'skills'
  const header = useRef(null)
  const bar = useRef(null)
  const menuButton = useRef(null)

  useEffect(() => {
    const triggers = LINKS.map(([id]) =>
      ScrollTrigger.create({ trigger: `#${id}`, start: 'top 50%', end: 'bottom 50%', onToggle: (t) => t.isActive && setActive(id) }))
    triggers.push(ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (t) => {
        bar.current.style.transform = `scaleX(${t.progress})`
        setScrolled(t.scroll() > 400)
      },
    }))
    return () => triggers.forEach((t) => t.kill())
  }, [])

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current.focus()
      }
      if (e.type === 'pointerdown' && !header.current.contains(e.target)) setOpen(false)
    }
    window.addEventListener('keydown', close)
    window.addEventListener('pointerdown', close)
    return () => {
      window.removeEventListener('keydown', close)
      window.removeEventListener('pointerdown', close)
    }
  }, [open])

  const links = (place) => LINKS.map(([id, label]) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
      {label}
      {place === 'bar' && active === id && <motion.span layoutId="nav-active" className="nav__active" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
    </a>
  ))

  return (
    <>
      <span className="nav-shade" aria-hidden="true" />
      <span ref={bar} className="progress" aria-hidden="true" />
      <header ref={header} className="nav panel">
        <a className="nav__brand" href="#home" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width="30" height="30" /> <span>{profile.name}</span>
        </a>
        <nav className="nav__links" aria-label="Main">{links('bar')}</nav>
        <div className="nav__tools">
          {has3D && (
            <button type="button" className="button button--small nav__explore" onClick={() => startExplore()}>
              <Orbit size={17} aria-hidden="true" /> Explore
            </button>
          )}
          <SoundToggle />
          <button ref={menuButton} type="button" className="icon-button nav__menu" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav id="mobile-menu" className="nav__sheet" aria-label="Main" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}>
              {links('sheet')}
              {has3D && <button type="button" onClick={() => { setOpen(false); startExplore() }}><Orbit size={18} aria-hidden="true" /> Explore the universe</button>}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <a className="icon-button to-top" href="#home" aria-label="Back to top" data-show={showTop || undefined} tabIndex={showTop ? 0 : -1}>
        <ArrowUp size={20} aria-hidden="true" />
      </a>
    </>
  )
}
