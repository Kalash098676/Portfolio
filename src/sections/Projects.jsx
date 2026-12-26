import { ArrowUpRight } from 'lucide-react'
import ProjectViewer from '../components/ProjectViewer.jsx'
import { startExplore, TOUR, useStore } from '../lib/store.js'
import { prefersReducedMotion } from '../lib/media.js'
import { contact } from '../data/portfolio.js'
import { webProjects } from '../data/projects.js'

export default function Projects() {
  const has3D = useStore((s) => s.scene !== 'failed')
  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <div className="projects__stage container" data-flat={!has3D || undefined}>
        <div className="projects__intro">
          <h2 id="projects-title" data-reveal>Project city</h2>
          <p className="lead" data-reveal>{webProjects.length} islands, one for each web project. {has3D && !prefersReducedMotion() && 'Select an island to open it, or scroll for the full list.'}</p>
        </div>
        {has3D && (
          <button type="button" className="button projects__fly" onClick={() => startExplore(TOUR.findIndex((t) => t.id === 'projects'))}>Fly between the islands</button>
        )}
      </div>
      <div id="project-list" className="container projects__list">
        <ProjectViewer id="web-projects" label="Web projects" projects={webProjects} />
        <a className="button" href={`${contact.github}?tab=repositories`} target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
    </section>
  )
}
