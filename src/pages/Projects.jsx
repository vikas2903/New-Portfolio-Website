import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { apps, cmsWork, customWork } from '../data/portfolioData'

export default function Projects() {
  const pageRef = useRef(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.all-projects-page .project-entry', {
        y: 32,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      })
    }, pageRef)
    return () => context.revert()
  }, [])

  return (
    <main ref={pageRef} className="all-projects-page">
      <section className="projects-hero">
        <Link className="back-link" to="/">
          Back to portfolio
        </Link>
        <p className="eyebrow">Projects and custom work</p>
        <h1>Project list.</h1>
        <p>
          Compact view of my Shopify apps, custom work, and CMS experience.
          Website URLs are listed separately as clickable store links.
        </p>
        <div className="project-page-actions">
          <Link className="button button-dark" to="/themes">
            View theme work
          </Link>
          <a className="text-action" href="#custom-work">
            Custom work
          </a>
        </div>
      </section>

      <section className="all-projects-section">
        <p className="eyebrow">Shopify apps</p>
        <h2>Two apps with short descriptions.</h2>
        <div className="compact-list">
          {apps.map((app, index) => (
            <article className="project-entry compact-project-row" key={app.title}>
              <span className="compact-number">0{index + 1}</span>
              <div>
                <p className="card-label">{app.label}</p>
                <h3>{app.title}</h3>
                <p>{app.text}</p>
                <p className="stack">{app.stack}</p>
              </div>
              <a className="text-action" href={app.link} target="_blank" rel="noreferrer">
                View app
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="custom-work" className="all-projects-section project-demos">
        <p className="eyebrow">Custom Shopify work</p>
        <h2>Custom work I shared and built for stores.</h2>
        <div className="compact-list">
          {customWork.map((item, index) => (
            <article className="project-entry compact-project-row" key={item.title}>
              <span className="compact-number">0{index + 1}</span>
              <div>
                <p className="card-label">{item.type}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="stack">{item.stack}</p>
              </div>
              <a className="text-action" href={item.link} target="_blank" rel="noreferrer">
                Visit store
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="all-projects-section">
        <p className="eyebrow">CMS experience</p>
        <h2>Other CMS platforms.</h2>
        <div className="cms-list">
          {cmsWork.map((item) => (
            <article className="project-entry cms-card" key={item.title}>
              <p className="card-label">{item.cms}</p>
              <h3>{item.title}</h3>
              <strong>{item.count}</strong>
              <p>{item.text}</p>
              {item.links?.length > 0 && (
                <div className="cms-links">
                  {item.links.map((link) => (
                    <a href={link.url} target="_blank" rel="noreferrer" key={link.url}>
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
