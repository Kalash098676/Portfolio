import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Download, Orbit } from 'lucide-react'
import { gsap } from '../lib/gsap.js'
import { prefersReducedMotion } from '../lib/media.js'
import { startExplore, useStore } from '../lib/store.js'
import { profile } from '../data/portfolio.js'

const item = { hidden: { opacity: 0, y: 30, filter: 'blur(8px)' }, shown: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] } } }
const letter = { hidden: { opacity: 0, y: '0.5em', rotateX: -80 }, shown: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } } }

export default function Hero() {
  const root = useRef(null)
  const has3D = useStore((s) => s.scene !== 'failed')

  useEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.hero__content', { y: 0, opacity: 1 }, {
        y: -110, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'bottom 75%', end: 'bottom 15%', scrub: true },
      })
      gsap.fromTo('.hero__scroll', { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '+=200', scrub: true } })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="home" ref={root} className="hero container" aria-labelledby="hero-title">
      <motion.div className="hero__content" initial={prefersReducedMotion() ? false : 'hidden'} animate="shown" variants={{ shown: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } }}>
        <h1 id="hero-title" aria-label={`Hello, I'm ${profile.name}`}>
          <motion.span className="hero__hello" variants={item} aria-hidden="true">Hello, I'm</motion.span>
          <motion.span className="hero__name" variants={{ shown: { transition: { staggerChildren: 0.035 } } }} aria-hidden="true">
            {profile.name.split(' ').map((word) => (
              <span key={word} className="hero__word">{[...word].map((char, i) => <motion.span key={i} variants={letter}>{char}</motion.span>)}</span>
            ))}
          </motion.span>
        </h1>
        <motion.p className="hero__roles" variants={item}>{profile.roles.map((role) => <span key={role}>{role}</span>)}</motion.p>
        <motion.p className="hero__headline" variants={item}>{profile.headline}</motion.p>
        <motion.div className="hero__actions" variants={item}>
          {has3D && <button type="button" className="button button--primary" onClick={() => startExplore()}><Orbit size={19} aria-hidden="true" /> Explore My Universe</button>}
          <a className="button" href="#projects">View My Projects</a>
          <a className="button" href={profile.resume} download><Download size={18} aria-hidden="true" /> Download Resume</a>
        </motion.div>
      </motion.div>
      <a className="hero__scroll" href="#about" aria-label="Scroll to About"><span /></a>
    </section>
  )
}
