import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { apps, cmsWork, customWork, themeWebsites } from '../data/portfolioData'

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
        <p className="eyebrow">Shopify portfolio</p>
        <h1>Apps, storefronts, and growth features I built.</h1>
        <p>
          A selection of the eCommerce work I build and improve: Shopify apps,
          Shopify Functions, custom cart and bundle experiences, and ongoing
          storefront updates for live stores.
        </p>
        <div className="project-page-actions">
          <a className="button button-dark" href="#shopify-products">
            Shopify products
          </a>
          <a className="text-action" href="#custom-work">
            Custom work
          </a>
        </div>
      </section>

      <section id="shopify-products" className="all-projects-section">
        <p className="eyebrow">Shopify products</p>
        <h2>Apps I built to improve carts, bundles, and discounts.</h2>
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
        <h2>Storefront features and offer flows built for live stores.</h2>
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

      <section id="website-work" className="all-projects-section theme-list-section">
        <p className="eyebrow">Storefront improvements</p>
        <h2>Ongoing Shopify and eCommerce work, grouped by company.</h2>
        <div className="compact-list website-url-list">
          {themeWebsites.map((item, index) => (
            <article className="project-entry website-group" key={item.title}>
              <div className="company-work-head">
                <span className="compact-number">0{index + 1}</span>
                <div>
                  <p className="card-label">{item.category}</p>
                  <h3>{item.title}</h3>
                  <strong className="company-role">{item.role}</strong>
                  <p>{item.text}</p>
                </div>
                <div className="company-work-meta">
                  <span>{item.cms}</span>
                  <strong>{item.links.length} sites</strong>
                </div>
              </div>
              {item.workDone?.length > 0 && (
                <ul className="company-work-list">
                  {item.workDone.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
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

      <section className="all-projects-section">
        <p className="eyebrow">Additional platform experience</p>
        <h2>Storefront work beyond Shopify.</h2>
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
