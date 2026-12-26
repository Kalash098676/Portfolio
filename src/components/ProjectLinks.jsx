import { ArrowUpRight, ChartColumn } from 'lucide-react'
import { GitHubIcon } from './BrandIcons.jsx'

export function Tags({ items }) {
  return <ul className="tags" aria-label="Technologies">{items.map((name) => <li key={name}>{name}</li>)}</ul>
}

export default function ProjectLinks({ project: { title, github, demo, live } }) {
  const external = { target: '_blank', rel: 'noreferrer' }
  return (
    <div className="links">
      {demo && <a className="button button--small button--primary" href={demo} {...external} aria-label={`Live demo of ${title}`}>Live demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
      {live && <a className="button button--small button--primary" href={live} {...external} aria-label={`${title} on Tableau Public`}>Tableau Public <ChartColumn size={16} aria-hidden="true" /></a>}
      {github && <a className="button button--small" href={github} {...external} aria-label={`${title} on GitHub`}><GitHubIcon width={16} height={16} /> GitHub</a>}
    </div>
  )
}
