import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { Link } from 'react-router-dom'
import { apps, work } from './Homepage'

export default function Projects() {
  const pageRef = useRef(null)
  useLayoutEffect(() => {
    const context = gsap.context(() => gsap.from('.all-projects-page .project-entry', { y: 32, opacity: 0, duration: .65, stagger: .1, ease: 'power3.out' }), pageRef)
    return () => context.revert()
  }, [])
  return <main ref={pageRef} className="all-projects-page">
    <section className="projects-hero"><Link className="back-link" to="/">← Back to portfolio</Link><p className="eyebrow">All projects</p><h1>Shopify work<br /><em>&amp; demos.</em></h1><p>Shopify apps, discount systems, bundle pages, and storefront features.</p></section>
    <section className="all-projects-section"><p className="eyebrow">Shopify apps</p><div className="all-app-list">{apps.map((app, index) => <article className="project-entry full-project" key={app.title}><span>0{index + 1}</span><div><p className="card-label">{app.label}</p><h2>{app.title}</h2><p>{app.text}</p><ul>{app.features.map(feature => <li key={feature}>{feature}</li>)}</ul><p className="stack">{app.stack}</p><a className="text-action" href={app.link} target="_blank" rel="noreferrer">View app ↗</a></div></article>)}</div></section>
    <section className="all-projects-section project-demos"><p className="eyebrow">Shopify website demos</p><div className="all-work-grid">{work.map((item, index) => <article className="project-entry demo-project" key={item.title}>{item.image ? <img src={item.image} alt={`${item.title} Shopify demo`} /> : <div className="demo-placeholder"><span>Shopify website</span></div>}<div className="demo-project-content"><span>0{index + 1}</span><h2>{item.title}</h2><p>{item.text}</p><p className="stack">{item.stack}</p><a className="text-action" href={item.link} target="_blank" rel="noreferrer">Visit website ↗</a></div></article>)}</div></section>
  </main>
}
