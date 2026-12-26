import { profile } from '../data/portfolio.js'
import SocialLinks from './SocialLinks.jsx'

export default function Footer() {
  return (
    <footer className="footer container">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <SocialLinks />
    </footer>
  )
}
