import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { themeWebsites } from '../data/portfolioData'

export default function Themes() {
  const pageRef = useRef(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.themes-page .theme-entry', {
        y: 30,
        opacity: 0,
        duration: 0.62,
        stagger: 0.1,
        ease: 'power3.out',
      })
    }, pageRef)
    return () => context.revert()
  }, [])

  return (
    <main ref={pageRef} className="themes-page">
      <section className="projects-hero themes-hero">
        <Link className="back-link" to="/">
          Back to portfolio
        </Link>
        <p className="eyebrow">Website work</p>
        <h1>Websites I worked on.</h1>
        <p>
          A company-wise list of Shopify websites I worked on. Each link opens
          the live store.
        </p>
      </section>

      <section className="all-projects-section theme-list-section">
        <p className="eyebrow">Company website list</p>
        <h2>Stores grouped by where I worked.</h2>
        <div className="compact-list website-url-list">
          {themeWebsites.map((item, index) => (
            <article className="theme-entry website-group" key={item.title}>
              <div className="company-work-head">
                <span className="compact-number">0{index + 1}</span>
                <div>
                  <p className="card-label">{item.category}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <div className="company-work-meta">
                  <span>{item.cms}</span>
                  <strong>{item.links.length} sites</strong>
                </div>
              </div>
              <div className="website-links">
                {item.links.map((link) => (
                  <a href={link.url} target="_blank" rel="noreferrer" key={link.url}>
                    <span>
                      {link.label}
                      {link.cms && <b>{link.cms}</b>}
                    </span>
                    <small>{link.url.replace(/^https?:\/\//, '')}</small>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
