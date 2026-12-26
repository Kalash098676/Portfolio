import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Image, Maximize2, MousePointerClick } from 'lucide-react'
import { prefersReducedMotion } from '../lib/media.js'
import { openProject } from '../lib/store.js'
import CountUp from './CountUp.jsx'
import ProjectArt from './ProjectArt.jsx'
import ProjectLinks, { Tags } from './ProjectLinks.jsx'

/* A list of projects beside the details of the selected one. Used for web projects and dashboards.
   Dashboards on Tableau Public can be switched to the live, clickable version. */
export default function ProjectViewer({ id: viewerId, label, projects }) {
  const [active, setActive] = useState(0)
  const [live, setLive] = useState(false)
  const tabs = useRef([])
  const root = useRef(null)
  const near = useInView(root, { once: true, margin: '1200px 0px' })

  // Load the screenshots shortly before the list is reached, so switching is instant.
  useEffect(() => {
    if (near) projects.forEach(({ images }) => { if (images.length) new window.Image().src = images[0] })
  }, [near, projects])
  const project = projects[active]
  const [heading, points] = project.features ? ['Key features', project.features]
    : project.findings ? ['Key findings', project.findings] : ['What it analyses', project.analysis]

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
    <div ref={root} className="viewer panel" data-reveal>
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
        <div className="viewer__top" data-live={live || undefined}>
          <div className="viewer__media">
            <div className="viewer__screen">
              {live ? <iframe src={project.embed} title={`${project.title}, interactive dashboard`} allowFullScreen /> : (
                <button type="button" className="viewer__open" onClick={() => openProject(project)} aria-haspopup="dialog" aria-label={`Open the case study of ${project.title}`}>
                  {project.images.length ? <img key={project.id} src={project.images[0]} alt="" width="1200" height="675" loading={near ? 'eager' : 'lazy'} /> : <ProjectArt kind={project.art} />}
                  <span className="viewer__zoom" aria-hidden="true"><Maximize2 size={16} /></span>
                </button>
              )}
            </div>
            {project.embed && (
              <button type="button" className="button button--small viewer__live" onClick={() => setLive(!live)}>
                {live ? <><Image size={16} aria-hidden="true" /> Show screenshot</> : <><MousePointerClick size={16} aria-hidden="true" /> Use live dashboard</>}
              </button>
            )}
          </div>
          <div className="viewer__info">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <Tags items={project.tech} />
            <div className="viewer__actions">
              <ProjectLinks project={project} />
              <button type="button" className="button button--small" onClick={() => openProject(project)} aria-haspopup="dialog">Case study</button>
            </div>
          </div>
        </div>
        {project.kpis && (
          <dl className="kpis">
            {project.kpis.map(([label, value]) => <div key={label}><dt>{label}</dt><dd><CountUp value={value} /></dd></div>)}
          </dl>
        )}
        {points && (
          <div className="viewer__points">
            <h4>{heading}</h4>
            <ul>{points.slice(0, 4).map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
        )}
      </div>
    </div>
  )
}
