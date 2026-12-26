import ProjectViewer from '../components/ProjectViewer.jsx'
import { dataProjects } from '../data/projects.js'

export default function Analytics() {
  return (
    <section id="analytics" className="section container analytics" aria-labelledby="analytics-title">
      <div className="heading">
        <h2 id="analytics-title" data-reveal>Business intelligence lab</h2>
        <p className="lead" data-reveal>Dashboards I built in Power BI and Tableau. The numbers are read from the dashboards themselves.</p>
      </div>
      <ProjectViewer id="dashboards" label="Dashboards" projects={dataProjects} />
    </section>
  )
}
