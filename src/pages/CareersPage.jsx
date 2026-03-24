import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useReveal } from '../components/useReveal'

const SupportIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"/>
  </svg>
)

const DevJobIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2"/>
    <path d="M12 18h.01M9 6h6M9 10h6M9 14h4"/>
  </svg>
)

const SecurityJobIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
)

const ClientJobIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
)

const NetworkJobIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="3"/>
    <circle cx="3" cy="19" r="3"/>
    <circle cx="21" cy="19" r="3"/>
    <path d="M12 8v3M12 11 3 16M12 11l9 5"/>
  </svg>
)

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
)

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
)

const GrowthIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
)

const BrainIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
  </svg>
)

const HealthIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
)

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
)

const openings = [
  {
    id: 1,
    title: 'IT Support Engineer',
    type: 'Full-time',
    location: 'India · UAE · UK · Remote',
    dept: 'Support',
    icon: <SupportIcon />,
    desc: "You will serve as the primary technical contact for clients experiencing issues across their IT environment. The role demands strong diagnostic capability, clear written and verbal communication, and the ability to manage multiple concurrent cases efficiently. You will work remotely with clients in India, UAE, and the UK.",
    requirements: [
      'Demonstrable experience troubleshooting Windows, macOS, or Linux environments',
      'Strong written and verbal communication skills — able to articulate technical issues clearly',
      'Methodical approach to diagnosis and resolution under pressure',
      'Comfortable working independently and within a distributed team',
    ],
    nice: [
      'Certifications like CompTIA A+, Network+, or Microsoft',
      'Experience with remote desktop tools',
    ],
  },
  {
    id: 2,
    title: 'Web & App Developer',
    type: 'Full-time',
    location: 'India · UAE · UK · Remote',
    dept: 'Development',
    icon: <DevJobIcon />,
    desc: "Build websites and apps that are genuinely easy for everyday people to use. You'll work directly with clients to understand what they need and turn it into something simple, fast, and reliable.",
    requirements: [
      'Proficiency in HTML, CSS, JavaScript or a modern framework (React, Vue)',
      'Experience building responsive websites or web apps',
      'Attention to detail — you care about how things look and feel',
      'Ability to translate non-technical requirements into working software',
    ],
    nice: [
      'Experience with React Native or Flutter for mobile',
      'Familiarity with Node.js or Python backends',
      'Portfolio of past projects',
    ],
  },
  {
    id: 3,
    title: 'Cybersecurity Analyst',
    type: 'Full-time',
    location: 'India · UAE · UK · Remote',
    dept: 'Security',
    icon: <SecurityJobIcon />,
    desc: "Help protect small and medium businesses from online threats — hackers, scams, viruses, and data breaches. You'll monitor systems, respond to incidents, and make sure our clients sleep soundly at night.",
    requirements: [
      'Understanding of network security principles and common threats',
      'Experience with firewalls, VPNs, and endpoint protection tools',
      'Ability to write clear incident reports for non-technical clients',
      'Methodical, detail-oriented approach to security',
    ],
    nice: [
      'Certifications like CEH, CompTIA Security+, or CISSP',
      'Experience with SIEM tools or threat detection platforms',
    ],
  },
  {
    id: 4,
    title: 'Client Success Manager',
    type: 'Full-time',
    location: 'India · UAE · UK',
    icon: <ClientJobIcon />,
    desc: "Be the bridge between our technical team and our clients. You'll make sure every business we work with feels heard, supported, and confident — not confused. No technical background required.",
    requirements: [
      'Excellent communication and interpersonal skills',
      'Experience in customer service, account management, or client-facing roles',
      'Organised, proactive, and great at following up',
      'Empathy — you genuinely care about making people feel supported',
    ],
    nice: [
      'Experience in a tech or IT-adjacent company',
      'Familiarity with CRM tools',
    ],
  },
  {
    id: 5,
    title: 'Network Engineer',
    type: 'Full-time',
    location: 'India · UAE · UK',
    dept: 'Infrastructure',
    icon: <NetworkJobIcon />,
    desc: "Design, install, and maintain the internet and network infrastructure that keeps our clients connected. You'll work on-site and remotely to ensure fast, stable connections for businesses across India, UAE and the UK.",
    requirements: [
      'Experience with routing, switching, and network design',
      'Hands-on with Wi-Fi access points, VPNs, and network cabling',
      'Strong troubleshooting skills for connectivity issues',
      'Ability to work both independently and on-site with clients',
    ],
    nice: [
      'Cisco CCNA or equivalent certification',
      'Experience with SD-WAN solutions',
    ],
  },
]

const perks = [
  { icon: <GlobeIcon />,  title:'Global, Kerala-Rooted', desc:'Headquartered in Kerala, India — with a presence across UAE and the UK. Work locally or contribute globally.' },
  { icon: <ClockIcon />,  title:'Flexible Hours',        desc:"We care about results, not clocking in. Work the hours that make you most productive." },
  { icon: <GrowthIcon />, title:'Grow With Us',          desc:"We're a growing company. Early team members grow fast — both in skills and responsibility." },
  { icon: <BrainIcon />,  title:'Learning Budget',       desc:'We pay for certifications, courses, and conferences. Your growth is our investment.' },
  { icon: <HealthIcon />, title:'Health Coverage',       desc:'Comprehensive health insurance for you and your immediate family.' },
  { icon: <ChatIcon />,   title:'No Corporate Nonsense', desc:'Flat hierarchy, direct communication, and zero unnecessary meetings.' },
]

export default function CareersPage() {
  useReveal()
  const [open, setOpen] = useState(null)
  const [applied, setApplied] = useState(null)
  const [form, setForm] = useState({ name:'', email:'', role:'', message:'' })

  const toggle = id => setOpen(o => o === id ? null : id)

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const submit = (e, role) => {
    e.preventDefault()
    setApplied(role)
    setForm({ name:'', email:'', role:'', message:'' })
  }

  return (
    <>
      <Navbar />
      <div style={{ paddingTop:'var(--nav-h)' }}>

        {/* ── HERO ── */}
        <section className="page-hero sec-alt">
          <div className="sp-hero-orbs">
            <div className="sp-orb sp-orb1"/><div className="sp-orb sp-orb2"/>
          </div>
          <div className="page-hero-inner">
            <div className="sp-num-label">JOIN THE TEAM</div>
            <h1>
              Build your career in <span style={{ background:'var(--grad2)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>technology</span>
            </h1>
            <p>
              We are building a high-calibre team of engineers, strategists, and specialists committed to delivering exceptional technology outcomes.
              Headquartered in Kerala, India — with operations across the UAE and the United Kingdom.
            </p>
            <div style={{ display:'flex', gap:'12px', marginTop:'28px', flexWrap:'wrap' }}>
              <a href="#openings" className="btn-p">See Open Roles →</a>
              <a href="#culture"  className="btn-g">Our Culture</a>
            </div>
          </div>
        </section>

        {/* ── STATS ── */}
        <div className="stats-bar">
          <div className="stats-bar-inner">
            {[
              { num:'3',  label:'Countries' },
              { num:'5',  label:'Open Positions' },
              { num:'6',  label:'Service Disciplines' },
              { num:'24/7', label:'Support Operations' },
            ].map(s => (
              <div key={s.label} className="stat-item" style={{ borderRight:'1px solid var(--br)', textAlign:'center', padding:'28px 22px' }}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CULTURE ── */}
        <section className="sec" id="culture">
          <div className="sec-inner">
            <div className="sec-label rv">Life at PICABYTE</div>
            <h2 className="sec-title rv d1">A culture built on <span className="ac">excellence and ownership</span></h2>
            <p className="rv d2" style={{ fontFamily:"'Inter',sans-serif", fontSize:'16px', color:'var(--m)', lineHeight:1.8, maxWidth:'620px', marginBottom:'48px', marginTop:'-28px' }}>
              We operate as a focused, high-accountability team where individual contributions have direct impact.
              We invest in professional development, reward initiative, and maintain a culture of technical rigour and mutual respect.
            </p>
            <div className="career-perks-grid rv d3">
              {perks.map(p => (
                <div key={p.title} className="perk-card">
                  <div className="perk-icon">{p.icon}</div>
                  <h4 className="perk-title">{p.title}</h4>
                  <p className="perk-desc">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── OPENINGS ── */}
        <section className="sec sec-alt" id="openings">
          <div className="sec-inner">
            <div className="sec-label rv">Open Positions</div>
            <h2 className="sec-title rv d1">Find your <span className="ac">perfect role</span></h2>

            <div className="openings-list">
              {openings.map((job, i) => (
                <div key={job.id} className={`opening-card rv d${(i % 3) + 1}`}>

                  {/* Header — always visible */}
                  <button className="opening-header" onClick={() => toggle(job.id)}>
                    <div className="opening-header-left">
                      <span className="opening-icon">{job.icon}</span>
                      <div>
                        <div className="opening-title">{job.title}</div>
                        <div className="opening-meta">
                          <span className="opening-badge">{job.dept}</span>
                          <span className="opening-badge opening-badge-outline">{job.type}</span>
                          <span className="opening-location">📍 {job.location}</span>
                        </div>
                      </div>
                    </div>
                    <svg className={`opening-arrow${open === job.id ? ' open' : ''}`} width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M4 6.5L9 11.5L14 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  {/* Expanded body */}
                  {open === job.id && (
                    <div className="opening-body">
                      <p className="opening-desc">{job.desc}</p>

                      <div className="opening-reqs-grid">
                        <div>
                          <div className="opening-req-label">What we need</div>
                          <ul className="opening-req-list">
                            {job.requirements.map(r => <li key={r}>{r}</li>)}
                          </ul>
                        </div>
                        <div>
                          <div className="opening-req-label">Nice to have</div>
                          <ul className="opening-req-list opening-req-nice">
                            {job.nice.map(n => <li key={n}>{n}</li>)}
                          </ul>
                        </div>
                      </div>

                      {/* Apply form */}
                      {applied === job.title ? (
                        <div className="opening-applied">
                          <span>✅</span>
                          <span>Application received! We'll be in touch at <strong>{form.email || 'your email'}</strong> within 3 working days.</span>
                        </div>
                      ) : (
                        <form className="opening-form" onSubmit={e => submit(e, job.title)}>
                          <div className="opening-form-title">Apply for this role</div>
                          <div className="opening-form-grid">
                            <div className="form-field">
                              <label className="form-label">Full Name <span className="form-req">*</span></label>
                              <input name="name" type="text" placeholder="Your full name" required className="form-input" value={form.name} onChange={handle} />
                            </div>
                            <div className="form-field">
                              <label className="form-label">Email Address <span className="form-req">*</span></label>
                              <input name="email" type="email" placeholder="you@email.com" required className="form-input" value={form.email} onChange={handle} />
                            </div>
                          </div>
                          <div className="form-field">
                            <label className="form-label">Why do you want to join PICABYTE? <span className="form-req">*</span></label>
                            <textarea name="message" rows={4} placeholder="Tell us a bit about yourself and why this role interests you..." required className="form-input form-textarea" value={form.message} onChange={handle} />
                          </div>
                          <div style={{ display:'flex', alignItems:'center', gap:'14px', flexWrap:'wrap' }}>
                            <button type="submit" className="btn-p" style={{ border:'none', cursor:'pointer' }}>
                              Send Application →
                            </button>
                            <span style={{ fontFamily:"'Inter',sans-serif", fontSize:'12px', color:'var(--muted)' }}>
                              Or email us at <a href="mailto:info@picabyte.in" style={{ color:'var(--cyan)', textDecoration:'none' }}>info@picabyte.in</a>
                            </span>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── OPEN APPLICATION ── */}
        <section className="sec">
          <div className="sec-inner">
            <div className="open-application-card rv">
              <div className="open-application-left">
                <div style={{ fontSize:'44px', marginBottom:'12px' }}>👋</div>
                <h3>Don't see the right role?</h3>
                <p>We're always on the lookout for great people. If you think you'd be a good fit for our team, send us your details — we'll keep you in mind for future openings.</p>
              </div>
              <div className="open-application-right">
                <a href="mailto:info@picabyte.in?subject=Open Application — PICABYTE" className="btn-p">
                  Send an Open Application →
                </a>
                <p style={{ fontFamily:"'Inter',sans-serif", fontSize:'12px', color:'var(--muted)', marginTop:'10px' }}>
                  Email us at info@picabyte.in
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="cta-sec">
          <div className="cta-ring r1"/><div className="cta-ring r2"/><div className="cta-ring r3"/>
          <div className="cta-inner">
            <div className="sec-label rv" style={{ justifyContent:'center' }}>Locations</div>
            <h2 className="rv d1">India, <span style={{ background:'var(--grad2)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>UAE &amp; UK</span></h2>
            <p className="rv d2">Headquartered in Kerala, India — with active operations across the UAE and United Kingdom. Remote and hybrid positions available.</p>
            <div className="cta-btns rv d3">
              <Link to="/contact" className="btn-p">Get in Touch →</Link>
            </div>
          </div>
        </section>

      </div>
      <Footer />
    </>
  )
}
