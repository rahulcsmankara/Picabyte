import { Link } from 'react-router-dom'
import { services } from '../data/services.jsx'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <div className="ft-wrap">
      <footer>

        {/* ── Brand column ── */}
        <div className="f-brand">
          <Link to="/" className="n-logo">
            <span className="p">PICA</span><span className="b">BYTE</span>
          </Link>

          <p className="f-tagline">
            Precision IT solutions for businesses that demand reliability — serving India, UAE &amp; UK.
          </p>

          <div className="f-contact-block">
            <a href="mailto:info@picabyte.in" className="f-contact-row">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="4" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="1.6"/>
                <path d="M2 7l10 7 10-7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
              </svg>
              info@picabyte.in
            </a>
            <span className="f-contact-row f-contact-addr">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.6"/>
                <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              India · UAE · UK
            </span>
          </div>

          <SocialLinks size="sm" variant="icon-only" />
        </div>

        {/* ── Services column ── */}
        <div>
          <h4>Services</h4>
          <ul>
            {services.map(s => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`}>{s.shortTitle}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Company column ── */}
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/process">How We Work</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* ── Legal column ── */}
        <div>
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">SLA</a></li>
            <li><a href="mailto:info@picabyte.in">info@picabyte.in</a></li>
          </ul>
        </div>

      </footer>

      {/* ── Bottom bar ── */}
      <div className="ft-bottom">
        <span>© 2025 PICABYTE. India · UAE · UK.</span>
        <span className="ft-tag">PRECISION IN EVERY BYTE</span>
      </div>
    </div>
  )
}
