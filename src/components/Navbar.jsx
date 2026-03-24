import { useEffect, useState, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { services } from '../data/services.jsx'

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [light, setLight]           = useState(false)
  const [dropOpen, setDropOpen]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClick = e => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false) }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  useEffect(() => { setMobileOpen(false); setDropOpen(false) }, [location.pathname])

  const toggleTheme = () => {
    setLight(l => { document.documentElement.classList.toggle('light', !l); return !l })
  }

  return (
    <>
      <nav className={`pb-nav${scrolled ? ' scrolled' : ''}`}>
        <Link to="/" className="n-logo">
          <span className="p">PICA</span><span className="b">BYTE</span>
        </Link>

        <ul className="n-links">
          {/* Services dropdown */}
          <li className="n-drop-parent" ref={dropRef}
            onMouseEnter={() => setDropOpen(true)}
            onMouseLeave={() => setDropOpen(false)}
          >
            <button className="n-drop-trigger" onClick={() => setDropOpen(d => !d)}>
              Services
              <svg className={`n-drop-arrow${dropOpen ? ' open' : ''}`} width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className={`n-dropdown${dropOpen ? ' open' : ''}`}>
              <div className="n-dropdown-inner">
                <div className="n-dropdown-label">Our Services</div>
                <div className="n-dropdown-grid">
                  {services.map(svc => (
                    <Link key={svc.slug} to={`/services/${svc.slug}`} className="n-dropdown-item" onClick={() => setDropOpen(false)}>
                      <span className="n-dropdown-icon">{svc.icon}</span>
                      <div>
                        <div className="n-dropdown-title">{svc.shortTitle}</div>
                        <div className="n-dropdown-desc">{svc.tagline}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </li>

          <li><Link to="/about">About</Link></li>
          <li><Link to="/process">Process</Link></li>
          <li><Link to="/careers">Careers</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          <div className="theme-toggle-knob">{light ? '☀️' : '🌙'}</div>
        </button>
        <button className="n-hamburger" onClick={() => setMobileOpen(m => !m)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      <div className={`n-mobile-menu${mobileOpen ? ' open' : ''}`}>
        <div className="n-mobile-label">Services</div>
        {services.map(svc => (
          <Link key={svc.slug} to={`/services/${svc.slug}`} className="n-mobile-item">
            {svc.icon} {svc.shortTitle}
          </Link>
        ))}
        <div className="n-mobile-divider" />
        <Link to="/about"   className="n-mobile-item">About</Link>
        <Link to="/process" className="n-mobile-item">Process</Link>
        <Link to="/careers" className="n-mobile-item">Careers</Link>
        <Link to="/contact" className="n-mobile-item">Contact</Link>
      </div>
    </>
  )
}
