import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { apps } from '../data/portfolioData'

export default function ShopifyApps() {
  const pageRef = useRef(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.shopify-apps-page .app-detail-card', {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
      })
    }, pageRef)
    return () => context.revert()
  }, [])

  return (
    <main ref={pageRef} className="shopify-apps-page">
      <section className="projects-hero apps-hero">
        <Link className="back-link" to="/">
          Back to portfolio
        </Link>
        <p className="eyebrow">Shopify products</p>
        <h1>Shopify apps I built for carts, bundles, and discounts.</h1>
        <p>
          Product work spanning cart upsells, progress bars, bundles, discounts,
          and Shopify Functions. Each project shows the features I delivered,
          my contribution, technology stack, and current release status.
        </p>
      </section>

      <section className="all-projects-section app-detail-section">
        <div className="app-detail-list">
          {apps.map((app, index) => (
            <article className="app-detail-card" key={app.title}>
              <div className="app-detail-head">
                <span className="compact-number">0{index + 1}</span>
                <div>
                  <p className="card-label">{app.label}</p>
                  <h2>{app.title}</h2>
                  <p>{app.text}</p>
                </div>
                <a className="button button-dark" href={app.link} target="_blank" rel="noreferrer">
                  {app.linkLabel || 'View app'}
                </a>
              </div>

              <div className="app-detail-grid">
                <div>
                  <h3>Key Features</h3>
                  <ul className="check-list">
                    {app.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Key Contributions</h3>
                  <ul className="check-list">
                    {app.contributions.map((contribution) => (
                      <li key={contribution}>{contribution}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="app-detail-foot">
                <p>
                  <span>Tech Stack</span>
                  {app.stack}
                </p>
                <p>
                  <span>Status</span>
                  {app.status}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
