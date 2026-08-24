import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      <nav>
        <Link to="/" className="nav-logo" onClick={closeMenu}>VP_</Link>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#summary">Summary</a></li>
          <li><a href="#apps">Apps</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button
          className={`hamburger ${isMenuOpen ? 'open' : ''}`}
          type="button"
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span><span></span><span></span>
        </button>
      </nav>

      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#summary" onClick={closeMenu}>Summary</a>
        <a href="#apps" onClick={closeMenu}>Apps</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#experience" onClick={closeMenu}>Experience</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>
    </>
  )
}
