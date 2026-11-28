import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'

const links = [
  ['Summary', '#about'],
  ['Tech Stack', '#skills'],
  ['Experience', '#experience'],
  ['Education', '#education'],
  ['Apps', '/shopify-apps'],
  ['Discount Bundle App', '/discount-bundle-app.html', 'Apps'],
  ['Projects', '/projects'],
]
const allLinks = [...links, ['Contact', '#contact']]

const icons = {
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  arrow: <path d="M7 17 17 7M9 7h8v8" />,
}

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [activeHash, setActiveHash] = useState('#home')
  const mobileRef = useRef(null)
  const location = useLocation()

  const routeLink = (link) => {
    if (link.startsWith('/')) return link
    return location.pathname === '/' ? link : `/${link}`
  }

  const scrollToSection = (link) => {
    if (!link.startsWith('#')) return
    window.requestAnimationFrame(() => {
      document.getElementById(link.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  useEffect(() => {
    if (!location.hash) return undefined
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.hash, location.pathname])

  useEffect(() => {
    const updateActiveHash = () => {
      const current = allLinks.reduce((latest, [, hash]) => {
        if (!hash.startsWith('#')) return latest
        const section = document.querySelector(hash)
        if (!section) return latest
        return window.scrollY >= section.offsetTop - 140 ? hash : latest
      }, '#home')
      setActiveHash(current)
    }

    updateActiveHash()
    window.addEventListener('scroll', updateActiveHash, { passive: true })
    return () => window.removeEventListener('scroll', updateActiveHash)
  }, [location.hash, location.pathname])

  useEffect(() => {
    if (!open || !mobileRef.current) return undefined
    const context = gsap.context(() => {
      gsap.fromTo(
        mobileRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.22, ease: 'power2.out' },
      )
      gsap.fromTo(
        mobileRef.current.querySelectorAll('a'),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, delay: 0.07, ease: 'power2.out' },
      )
    }, mobileRef)
    return () => context.revert()
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className="site-header">
      <Link className="brand" to={routeLink('#home')} onClick={() => { setOpen(false); scrollToSection('#home') }}>
        <span className="brand-mark">VP</span>
        <span className="brand-copy">
          <strong>Vikas Prasad</strong>
          <small>Shopify Developer</small>
        </span>
      </Link>

      <div className="desktop-nav" aria-label="Primary navigation">
        {links.map(([name, link, badge]) => (
          link.endsWith('.html') ? (
            <a className={location.pathname === link ? 'active nav-app-link' : 'nav-app-link'} href={link} key={name}>
              {badge && <small>{badge}</small>}
              {name}
            </a>
          ) : (
            <Link
              className={activeHash === link || location.pathname === link ? 'active' : ''}
              to={routeLink(link)}
              onClick={() => scrollToSection(link)}
              key={name}
            >
              {name}
            </Link>
          )
        ))}
      </div>

      <Link className="header-cta" to={routeLink('#contact')} onClick={() => scrollToSection('#contact')}>
        Contact
        <Icon name="arrow" />
      </Link>

      <button
        className={`menu-button ${open ? 'open' : ''}`}
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        <Icon name={open ? 'close' : 'menu'} />
      </button>

      <div
        id="mobile-navigation"
        className={`mobile-panel ${open ? 'open' : ''}`}
        ref={mobileRef}
        aria-hidden={!open}
      >
        <div className="mobile-panel-inner">
          <p className="mobile-panel-label">Navigation</p>
          {allLinks.map(([name, link, badge]) => (
            link.endsWith('.html') ? (
              <a className={location.pathname === link ? 'active nav-app-link' : 'nav-app-link'} href={link} onClick={() => setOpen(false)} key={name}>
                <span>{name}{badge && <small>{badge}</small>}</span>
                <Icon name="arrow" />
              </a>
            ) : (
              <Link
                className={activeHash === link || location.pathname === link ? 'active' : ''}
                to={routeLink(link)}
                onClick={() => { setOpen(false); scrollToSection(link) }}
                key={name}
              >
                <span>{name}</span>
                <Icon name="arrow" />
              </Link>
            )
          ))}
        </div>
      </div>
    </header>
  )
}
