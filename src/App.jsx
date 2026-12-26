import { useEffect } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import SpaceBackground from './components/SpaceBackground.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ExploreHud from './components/ExploreHud.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Analytics from './sections/Analytics.jsx'
import Achievements from './sections/Achievements.jsx'
import Contact from './sections/Contact.jsx'
import { connectJourney } from './lib/journey.js'
import { ScrollTrigger } from './lib/gsap.js'
import { useStore } from './lib/store.js'
import { useReveal } from './hooks/useReveal.js'

export default function App() {
  const explore = useStore((s) => s.explore)
  useReveal()

  useEffect(() => {
    const disconnect = connectJourney()
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return disconnect
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <SpaceBackground />
      <div className="page" inert={explore}>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Analytics />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
      <AnimatePresence>{explore && <ExploreHud />}</AnimatePresence>
      <ProjectDialog />
    </MotionConfig>
  )
}
