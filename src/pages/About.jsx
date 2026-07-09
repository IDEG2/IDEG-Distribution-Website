import { Link } from 'react-router-dom'
import useInView from '../hooks/useInView'

function FadeUp({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className={`fade-up${inView ? ' in-view' : ''} ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  )
}

const IconCheck = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
const IconArrow = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const IconShield = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
const IconNetwork = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="5" r="3"/><circle cx="4" cy="19" r="3"/><circle cx="20" cy="19" r="3"/><line x1="12" y1="8" x2="12" y2="14"/><line x1="9" y1="14" x2="4" y2="16.5"/><line x1="15" y1="14" x2="20" y2="16.5"/></svg>
const IconHands = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 11l-5-5-5 5M17 18l-5-5-5 5"/></svg>
const IconTarget = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>

const VALUES = [
  { icon: <IconNetwork />, title: 'Supplier Relationships', desc: 'We build and maintain supplier partnerships that give our clients access to materials and pricing not available through retail.' },
  { icon: <IconShield />,  title: 'Certified &amp; Compliant', desc: 'LSBE certified and compliance-document ready — W-9, seller\'s permit, and vendor forms available on request.' },
  { icon: <IconTarget />,  title: 'Practical Focus', desc: 'We don\'t overcomplicate it. You tell us what you need, we source it competitively and coordinate delivery.' },
  { icon: <IconHands />,   title: 'Collaborative Approach', desc: 'We work as an extension of your procurement team — coordinating suppliers so your project team can stay focused.' },
]

export default function About() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="section-label section-label--light">About IDEG Distribution</span>
          <h1>A Different Kind of<br />Construction Supplier.</h1>
          <p>
            We are not a retailer. We are not a warehouse. IDEG Distribution is a
            construction material sourcing and procurement company — connecting
            commercial buyers with the right materials at the right price.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="section">
        <div className="container">
          <div className="about-intro-grid">
            <FadeUp>
              <div className="about-intro-text">
                <span className="section-label">Who We Are</span>
                <h2>Sourcing &amp; Procurement, Not Retail.</h2>
                <div className="divider" />
                <p>
                  IDEG Distribution is a Los Angeles-based construction material sourcing
                  and distribution company that connects contractors, developers, architects,
                  government agencies, and commercial clients with trusted manufacturers
                  and suppliers.
                </p>
                <p>
                  We specialize in competitive pricing, material procurement, supplier
                  coordination, and construction product sourcing. Our strongest product
                  categories include doors (interior, exterior, commercial, fire-rated,
                  fiberglass, steel, and custom), lumber, plywood, and hardwood.
                </p>
                <p>
                  Through our supplier network, we can source virtually any construction
                  material — from drywall to HVAC equipment — giving our clients a single
                  point of contact for their material procurement needs.
                </p>
                <Link to="/quote" className="btn btn-amber btn--lg" style={{ marginTop: 8 }}>
                  Start a Quote Request <IconArrow />
                </Link>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div className="about-values">
                {VALUES.map((v, i) => (
                  <div key={i} className="value-card">
                    <div className="value-icon">{v.icon}</div>
                    <h4>{v.title.replace('&amp;', '&')}</h4>
                    <p>{v.desc}</p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="section section--dark">
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-label section-label--light">Our Approach</span>
              <h2>How We Work</h2>
              <p>Our model is simple: leverage supplier relationships to source the materials you need, coordinate delivery, and keep your project moving.</p>
            </div>
          </FadeUp>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
            {[
              { step: '01', title: 'You Submit a Quote Request', body: 'Tell us what you need — product type, quantity, delivery location, and timeline. The more detail you provide, the faster we can respond.' },
              { step: '02', title: 'We Source Competitive Pricing', body: 'Our team contacts our supplier network to gather pricing, availability, and delivery options for your specific requirements.' },
              { step: '03', title: 'We Present Your Options', body: 'We come back with pricing, availability, lead times, and delivery options — clearly presented so you can make the right decision for your project.' },
              { step: '04', title: 'We Coordinate Everything', body: 'Once you approve, we coordinate with suppliers on order placement, delivery scheduling, and logistics — keeping you informed throughout.' },
            ].map((s, i) => (
              <FadeUp key={s.step} delay={i * 0.1} className="service-card">
                <div style={{ fontSize: '3rem', fontWeight: 900, color: 'rgba(255,255,255,.07)', lineHeight: 1, marginBottom: 20 }}>{s.step}</div>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* LSBE */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
            <FadeUp>
              <span className="section-label">Certification</span>
              <h2>LSBE Certified Supplier</h2>
              <div className="divider divider--center" />
              <p style={{ fontSize: 'var(--fs-lg)', lineHeight: 1.75, color: 'var(--gray-600)', marginBottom: 36 }}>
                IDEG Distribution proudly holds an LSBE (Local Small Business Enterprise)
                Certification, making us a trusted and qualified supplier for government and
                public-sector procurement opportunities. Our certification documentation,
                including W-9, seller&apos;s permit, and vendor compliance forms, are available upon request.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
                <Link to="/government" className="btn btn-dark btn--lg">Government Procurement <IconArrow /></Link>
                <Link to="/contact" className="btn btn-outline-dark btn--lg">Request Compliance Docs</Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="quote-strip">
        <div className="container">
          <div className="quote-strip-inner">
            <div>
              <h2>Work With IDEG Distribution</h2>
              <p>Submit a quote request and our team will respond with sourcing options, competitive pricing, and delivery coordination within 1–2 business days.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Link to="/quote" className="btn btn-amber btn--xl">Request a Quote</Link>
              <Link to="/contact" className="btn btn-outline-white btn--lg">Contact Our Team</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
