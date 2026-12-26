import { Mail } from 'lucide-react'
import { contact } from '../data/portfolio.js'
import { GitHubIcon, LinkedInIcon } from './BrandIcons.jsx'

export default function SocialLinks() {
  const links = [
    { label: 'GitHub', href: contact.github, Icon: GitHubIcon },
    { label: 'LinkedIn', href: contact.linkedin, Icon: LinkedInIcon },
    { label: 'Email', href: contact.email && `mailto:${contact.email}`, Icon: Mail },
  ].filter((link) => link.href)

  return (
    <ul className="social" aria-label="Social links">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
          >
            <Icon width={20} height={20} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
