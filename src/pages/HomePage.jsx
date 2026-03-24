import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useReveal } from '../components/useReveal'
import { services } from '../data/services.jsx'
import TypewriterCode from '../components/TypewriterCode'

const tickerItems = [
  'Always Online','Cyber Protection','Web & App Development','Network Infrastructure',
  'IT Consultancy','Business Analytics','24/7 Support','Certified Engineers',
]

export default function HomePage() {
  useReveal()

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <div className="hero-wrap">
        <div className="hero-orbs">
          <div className="orb orb1" /><div className="orb orb2" /><div className="orb orb3" />
        </div>
        <div className="hero">
          <div className="hero-text">
            <div className="hero-badge"><span className="badge-dot" />Next-Gen IT Solutions</div>
            <h1 className="hero-title">
              Engineering the <span className="grad-text">Digital Future</span>
            </h1>
            <p className="hero-sub">
              PICABYTE delivers end-to-end technology solutions — from web development and cybersecurity
              to cloud infrastructure and digital marketing — engineered to drive measurable business outcomes.
            </p>
            <div className="hero-btns">
              <a href="#services" className="btn-p">Explore Our Services →</a>
              <a href="#contact"  className="btn-g">Schedule a Consultation</a>
            </div>
          </div>
          <div className="h-stage">
            <div className="stage">
              <div className="stage-hex" /><div className="stage-hex2" />
              <svg className="mascot-svg" viewBox="0 0 100 100" fill="none" overflow="visible">
                <defs>
                  <linearGradient id="gv" x1="50" y1="0" x2="50" y2="100" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#a0c4ff"/><stop offset="100%" stopColor="#0066FF"/>
                  </linearGradient>
                  <linearGradient id="gh" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0066FF"/><stop offset="100%" stopColor="#00D4FF"/>
                  </linearGradient>
                  <filter id="gl"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                  <filter id="sg"><feGaussianBlur stdDeviation="3"   result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                </defs>
                <g className="mface">
                  <g><line x1="50" y1="2" x2="50" y2="15" stroke="url(#gv)" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="50" cy="2" r="5" stroke="rgba(0,102,255,.42)" strokeWidth="1" fill="none"/>
                    <circle cx="50" cy="2" r="3.5" fill="#0066FF" filter="url(#sg)"/></g>
                  <g>
                    <rect x="6" y="15" width="88" height="76" rx="16" stroke="url(#gv)" strokeWidth="2.5" fill="rgba(0,102,255,.02)" className="mascot-body-fill"/>
                    <rect x="1" y="35" width="5" height="18" rx="2.5" fill="url(#gv)" opacity=".5"/>
                    <rect x="94" y="35" width="5" height="18" rx="2.5" fill="url(#gv)" opacity=".5"/>
                    <g><rect x="14" y="31" width="28" height="22" rx="5" stroke="url(#gv)" strokeWidth="2.2" fill="rgba(0,102,255,.04)"/>
                      <rect x="21" y="37" width="12" height="10" rx="3" fill="white" opacity=".95" filter="url(#gl)"/>
                      <rect x="29" y="38" width="2.5" height="2.5" rx=".8" fill="#0066FF" opacity=".7"/></g>
                    <g><rect x="58" y="31" width="28" height="22" rx="5" stroke="url(#gv)" strokeWidth="2.2" fill="rgba(0,102,255,.04)"/>
                      <rect x="65" y="37" width="12" height="10" rx="3" fill="white" opacity=".95" filter="url(#gl)"/>
                      <rect x="73" y="38" width="2.5" height="2.5" rx=".8" fill="#0066FF" opacity=".7"/></g>
                    <circle cx="50" cy="63" r="2.2" fill="#0066FF" opacity=".26"/>
                    <rect x="27" y="72" width="8" height="5" rx="1.5" fill="url(#gh)"/>
                    <rect x="38" y="72" width="8" height="5" rx="1.5" fill="url(#gh)"/>
                    <rect x="49" y="72" width="8" height="5" rx="1.5" fill="url(#gh)"/>
                    <rect x="60" y="72" width="8" height="5" rx="1.5" fill="url(#gh)"/>
                  </g>
                </g>
              </svg>
            </div>
            <div className="stage-wm"><span className="swp">PICA</span><span className="swb">BYTE</span></div>
            <div className="stage-tag">Precision in every byte</div>
          </div>
        </div>
      </div>

      {/* ── TICKER ── */}
      <div className="ticker">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <div className="ticker-item" key={i}>{item} <span>→</span></div>
          ))}
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section className="sec sec-alt" id="services">
        <div className="sec-inner">
          <div className="sec-label rv">What We Do</div>
          <h2 className="sec-title rv d1">Everything We <span className="ac">Handle</span> For You</h2>
          <p className="sv-subtitle rv d2">A comprehensive suite of technology services, fully managed by our certified engineers — so your team can focus on core business objectives.</p>
          <div className="sv-grid">
            {services.map((svc, i) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className={`sv-card rv d${(i % 3) + 1}`}
              >
                <div className="sv-accent-line" />
                <div className="sv-card-inner">
                  <div className="sv-card-header">
                    <span className="sv-num">{svc.num}</span>
                    <div className="sv-icon-wrap">{svc.icon}</div>
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.sections[0].body || svc.sections[0].points?.[0]}</p>
                  <span className="sv-benefit">Learn more →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="sec" id="about">
        <div className="sec-inner">
          <div className="ab-grid">
            <div className="rv">
              <div className="ab-code">
                <div className="code-dots">
                  <div className="code-dot cd1" /><div className="code-dot cd2" /><div className="code-dot cd3" />
                  <span className="code-dots-title">picabyte.core — v8.0.0</span>
                </div>
                <TypewriterCode />
                <div className="code-status-bar">
                  <div className="code-status-dot" />
                  <span className="code-status-lang">TypeScript</span>
                  <span>UTF-8</span>
                  <span>LF</span>
                  <span className="code-status-right">picabyte.ts</span>
                </div>
              </div>
              <div className="ab-badges" style={{marginTop:'20px'}}>
                <span className="ab-badge">ISO 27001</span>
                <span className="ab-badge">SOC 2 Type II</span>
                <span className="ab-badge">AWS Partner</span>
                <span className="ab-badge">Azure Expert MSP</span>
              </div>
            </div>
            <div className="ab-text rv d2">
              <div className="sec-label">About</div>
              <h2>Precision <span style={{background:'var(--grad)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>in Every</span> Byte</h2>
              <p>We're a forward-thinking technology company with a clear mission — to deliver enterprise-grade IT solutions that are accessible, transparent, and built around the specific needs of each client.</p>
              <p>Whether you're scaling operations or building from the ground up, we provide the technical expertise and strategic guidance to get there efficiently.</p>
              <ul className="ab-list">
                <li><span className="chk">✓</span>Modern, framework-driven approach — no legacy dependencies</li>
                <li><span className="chk">✓</span>Certified engineers — AWS, Azure, GCP, Cisco</li>
                <li><span className="chk">✓</span>Six integrated service lines under one roof</li>
                <li><span className="chk">✓</span>24/7 proactive monitoring and support</li>
                <li><span className="chk">✓</span>Transparent communication and fixed-scope delivery</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="sec sec-alt" id="process">
        <div className="sec-inner">
          <div className="sec-label rv">How We Work</div>
          <h2 className="sec-title rv d1">Our <span className="ac">Simple Process</span></h2>
          <div className="proc-grid rv d2">
            {[
              {n:'01',h:'Discovery & Requirements',p:"We begin with a thorough consultation to understand your business objectives, technical environment, and project scope — ensuring our solution is precisely aligned with your needs."},
              {n:'02',h:'Strategic Planning',p:"Our team architects the optimal solution for your situation, providing a detailed proposal covering scope, timeline, and investment. All decisions remain with you at every stage."},
              {n:'03',h:'Execution & Delivery',p:"Our engineers manage the full implementation lifecycle — keeping you informed with structured progress updates and ensuring every deliverable meets agreed specifications before sign-off."},
              {n:'04',h:'Ongoing Management',p:"Post-delivery, we provide continuous monitoring, maintenance, and support — proactively identifying and resolving issues before they affect your operations."},
            ].map(s => (
              <div className="proc-step" key={s.n}>
                <div className="p-num">{s.n}</div>
                <h3>{s.h}</h3><p>{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-sec" id="contact">
        <div className="cta-ring r1" /><div className="cta-ring r2" /><div className="cta-ring r3" />
        <div className="cta-inner">
          <div className="sec-label rv" style={{justifyContent:'center'}}>Get Started</div>
          <h2 className="rv d1">Ready to elevate your<br /><span style={{background:'var(--grad2)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>technology infrastructure?</span></h2>
          <p className="rv d2">Speak with our team to discuss your requirements and explore how PICABYTE can deliver the right solution for your business.</p>
          <div className="cta-btns rv d3">
            <a href="tel:+919544855503" className="btn-p">Call Us Now →</a>
            <a href="mailto:info@picabyte.in" className="btn-g">Send an Email</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
