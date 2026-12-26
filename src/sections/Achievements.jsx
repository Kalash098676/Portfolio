import { useEffect, useRef } from 'react'
import { Award, Briefcase, GraduationCap } from 'lucide-react'
import { gsap } from '../lib/gsap.js'
import { useTilt } from '../hooks/useTilt.js'
import { certifications, timeline } from '../data/portfolio.js'

const ICONS = { work: Briefcase, education: GraduationCap }

function Certificate({ title, issuer, lead }) {
  const tilt = useTilt(9)
  return (
    <li className={lead ? 'cert-slot cert-slot--lead' : 'cert-slot'} data-reveal>
      <div ref={tilt} className="cert card glow">
        <Award size={lead ? 34 : 24} aria-hidden="true" />
        <div><h4>{title}</h4><p>{issuer}</p></div>
      </div>
    </li>
  )
}

export default function Achievements() {
  const list = useRef(null)
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(list.current, { '--drawn': 0 }, { '--drawn': 1, ease: 'none', scrollTrigger: { trigger: list.current, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 } })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="achievements" className="section container" aria-labelledby="achievements-title">
      <div className="heading"><h2 id="achievements-title" data-reveal>Achievement station</h2></div>
      <h3 className="group" data-reveal>Experience and education</h3>
      <ol ref={list} className="timeline">
        {timeline.map(({ icon, period, title, place, score, points }) => {
          const Icon = ICONS[icon]
          return (
            <li key={title}>
              <span className="timeline__icon"><Icon size={20} aria-hidden="true" /></span>
              <div className="timeline__card card" data-reveal>
                <p className="timeline__period">{period}</p>
                <h4>{title}</h4>
                <p className="timeline__place">{place}{score && <strong>{score}</strong>}</p>
                {points && <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>}
              </div>
            </li>
          )
        })}
      </ol>
      <h3 className="group" data-reveal>Certifications</h3>
      <ul className="certs">{certifications.map((c, i) => <Certificate key={c.title} {...c} lead={i === 0} />)}</ul>
    </section>
  )
}
