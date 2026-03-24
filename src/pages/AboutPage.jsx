import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useReveal } from '../components/useReveal'

const HandshakeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
)

const SpeechIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
)

const BoltIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
)

const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
)

const EngineerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
)

const ClientIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
)

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
)

const DevIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/>
    <polyline points="8 6 2 12 8 18"/>
  </svg>
)

const NetworkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="3"/>
    <circle cx="3" cy="19" r="3"/>
    <circle cx="21" cy="19" r="3"/>
    <path d="M12 8v3M12 11 3 16M12 11l9 5"/>
  </svg>
)

const AnalyticsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
)

const values = [
  { icon: <HandshakeIcon />, title:'Integrity',        desc:"We operate with complete transparency — accurate scoping, honest timelines, and no hidden costs." },
  { icon: <SpeechIcon />,   title:'Clear Communication', desc:"Technical complexity is our responsibility to manage. Clients receive clear, structured updates at every stage." },
  { icon: <BoltIcon />,     title:'Responsiveness',   desc:"We prioritise rapid response times and efficient resolution — minimising disruption to your operations." },
  { icon: <LockIcon />,     title:'Security-First',   desc:"Every solution we deliver is built with security, compliance, and data integrity as foundational requirements." },
]

const team = [
  { emoji: <EngineerIcon />, name:'Alex Chen',    role:'Lead Engineer',         desc:"A decade of enterprise software engineering experience across diverse industry verticals and technology stacks." },
  { emoji: <ClientIcon />,   name:'Sarah Patel',  role:'Client Relations',      desc:"Specialises in stakeholder management and ensuring seamless communication between technical teams and clients." },
  { emoji: <ShieldIcon />,   name:'Marcus Webb',  role:'Security Architect',    desc:"Cybersecurity specialist with expertise in threat modelling, penetration testing, and compliance frameworks." },
  { emoji: <DevIcon />,      name:'Priya Nair',   role:'Full-Stack Developer',  desc:"Experienced in building scalable web and mobile applications using modern frameworks and cloud-native architectures." },
  { emoji: <NetworkIcon />,  name:'Tom Burke',    role:'Network Engineer',       desc:"Infrastructure specialist focused on high-availability network design, SD-WAN deployment, and enterprise connectivity." },
  { emoji: <AnalyticsIcon />,name:'Layla Osei',   role:'Data & Analytics Lead', desc:"Transforms business data into actionable intelligence through structured reporting, BI dashboards, and analytics strategy." },
]

export default function AboutPage() {
  useReveal()
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'var(--nav-h)' }}>

        {/* Hero */}
        <section className="page-hero sec-alt">
          <div className="sp-hero-orbs"><div className="sp-orb sp-orb1"/><div className="sp-orb sp-orb2"/></div>
          <div className="page-hero-inner">
            <div className="sp-num-label">WHO WE ARE</div>
            <h1>Purpose-Built for the <span style={{ background:'var(--grad2)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Modern Enterprise</span></h1>
            <p>PICABYTE is a technology services company headquartered in Kerala, India — delivering integrated IT solutions across web development, cybersecurity, cloud infrastructure, and digital strategy to businesses in India, the UAE, and the United Kingdom.</p>
          </div>
        </section>

        {/* Pillars */}
        <div className="stats-bar">
          <div className="stats-bar-inner">
            {[{num:'6',label:'Service Disciplines'},{num:'3',label:'Countries Served'},{num:'99.9%',label:'Uptime SLA'},{num:'24/7',label:'Support Coverage'}].map(s => (
              <div key={s.label} className="stat-item" style={{ borderRight:'1px solid var(--br)' }}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Story */}
        <section className="sec">
          <div className="sec-inner">
            <div className="ab-grid">
              <div className="rv">
                <div className="sec-label">Our Mission</div>
                <h2 className="sec-title" style={{ maxWidth:'100%' }}>Built to deliver <span className="ac">technology that works</span></h2>
                <p className="ab-text-p">PICABYTE was established with a focused mandate: to provide businesses with access to enterprise-grade technology solutions that are strategically sound, technically rigorous, and commercially transparent.</p>
                <p className="ab-text-p">We operate across six integrated service lines — enabling clients to consolidate their technology partnerships under a single, accountable provider without compromising on depth of expertise.</p>
                <ul className="ab-list" style={{ marginTop:'24px' }}>
                  <li><span className="chk">✓</span>Structured delivery methodology with defined milestones and accountability</li>
                  <li><span className="chk">✓</span>Fixed-scope engagements — no scope creep, no surprise costs</li>
                  <li><span className="chk">✓</span>Certified engineers across AWS, Azure, GCP, and Cisco</li>
                  <li><span className="chk">✓</span>Long-term partnership model — ongoing support beyond initial delivery</li>
                </ul>
              </div>
              <div className="rv d2">
                <div className="value-grid">
                  {values.map(v => (
                    <div key={v.title} className="value-card">
                      <div className="value-card-icon">{v.icon}</div>
                      <h4 className="value-card h4">{v.title}</h4>
                      <p className="value-card p">{v.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="sec sec-alt">
          <div className="sec-inner">
            <div className="sec-label rv">The Team</div>
            <h2 className="sec-title rv d1">Certified specialists, <span className="ac">one cohesive team</span></h2>
            <div className="team-grid">
              {team.map(m => (
                <div key={m.name} className="team-card rv">
                  <div className="team-emoji">{m.emoji}</div>
                  <div className="team-name">{m.name}</div>
                  <div className="team-role">{m.role}</div>
                  <p className="team-desc">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-sec">
          <div className="cta-ring r1"/><div className="cta-ring r2"/><div className="cta-ring r3"/>
          <div className="cta-inner">
            <div className="sec-label rv" style={{ justifyContent:'center' }}>Partner With Us</div>
            <h2 className="rv d1">Ready to work with a <span style={{ background:'var(--grad2)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>dedicated technology partner?</span></h2>
            <p className="rv d2">Speak with our team to discuss your requirements. We'll provide an honest assessment and a clear path forward.</p>
            <div className="cta-btns rv d3">
              <a href="/contact" className="btn-p">Request a Consultation →</a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
