import { profile } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="footer container">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p>Built with React, Three.js and GSAP</p>
    </footer>
  )
}
