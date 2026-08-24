import { useEffect } from 'react'

const skills = [
  'Shopify App Development',
  'Shopify Functions',
  'Theme App Extensions',
  'Liquid',
  'Admin GraphQL API',
  'Storefront API',
  'Remix',
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'REST APIs',
  'Third-party Integrations',
]

const apps = [
  {
    status: 'Published app',
    title: 'UpCart - Smart Cart Drawer App',
    link: 'https://apps.shopify.com/quickcart-1',
    summary:
      'A Shopify cart drawer solution built for upsells, cross-sells, announcement bars, progress bars, countdown timers, gifts, cart notes, and third-party checkout integrations.',
    stack: ['Remix', 'React', 'Polaris', 'Shopify App Bridge', 'GraphQL', 'Theme App Extension', 'Node.js', 'MongoDB'],
  },
  {
    status: 'Under review',
    title: 'Discount Bundle - Shopify App',
    link: 'https://discount-bunde-app-production.up.railway.app',
    summary:
      'A bundle and quantity discount app using Shopify Functions, collection rules, fixed-price discounts, percentage discounts, scheduling, analytics, billing, and storefront blocks.',
    stack: ['React', 'Node.js', 'Shopify Functions', 'GraphQL', 'Liquid', 'Prisma', 'SQLite', 'Vite'],
  },
]

const projects = [
  {
    number: '01',
    title: 'Rs. 399 Fixed-Price Discount',
    site: 'https://ambitionkids.com/',
    summary:
      'Built a Shopify Discount Function that identifies a qualifying second product and dynamically reduces it to a fixed Rs. 399 price.',
    stack: ['Shopify Discount Function', 'JavaScript', 'Conditional Discount Logic'],
  },
  {
    number: '02',
    title: 'Attribute-Based Add-On Discount',
    site: 'https://charmacyworld.com/',
    summary:
      'Created a product-page add-on flow where paired products receive 5% off and trio selections receive 10% off using cart attributes and custom Shopify logic.',
    stack: ['Shopify', 'Shiprocket', 'JavaScript', 'Cart Attributes'],
  },
  {
    number: '03',
    title: 'Lili Origin Bundle Page',
    site: 'https://www.liliorigin.com/collections/buy-5-599',
    summary:
      'Built a custom collection bundle page where customers select five products and add the complete bundle to cart in one action.',
    stack: ['Shopify', 'Liquid', 'JavaScript', 'Custom Collection UI', 'GoKwik'],
  },
  {
    number: '04',
    title: 'Celestial Perfume Gift Bundle',
    site: 'https://celestialperfume.in/collections/rakhi-collection',
    summary:
      'Developed a bundle page with one mandatory gift product and four customer-selected products, including controlled product selection and multi-product cart add.',
    stack: ['Shopify', 'JavaScript', 'Custom Theme Development', 'Shiprocket'],
  },
]

const experience = [
  {
    role: 'Senior Web Developer',
    company: 'Digi Sidekick',
    date: 'Mar 2025 - Present',
    place: 'Noida, Uttar Pradesh, India',
    detail:
      'Working on advanced Shopify app development, Shopify Functions, custom themes, storefront features, and full-stack JavaScript projects.',
  },
  {
    role: 'Web Developer',
    company: 'EastEssence',
    date: 'Jul 2024 - Feb 2025',
    place: 'New Delhi, India',
    detail:
      'Worked on ecommerce storefront improvements, conversion-focused features, customer handling workflows, CRM-related tasks, and frontend optimization.',
  },
  {
    role: 'Frontend Web Developer',
    company: 'MakkPress Technologies',
    date: 'Mar 2022 - Jun 2024',
    place: 'New Delhi, India',
    detail:
      'Delivered Shopify, WooCommerce, WordPress, and BigCommerce projects, including custom themes, Liquid development, storefront UI, and client-specific ecommerce features.',
  },
  {
    role: 'Internship Trainee',
    company: 'MakkPress Technologies',
    date: 'Oct 2021 - Mar 2022',
    place: 'On-site',
    detail:
      'Started with Shopify theme customization, WordPress CMS, BigCommerce development, HTML, CSS, and JavaScript implementation.',
  },
]

const education = [
  {
    degree: 'Master of Computer Applications - MCA',
    school: 'Indira Gandhi National Open University',
    date: 'Jan 2025 - Dec 2026',
    note: 'Pursuing',
  },
  {
    degree: 'Bachelor of Computer Applications - BCA',
    school: 'Indira Gandhi National Open University',
    date: 'Jan 2021 - Dec 2023',
    note: 'Computer Science',
  },
  {
    degree: 'Computer Science Engineering',
    school: 'Delhi Skill and Entrepreneurship University',
    date: 'Jul 2017 - Nov 2020',
    note: 'Diploma',
  },
]

export default function Home() {
  useEffect(() => {
    let attempts = 0
    const runGsap = () => {
      const gsap = window.gsap
      if (!gsap && attempts < 20) {
        attempts += 1
        window.setTimeout(runGsap, 100)
        return
      }

      if (!gsap) return

      gsap.from('.hero-kicker, .hero-name, .hero-copy, .hero-actions, .metric-card', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
      })
    }

    runGsap()
  }, [])

  return (
    <>
      <section id="home" className="hero-section">
        <div className="hero-content">
          <p className="hero-kicker">Shopify App Developer | Shopify Functions | Full-Stack JavaScript Developer</p>
          <h1 className="hero-name">
            Vikas Prasad builds Shopify apps, storefronts, and discount systems that move revenue.
          </h1>
          <p className="hero-copy">
            Web Developer with experience across 100+ Shopify stores, 20+ stores built from scratch,
            Shopify app development, custom theme work, and full-stack JavaScript solutions.
          </p>
          <div className="hero-actions">
            <a href="#apps" className="btn btn-primary">View Shopify Apps</a>
            <a href="#projects" className="btn btn-outline">See Custom Work</a>
            <a href="https://www.linkedin.com/in/vikas-prasad-073b90183/" target="_blank" rel="noreferrer" className="btn btn-outline">LinkedIn</a>
          </div>
        </div>

        <div className="hero-panel" aria-label="Profile snapshot">
          <div className="panel-topline">Profile Snapshot</div>
          <div className="metric-card">
            <strong>100+</strong>
            <span>Shopify stores worked on</span>
          </div>
          <div className="metric-card">
            <strong>20+</strong>
            <span>Stores built from scratch</span>
          </div>
          <div className="metric-card">
            <strong>2</strong>
            <span>Shopify apps built</span>
          </div>
          <div className="metric-card">
            <strong>5+</strong>
            <span>Years practical experience</span>
          </div>
        </div>
      </section>

      <section id="summary" className="split-section">
        <div>
          <p className="section-label">Summary</p>
          <h2 className="section-title">I turn ecommerce requirements into working Shopify systems.</h2>
        </div>
        <div className="summary-copy">
          <p>
            I am a Shopify Developer and Full-Stack JavaScript Developer with hands-on experience
            building ecommerce stores, Shopify apps, discount logic, storefront features, dashboards,
            and custom integrations.
          </p>
          <p>
            My strongest area is Shopify app development using Remix, React, Node.js, Shopify APIs,
            Shopify Functions, GraphQL, Theme App Extensions, Liquid, and JavaScript.
          </p>
          <div className="skill-cloud">
            {skills.map((skill) => <span className="badge" key={skill}>{skill}</span>)}
          </div>
        </div>
      </section>

      <section id="apps" className="apps-section">
        <p className="section-label">Shopify Apps</p>
        <h2 className="section-title">
          <strong>I have two Shopify apps: one published and one under review.</strong>
        </h2>
        <div className="app-grid">
          {apps.map((app, index) => (
            <article className="app-card" key={app.title}>
              <div className="demo-image">
                <span>App {index + 1}</span>
              </div>
              <div className="app-status">{app.status}</div>
              <h3>{app.title}</h3>
              <p>{app.summary}</p>
              <div className="project-stack">
                {app.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
              </div>
              <a href={app.link} target="_blank" rel="noreferrer" className="text-link">Open app link</a>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="showcase-section">
        <p className="section-label">Project Showcase</p>
        <h2 className="section-title">Selected custom work, shown one by one.</h2>
        <div className="project-showcase">
          {projects.map((project) => (
            <article className="showcase-item" key={project.title}>
              <div className="showcase-visual">
                <span>{project.number}</span>
              </div>
              <div className="showcase-content">
                <div className="project-type">Custom Shopify Work</div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="project-stack">
                  {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
                </div>
                <a href={project.site} target="_blank" rel="noreferrer" className="text-link">Visit website</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience">
        <p className="section-label">Experience</p>
        <h2 className="section-title">Work history</h2>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={`${item.company}-${item.role}`}>
              <div className="timeline-dot"></div>
              <div className="tl-header">
                <div>
                  <div className="tl-company">{item.company}</div>
                  <div className="tl-role">{item.role}</div>
                </div>
                <span className="tl-date">{item.date}</span>
              </div>
              <p className="tl-place">{item.place}</p>
              <p className="tl-desc">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="band-section">
        <div className="section-inner">
          <p className="section-label">Education</p>
          <h2 className="section-title">Academic background</h2>
          <div className="edu-grid">
            {education.map((item) => (
              <article className="edu-card" key={item.degree}>
                <div className="edu-year">{item.date}</div>
                <div className="edu-degree">{item.degree}</div>
                <div className="edu-school">{item.school}</div>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="systems" className="systems-section">
        <p className="section-label">What I Build</p>
        <h2 className="section-title">Commerce engines, not only pages.</h2>
        <div className="systems-grid">
          <div>
            <span>01</span>
            <h3>Revenue features</h3>
            <p>Upsells, cross-sells, progress bars, bundles, gift logic, cart drawers, and product-page add-ons.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Merchant controls</h3>
            <p>Admin dashboards, settings screens, rule builders, scheduling, analytics, and offer management.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Checkout logic</h3>
            <p>Shopify Functions, GraphQL, discount conditions, metafield configuration, and app compliance webhooks.</p>
          </div>
        </div>
      </section>

      <section id="contact">
        <p className="section-label">Contact</p>
        <h2 className="section-title">Need a Shopify app, discount system, or custom storefront?</h2>
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Available for</h3>
            <p>Shopify apps, Shopify Functions, custom themes, ecommerce features, and full-stack JavaScript work.</p>
            <div className="contact-links">
              <a href="tel:+919971146242" className="contact-link">Mobile: +91 99711 46242</a>
              <a href="https://www.linkedin.com/in/vikas-prasad-073b90183/" target="_blank" rel="noreferrer" className="contact-link">LinkedIn: vikas-prasad-073b90183</a>
              <span className="contact-link">Location: West Delhi, India</span>
              <span className="contact-link">Languages: Hindi, English</span>
            </div>
          </div>
          <div className="contact-form">
            <div className="form-group">
              <label>NAME</label>
              <input type="text" placeholder="Your name" />
            </div>
            <div className="form-group">
              <label>EMAIL</label>
              <input type="email" placeholder="your@email.com" />
            </div>
            <div className="form-group">
              <label>MESSAGE</label>
              <textarea rows="5" placeholder="Tell me about your Shopify requirement..." />
            </div>
            <a href="https://www.linkedin.com/in/vikas-prasad-073b90183/" target="_blank" rel="noreferrer" className="btn btn-primary">Start Conversation</a>
          </div>
        </div>
      </section>
    </>
  )
}
