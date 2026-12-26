import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Image, MousePointerClick } from 'lucide-react'
import { prefersReducedMotion } from '../lib/media.js'
import { openProject } from '../lib/store.js'
import CountUp from './CountUp.jsx'
import ProjectArt from './ProjectArt.jsx'
import ProjectLinks, { Tags } from './ProjectLinks.jsx'

/* A list of projects beside one large screen. Used for web projects and dashboards.
   Dashboards on Tableau Public can be switched to the live, clickable version. */
export default function ProjectViewer({ id: viewerId, label, projects }) {
  const [active, setActive] = useState(0)
  const [live, setLive] = useState(false)
  const tabs = useRef([])
  const project = projects[active]

  const select = (index) => {
    setActive(index)
    setLive(false)
    // On small screens the list is a sliding row: bring the chosen project to the middle.
    const tab = tabs.current[index]
    const row = tab.parentElement
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  const onKeyDown = (event) => {
    const last = projects.length - 1
    const next = {
      ArrowDown: active === last ? 0 : active + 1, ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    select(next)
    tabs.current[next].focus({ preventScroll: true })
  }

  return (
    <div className="viewer panel" data-reveal>
      <div className="viewer__tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {projects.map(({ id, title, subtitle, tool }, i) => (
          <button key={id} ref={(el) => { tabs.current[i] = el }} type="button" role="tab" id={`tab-${id}`} aria-selected={i === active} aria-controls={`${viewerId}-panel`} tabIndex={i === active ? 0 : -1} onClick={() => select(i)}>
            {i === active && <motion.span layoutId={`${viewerId}-active`} className="viewer__active" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
            <strong>{title.replace(/ Dashboard$/, '')}</strong>
            <span className="viewer__tool">{tool ?? subtitle}</span>
          </button>
        ))}
      </div>
      <div className="viewer__panel" role="tabpanel" id={`${viewerId}-panel`} aria-labelledby={`tab-${project.id}`}>
        <div className="viewer__screen">
          {live ? <iframe src={project.embed} title={`${project.title}, interactive dashboard`} allowFullScreen />
            : project.images.length ? <img key={project.id} src={project.images[0]} alt={`Screenshot of ${project.title}`} width="1200" height="675" loading="lazy" />
              : <ProjectArt kind={project.art} />}
          {project.embed && (
            <button type="button" className="button button--small viewer__live" onClick={() => setLive(!live)}>
              {live ? <><Image size={16} aria-hidden="true" /> Show screenshot</> : <><MousePointerClick size={16} aria-hidden="true" /> Use live dashboard</>}
            </button>
          )}
        </div>
        {project.kpis && (
          <dl className="kpis">
            {project.kpis.map(([label, value]) => <div key={label}><dt>{label}</dt><dd><CountUp value={value} /></dd></div>)}
          </dl>
        )}
        <div className="viewer__info">
          <div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {!project.tool && <Tags items={project.tech} />}
          </div>
          <div className="viewer__actions">
            <button type="button" className="button button--small" onClick={() => openProject(project)} aria-haspopup="dialog">Case study</button>
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </div>
  )
}
