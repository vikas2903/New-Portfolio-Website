import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
const links = [['Summary', '#about'], ['Tech Stack', '#skills'], ['Experience', '#experience'], ['Education', '#education'], ['Apps', '#apps'], ['Projects', '#projects'], ['Contact', '#contact']]
export default function Header() {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    if (!open) return undefined
    const context = gsap.context(() => {
      gsap.fromTo(navRef.current, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' })
      gsap.fromTo(navRef.current.querySelectorAll('a'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.24, stagger: 0.05, delay: 0.08, ease: 'power2.out' })
    }, navRef)
    return () => context.revert()
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const routeLink = (link) => location.pathname === '/' ? link : `/${link}`
  return <header className="site-header"><a className="brand" href={routeLink('#home')}>VP<span>.</span></a><button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation">{open ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>}</button><nav id="mobile-navigation" ref={navRef} className={open ? 'open' : ''}>{links.map(([name, link]) => <a href={routeLink(link)} onClick={() => setOpen(false)} key={name}>{name}</a>)}</nav></header>
}
