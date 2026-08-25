const footerFacts = [
  ['Name', 'Vikas Prasad', null, 'user'],
  ['Professional Role', 'Shopify App Developer', null, 'briefcase'],
  ['Core Expertise', 'Shopify Functions, Checkout UI Extensions, MERN Stack', null, 'code'],
  ['Email', 'prasadvvikas@gmail.com', 'mailto:prasadvvikas@gmail.com', 'mail'],
  ['Phone', '+91 99711 46242', 'tel:+919971146242', 'phone'],
  ['Location', 'West Delhi, India', null, 'pin'],
  ['Languages', 'Hindi, English', null, 'globe'],
  ['Project Availability', 'Open for Shopify and full-stack projects', null, 'spark'],
]

const quickLinks = [
  ['Summary', '#about', 'user'],
  ['Tech Stack', '#skills', 'code'],
  ['Experience', '#experience', 'briefcase'],
  ['Education', '#education', 'book'],
  ['Apps', '#apps', 'grid'],
  ['Projects', '#projects', 'folder'],
]

const connectLinks = [
  ['Email', 'mailto:prasadvvikas@gmail.com', 'mail'],
  ['Call', 'tel:+919971146242', 'phone'],
  [
    'LinkedIn',
    'https://www.linkedin.com/in/vikas-prasad-073b90183/',
    'linkedin',
    { target: '_blank', rel: 'noreferrer' },
  ],
]

const icons = {
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7 8a7 7 0 0 0-14 0" />,
  briefcase: <path d="M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1m-9 4h14M5 6h14v13H5z" />,
  code: <path d="m9 8-4 4 4 4m6-8 4 4-4 4m-2-10-2 12" />,
  mail: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  phone: <path d="M6 5c4 8 5 9 13 13l-3 3c-7-3-10-6-13-13l3-3Z" />,
  pin: <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />,
  globe: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-8-9h16M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />,
  spark: <path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Zm6 12 .8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15Z" />,
  book: <path d="M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 0-4-4V4Zm0 12a4 4 0 0 1 4-4h10" />,
  grid: <path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z" />,
  folder: <path d="M3 6h7l2 3h9v10H3z" />,
  linkedin: <path d="M6 10v9M6 6v.01M11 19v-9m0 4.3c0-2.6 6-3.2 6 1V19" />,
}

function Icon({ name }) {
  return (
    <span className="footer-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">{icons[name]}</svg>
    </span>
  )
}

export default function Footer() {
  return (
    <footer id="contact">
      <div className="footer-main footer-shell">
        <section className="footer-intro" aria-labelledby="footer-title">
          <a className="footer-name" href="#home" id="footer-title">
            Vikas Prasad<span>.</span>
          </a>
          <p>
            Shopify and full-stack JavaScript developer building production-ready
            storefronts, apps, integrations, and eCommerce workflows.
          </p>
          <div className="footer-status">
            <span aria-hidden="true" />
            Available for projects
          </div>
        </section>

        <section className="footer-values" aria-label="Profile details">
          <p className="footer-label">Profile Details</p>
          <div className="footer-fact-grid">
            {footerFacts.map(([name, value, href, icon]) => (
              <div className="footer-fact" key={name}>
                <Icon name={icon} />
                <div>
                  <span className="footer-fact-name">{name}</span>
                  {href ? (
                    <a className="footer-fact-value" href={href}>
                      {value}
                    </a>
                  ) : (
                    <span className="footer-fact-value">{value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="footer-links" aria-label="Footer links">
          <div className="footer-contact">
            <p className="footer-label">Quick Links</p>
            {quickLinks.map(([label, href, icon]) => (
              <a href={href} key={label}>
                <Icon name={icon} />
                {label}
              </a>
            ))}
          </div>
          <div className="footer-contact">
            <p className="footer-label">Contact Links</p>
            {connectLinks.map(([label, href, icon, attrs]) => (
              <a href={href} key={label} {...attrs}>
                <Icon name={icon} />
                {label}
              </a>
            ))}
          </div>
        </section>
      </div>

      <div className="footer-bottom">
        <span>Copyright 2026 Vikas Prasad</span>
        <span>Shopify Developer | Full-Stack JavaScript</span>
      </div>
    </footer>
  )
}
