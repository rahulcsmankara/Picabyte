import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useReveal } from '../components/useReveal'

const steps = [
  {
    num:'01', icon:'💬', title:'Discovery & Consultation',
    short:'We gather a thorough understanding of your requirements.',
    desc:"The engagement begins with a structured consultation — a detailed discussion of your business objectives, current technology environment, and specific challenges. Our team asks targeted questions to ensure the proposed solution is precisely calibrated to your needs.",
    outcomes:['Comprehensive requirements captured','No assumptions or generalisations','Clear alignment on objectives from day one'],
  },
  {
    num:'02', icon:'🗺️', title:'Solution Architecture & Proposal',
    short:"We design the optimal solution and present a transparent proposal.",
    desc:"Our engineers analyse your requirements and design a solution architecture tailored to your environment and goals. We present a detailed proposal covering technical scope, delivery timeline, and a fixed investment figure — with no hidden costs. You retain full decision-making authority throughout.",
    outcomes:['Documented technical scope and approach','Fixed pricing — no unexpected charges','Client approval required before any work begins'],
  },
  {
    num:'03', icon:'⚙️', title:'Implementation & Delivery',
    short:'Our engineers execute the project to specification.',
    desc:"Upon your approval, our team manages the complete implementation lifecycle. You receive structured progress updates aligned to agreed milestones. All deliverables are validated against the agreed specification before final handover — we do not consider a project complete until every requirement is met.",
    outcomes:['Milestone-based progress reporting','Rigorous quality assurance throughout','Sign-off only when all specifications are satisfied'],
  },
  {
    num:'04', icon:'👁️', title:'Monitoring & Ongoing Support',
    short:'Continuous oversight to maintain performance and reliability.',
    desc:"Delivery is not the end of our commitment. We provide continuous monitoring, preventive maintenance, and proactive issue resolution — identifying and addressing potential disruptions before they impact your operations. Our support team remains available around the clock.",
    outcomes:['Proactive issue detection and resolution','Regular performance and status reporting','24/7 support availability across all time zones'],
  },
]

const faqs = [
  { q:"What level of technical knowledge is required to engage PICABYTE?", a:"None. Our team manages all technical complexity internally. Clients engage us at the business level — describing objectives and challenges — while we handle the technical execution in full." },
  { q:"What are your response time commitments?",                           a:"We target a 15-minute initial response for critical issues and operate a 24/7 support function. Response and resolution SLAs are formalised as part of every engagement." },
  { q:"How is pricing structured?",                                         a:"We work on fixed-scope, fixed-price engagements wherever possible. The full investment is agreed and documented before any work commences — there are no variable charges or surprise invoices." },
  { q:"What happens if a deliverable does not meet requirements?",          a:"We do not sign off on any deliverable until it fully satisfies the agreed specification. If revisions are required, we address them within the agreed scope at no additional cost." },
  { q:"Are long-term contracts required?",                                  a:"We offer flexible engagement structures. Ongoing managed services operate on monthly rolling terms — we retain clients through the quality of our work, not contractual obligation." },
  { q:"Do you work with early-stage businesses?",                           a:"Yes. We work with organisations at all stages of growth, from early-stage ventures requiring their first technology infrastructure to established businesses undertaking digital transformation." },
]

export default function ProcessPage() {
  useReveal()
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'var(--nav-h)' }}>

        {/* Hero */}
        <section className="page-hero sec-alt">
          <div className="sp-hero-orbs"><div className="sp-orb sp-orb1"/><div className="sp-orb sp-orb2"/></div>
          <div className="page-hero-inner">
            <div className="sp-num-label">HOW WE WORK</div>
            <h1>A structured process, <span style={{ background:'var(--grad2)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>consistent outcomes</span></h1>
            <p>Every PICABYTE engagement follows a proven delivery framework — from initial consultation through to implementation and ongoing support — ensuring quality, transparency, and accountability at each stage.</p>
          </div>
        </section>

        {/* Steps */}
        <section className="sec">
          <div className="sec-inner">
            <div className="process-steps">
              {steps.map(step => (
                <div key={step.num} className="process-step-row rv">
                  <div className="psr-num">
                    <div className="psr-num-val">{step.num}</div>
                    <div className="psr-num-icon">{step.icon}</div>
                  </div>
                  <div className="psr-body">
                    <h3>{step.title}</h3>
                    <p className="psr-short">{step.short}</p>
                    <p className="psr-desc">{step.desc}</p>
                  </div>
                  <div className="psr-outcomes">
                    <div className="psr-outcomes-label">What you get</div>
                    <ul>
                      {step.outcomes.map(o => <li key={o}>✓ {o}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sec sec-alt">
          <div className="sec-inner">
            <div className="sec-label rv">Common Questions</div>
            <h2 className="sec-title rv d1">Frequently asked <span className="ac">questions</span></h2>
            <div className="faq-grid">
              {faqs.map(faq => (
                <div key={faq.q} className="faq-card rv">
                  <p className="faq-q">{faq.q}</p>
                  <p className="faq-a">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-sec">
          <div className="cta-ring r1"/><div className="cta-ring r2"/><div className="cta-ring r3"/>
          <div className="cta-inner">
            <div className="sec-label rv" style={{ justifyContent:'center' }}>Ready?</div>
            <h2 className="rv d1">Begin with a <span style={{ background:'var(--grad2)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>no-obligation consultation</span></h2>
            <p className="rv d2">Share your requirements with our team and receive an honest technical assessment and a clear, costed proposal.</p>
            <div className="cta-btns rv d3">
              <a href="/contact" className="btn-p">Start the Conversation →</a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
