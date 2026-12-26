import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { dataProjects, webProjects } from '../data/projects.js'
import { openProject, useStore } from '../lib/store.js'
import ProjectArt from './ProjectArt.jsx'
import ProjectLinks, { Tags } from './ProjectLinks.jsx'

const rise = { hidden: { opacity: 0, y: 26 }, shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] } } }

function Block({ title, children }) {
  if (!children || (Array.isArray(children) && !children.length)) return null
  return (
    <motion.section variants={rise}>
      <h3>{title}</h3>
      {Array.isArray(children) ? <ul>{children.map((line) => <li key={line}>{line}</li>)}</ul> : <p>{children}</p>}
    </motion.section>
  )
}

function CaseStudy({ project, close }) {
  const [shot, setShot] = useState(0)
  const group = project.tool ? dataProjects : webProjects
  const next = group[(group.indexOf(project) + 1) % group.length]
  const { title, subtitle, tool, description, images, art, kpis, tech } = project
  return (
    <motion.div className="study" initial="hidden" animate="shown" variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } } }}>
      <header className="study__header">
        <div>
          <p className="study__kind">{subtitle ?? `${tool} dashboard`}</p>
          <h2 id="study-title">{title}</h2>
        </div>
        <button type="button" className="icon-button" onClick={close} aria-label="Close"><X size={20} aria-hidden="true" /></button>
      </header>
      <motion.div className="study__screen" variants={{ hidden: { opacity: 0, scale: 0.94, rotateX: 14 }, shown: { opacity: 1, scale: 1, rotateX: 0, transition: { duration: 0.75, ease: [0.2, 0.8, 0.2, 1] } } }}>
        {images.length ? <img key={shot} src={images[shot]} alt={`${title}, screenshot ${shot + 1} of ${images.length}`} width="1200" height="675" /> : <ProjectArt kind={art} />}
      </motion.div>
      {images.length > 1 && (
        <div className="study__thumbs" role="group" aria-label="Screenshots">
          {images.map((src, i) => (
            <button key={src} type="button" aria-pressed={i === shot} aria-label={`Screenshot ${i + 1}`} onClick={() => setShot(i)}><img src={src} alt="" width="160" height="90" /></button>
          ))}
        </div>
      )}
      {kpis && <motion.dl className="kpis" variants={rise}>{kpis.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</motion.dl>}
      <motion.div className="study__lead" variants={rise}>
        <p>{description}</p>
        <Tags items={tech} />
        <ProjectLinks project={project} />
      </motion.div>
      <div className="study__grid">
        <Block title={tool ? 'Business problem' : 'The problem'}>{project.problem}</Block>
        <Block title="The solution">{project.solution}</Block>
        <Block title="Features">{project.features}</Block>
        <Block title="Challenges and implementation">{project.challenges}</Block>
        <Block title="Dataset">{project.dataset}</Block>
        <Block title="Data preparation">{project.cleaning}</Block>
        <Block title="Analysis and visualisations">{project.analysis}</Block>
        <Block title="Key findings">{project.findings}</Block>
      </div>
      <button type="button" className="study__next" onClick={() => openProject(next)}>
        <span>Next project</span>
        <strong>{next.title}</strong>
        <ArrowRight size={22} aria-hidden="true" />
      </button>
    </motion.div>
  )
}

/* The native dialog element keeps focus inside and closes with Escape. */
export default function ProjectDialog() {
  const project = useStore((s) => s.project)
  const dialog = useRef(null)
  const close = () => dialog.current.close()

  useEffect(() => {
    if (!project) return
    const el = dialog.current
    if (!el.open) el.showModal()
    el.scrollTop = 0
    if (!el.contains(document.activeElement)) el.querySelector('button').focus({ preventScroll: true })
    document.documentElement.classList.add('has-dialog')
    return () => document.documentElement.classList.remove('has-dialog')
  }, [project])

  return (
    <dialog ref={dialog} className="dialog" aria-labelledby="study-title" onClose={() => openProject(null)} onClick={(e) => e.target === e.currentTarget && close()}>
      {project && <CaseStudy key={project.id} project={project} close={close} />}
    </dialog>
  )
}
