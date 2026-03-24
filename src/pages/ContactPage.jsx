import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useReveal } from '../components/useReveal'

const fields = [
  { name:'name',     label:'Your Name',     type:'text',  placeholder:'Jane Smith',             required:true  },
  { name:'email',    label:'Email Address', type:'email', placeholder:'jane@yourbusiness.com',  required:true  },
  { name:'phone',    label:'Phone Number',  type:'tel',   placeholder:'+91 98765 43210',        required:false },
  { name:'business', label:'Business Name', type:'text',  placeholder:'Your Business Ltd',      required:false },
]

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 7l10 7 10-7"/>
  </svg>
)
const ClockInfoIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
)
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.92a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
  </svg>
)
const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
  </svg>
)

const infos = [
  { icon: <EmailIcon />,    title:'Email Us',    desc:"Send us your enquiry at any time. Our team reviews all messages promptly and responds with a thorough assessment.", detail:'info@picabyte.in',                         href:'mailto:info@picabyte.in' },
  { icon: <ClockInfoIcon />,title:'Availability', desc:"Our support function operates around the clock for critical issues. Standard consultations are handled during business hours.", detail:'Mon–Fri 9am–6pm · 24/7 for critical support', href: null },
  { icon: <PhoneIcon />,    title:'India',       desc:'Our headquarters — serving clients across India from Kerala.',                      detail:'+91 95448 55503',                            href:'tel:+919544855503' },
  { icon: <MapPinIcon />,   title:'UAE',         desc:'Serving businesses across Dubai, Abu Dhabi, and the wider UAE.',                    detail:'+971 56 471 7738',                           href:'tel:+971564717738' },
  { icon: <MapPinIcon />,   title:'UK',          desc:'Supporting clients across the United Kingdom.',                                     detail:'+44 7475 591847',                            href:'tel:+447475591847' },
]

export default function ContactPage() {
  useReveal()
  const [form, setForm] = useState({ name:'', email:'', phone:'', business:'', message:'' })
  const [sent, setSent] = useState(false)

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const submit = e => { e.preventDefault(); setSent(true) }

  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'var(--nav-h)' }}>

        {/* Hero */}
        <section className="page-hero sec-alt" style={{ minHeight:'38vh' }}>
          <div className="sp-hero-orbs"><div className="sp-orb sp-orb1"/><div className="sp-orb sp-orb2"/></div>
          <div className="page-hero-inner">
            <div className="sp-num-label">CONTACT US</div>
            <h1>
              Get in{' '}
              <span style={{ background:'var(--grad2)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                touch
              </span>
            </h1>
            <p>
              We serve businesses across India, UAE &amp; UK. Share your requirements and our team will respond with a technical assessment and a clear proposal. Reach us directly at{' '}
              <a href="mailto:info@picabyte.in" style={{ color:'var(--cyan)', textDecoration:'none' }}>info@picabyte.in</a>
            </p>
          </div>
        </section>

        {/* Main section */}
        <section className="sec">
          <div className="sec-inner">
            <div className="contact-grid">

              {/* Form */}
              <div className="rv">
                {sent ? (
                  <div className="form-success">
                    <div className="form-success-icon">✅</div>
                    <h3 className="form-success h3">Message Received!</h3>
                    <p className="form-success p">
                      Thank you for your enquiry. A member of our team will review your requirements and respond within a few hours with a technical assessment and next steps.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={submit} className="form-wrap">
                    <h2 className="form-title">Send us a message</h2>
                    {fields.map(f => (
                      <div key={f.name} className="form-field">
                        <label className="form-label">
                          {f.label}{f.required && <span className="form-req"> *</span>}
                        </label>
                        <input
                          type={f.type} name={f.name} placeholder={f.placeholder}
                          value={form[f.name]} onChange={handle} required={f.required}
                          className="form-input"
                        />
                      </div>
                    ))}
                    <div className="form-field">
                      <label className="form-label">How can we help? <span className="form-req">*</span></label>
                      <textarea
                        name="message"
                        placeholder="Just describe what's going on in your own words — no need for technical details..."
                        value={form.message} onChange={handle} required rows={5}
                        className="form-input form-textarea"
                      />
                    </div>
                    <div>
                      <button type="submit" className="btn-p" style={{ border:'none', cursor:'pointer' }}>
                        Send Message →
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Info cards */}
              <div className="info-cards">
                {infos.map(c => (
                  <div key={c.title} className="info-card rv">
                    <div className="info-card-icon">{c.icon}</div>
                    <div>
                      <h4 className="info-card h4">{c.title}</h4>
                      <p className="info-card p">{c.desc}</p>
                      {c.href
                        ? <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="info-card-detail" style={{ textDecoration:'none' }}>{c.detail}</a>
                        : <p className="info-card-detail">{c.detail}</p>
                      }
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

      </div>
      <Footer />
    </>
  )
}
