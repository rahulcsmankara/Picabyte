import { useParams, Link, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useReveal } from '../components/useReveal'
import { services } from '../data/services.jsx'

export default function ServicePage() {
  const { slug } = useParams()
  const svc = services.find(s => s.slug === slug)
  useReveal()

  if (!svc) return <Navigate to="/" replace />

  const others = services.filter(s => s.slug !== slug).slice(0, 6)

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="sp-hero">
        <div className="sp-hero-orbs">
          <div className="sp-orb sp-orb1" /><div className="sp-orb sp-orb2" />
        </div>
        <div className="sp-hero-inner">
          <div style={{animation:'fadeUp .9s cubic-bezier(.22,1,.36,1) both'}}>
            <Link to="/#services" className="sp-back">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Back to all services
            </Link>
            <div className="sp-num-label">SERVICE {svc.num}</div>
            <h1>{svc.title}</h1>
            <p className="sp-tagline">{svc.tagline}</p>
            <p className="sp-hero-desc">{svc.heroDesc}</p>
            <a href="/#contact" className="btn-p">{svc.cta} →</a>
          </div>
          <div className="sp-hero-card">
            <span className="sp-icon-big">{svc.icon}</span>
            <h2>We Handle Everything</h2>
            <p>You don't need to understand the technology. Just tell us what problem you're facing and we'll take care of the rest — in plain, simple language.</p>
            <a href="/#contact" className="sp-cta-inline">Talk to Us for Free →</a>
          </div>
        </div>
      </section>

      {/* ── CONTENT SECTIONS ── */}
      <div className="sp-content">
        {svc.sections.map((sec, i) => (
          <div className={`sp-section rv d${i + 1}`} key={i}>
            <h3>{sec.heading}</h3>
            {sec.body
              ? <p>{sec.body}</p>
              : <ul className="sp-list">
                  {sec.points.map((pt, j) => <li key={j}>{pt}</li>)}
                </ul>
            }
          </div>
        ))}
      </div>

      {/* ── RELATED SERVICES ── */}
      <section className="sp-related">
        <div className="sp-related-inner">
          <h2>Other Ways We Help You</h2>
          <div className="sp-related-grid">
            {others.map(s => (
              <Link to={`/services/${s.slug}`} className="sp-rel-card rv" key={s.slug}>
                <span className="sp-rel-icon">{s.icon}</span>
                <h4>{s.title}</h4>
                <p>{s.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
