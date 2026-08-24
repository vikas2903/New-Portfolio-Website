export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo">VP_</div>
            <p>Shopify App Developer, Shopify Functions developer, and full-stack JavaScript developer based in West Delhi, India.</p>
            <br />
            <div className="footer-social">
              <a href="https://www.linkedin.com/in/vikas-prasad-073b90183/" target="_blank" rel="noreferrer" className="social-btn" title="LinkedIn">in</a>
              <a href="tel:+919971146242" className="social-btn" title="Phone">ph</a>
            </div>
          </div>

          <div className="footer-nav">
            <h4>Navigate</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#summary">Summary</a></li>
              <li><a href="#apps">Apps</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-nav">
            <h4>Expertise</h4>
            <ul>
              <li><a href="#skills">Shopify Apps</a></li>
              <li><a href="#skills">Shopify Functions</a></li>
              <li><a href="#skills">Theme App Extensions</a></li>
              <li><a href="#skills">GraphQL APIs</a></li>
              <li><a href="#skills">Full-Stack JavaScript</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-status">
              <div className="status-dot"></div>
              Available for projects
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright 2026 Vikas Prasad. All rights reserved.</p>
          <p>Built with <span style={{ color: 'var(--accent)' }}>Shopify focus</span></p>
        </div>
      </div>
      <div className="footer-bg-text">VIKAS PRASAD</div>
    </footer>
  )
}
