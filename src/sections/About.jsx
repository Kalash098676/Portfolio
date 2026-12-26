import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { prefersReducedMotion } from '../lib/media.js'
import { certifications, profile, timeline } from '../data/portfolio.js'

/* Types the current focus areas, line by line. The full text is always there for screen readers. */
function Terminal() {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.5 })
  const lines = ['$ cat currently-learning.txt', ...profile.focus]
  const full = lines.join('\n')
  const [length, setLength] = useState(() => (prefersReducedMotion() ? full.length : 0))
  useEffect(() => {
    if (!seen || length >= full.length) return
    const timer = setTimeout(() => setLength(length + 2), 24)
    return () => clearTimeout(timer)
  }, [seen, length, full.length])
  return (
    <div ref={ref} className="terminal">
      <p className="sr-only">Currently learning: {profile.focus.join(', ')}.</p>
      <pre aria-hidden="true"><span className="terminal__ghost">{full}</span><span className="terminal__text">{full.slice(0, length)}<i /></span></pre>
    </div>
  )
}

export default function About() {
  const degree = timeline.find((entry) => entry.icon === 'education')
  return (
    <section id="about" className="section container about" aria-labelledby="about-title">
      <div className="identity panel" data-reveal>
        <div className="identity__top">
          <div className="identity__photo">
            <span aria-hidden="true" /><span aria-hidden="true" />
            <img src={profile.photo} alt={profile.name} width="460" height="460" />
          </div>
          <div>
            <h2 id="about-title">About me</h2>
            <p className="identity__name">{profile.name}</p>
          </div>
        </div>
        {profile.about.map((text) => <p key={text}>{text}</p>)}
        <p>{profile.goal}</p>
        <dl className="identity__facts">
          <div><dt>Education</dt><dd>{degree.title}, {degree.place}, {degree.period}</dd></div>
          <div><dt>Certification</dt><dd>{certifications[0].title}. <a href="#achievements">See all {certifications.length}</a></dd></div>
          <div><dt>Interests</dt><dd>{profile.interests.join(', ')}</dd></div>
        </dl>
        <Terminal />
      </div>
    </section>
  )
}
