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

const IconArrow = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const IconMail  = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
const IconPhone = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.59 3.47 2 2 0 0 1 3.55 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.76a16 16 0 0 0 6.29 6.29l.87-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
const IconPin   = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
const IconShield= () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
const IconClock = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
const IconCheck = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>

export default function Contact() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="section-label section-label--light">Get in Touch</span>
          <h1>Contact IDEG Distribution.</h1>
          <p>
            Ready to source materials? Have a project coming up? Reach out and
            our team will respond within 1–2 business days.
          </p>
        </div>
      </section>

      {/* Contact grid */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <FadeUp>
              <div>
                <span className="section-label">Contact Information</span>
                <h2>We&apos;re Here to Help.</h2>
                <div className="divider" />
                <p style={{ fontSize: 'var(--fs-lg)', color: 'var(--gray-600)', lineHeight: 1.75, marginBottom: 36 }}>
                  The fastest way to get started is to submit a quote request. For general
                  inquiries, vendor qualification, or compliance documentation, reach us
                  by email or phone.
                </p>

                <div className="contact-card">
                  <div className="contact-card-icon"><IconMail /></div>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:sales@idegdistribution.com">sales@idegdistribution.com</a>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon"><IconPhone /></div>
                  <div>
                    <strong>Phone</strong>
                    <span>(XXX) XXX-XXXX</span>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon"><IconPin /></div>
                  <div>
                    <strong>Location</strong>
                    <span>Los Angeles, California</span>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon"><IconClock /></div>
                  <div>
                    <strong>Response Time</strong>
                    <span>Typically 1–2 business days</span>
                  </div>
                </div>

                {/* Compliance box */}
                <div className="compliance-box" style={{ marginTop: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <span style={{ color: 'var(--amber)' }}><IconShield /></span>
                    <h4>Compliance &amp; Vendor Documentation</h4>
                  </div>
                  <p>
                    The following documents are available upon request for government,
                    institutional, and commercial procurement processes:
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 }}>
                    {['W-9 (IRS Taxpayer Identification)', 'Seller\'s Permit', 'LSBE Certification', 'Certificate of Insurance', 'Standard Vendor Forms'].map(d => (
                      <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ color: 'var(--amber)', flexShrink: 0 }}><IconCheck /></span>
                        <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--gray-700)' }}>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* CTA cards */}
            <FadeUp delay={0.1}>
              <div>
                <span className="section-label">Quick Links</span>
                <h2>What Can We Help With?</h2>
                <div className="divider" />

                {[
                  { title: 'Request a Material Quote', desc: 'Submit your project details and get competitive pricing from our supplier network within 1–2 business days.', cta: 'Request a Quote', to: '/quote', amber: true },
                  { title: 'Government &amp; Institutional Procurement', desc: 'Need our vendor packet, LSBE certification docs, or W-9? Contact us and we\'ll have everything to you quickly.', cta: 'Government Procurement', to: '/government', amber: false },
                  { title: 'Products &amp; Sourcing', desc: 'Browse our product categories or submit a sourcing request for materials not listed in our standard catalog.', cta: 'View Products', to: '/products', amber: false },
                  { title: 'About &amp; Company Info', desc: 'Learn more about how IDEG Distribution works, our supplier network, and our sourcing model.', cta: 'About IDEG', to: '/about', amber: false },
                ].map((c, i) => (
                  <div key={i} style={{
                    background: i === 0 ? 'var(--ink)' : 'var(--gray-50)',
                    border: `1px solid ${i === 0 ? 'rgba(255,255,255,.07)' : 'var(--gray-200)'}`,
                    borderRadius: 'var(--r-lg)',
                    padding: '28px 28px',
                    marginBottom: 16,
                  }}>
                    <h4 dangerouslySetInnerHTML={{ __html: c.title }} style={{ color: i === 0 ? 'var(--white)' : 'var(--ink)', marginBottom: 8 }} />
                    <p style={{ fontSize: 'var(--fs-sm)', color: i === 0 ? 'rgba(255,255,255,.5)' : 'var(--gray-500)', marginBottom: 16 }}>{c.desc}</p>
                    <Link to={c.to} className={`btn ${c.amber ? 'btn-amber' : i === 0 ? 'btn-outline-white' : 'btn-outline-dark'} btn--lg`}>
                      {c.cta} <IconArrow />
                    </Link>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="quote-strip">
        <div className="container">
          <div className="quote-strip-inner">
            <div>
              <h2>Start a Quote Request Today.</h2>
              <p>Tell us what you need and where it needs to go. Our team will come back with competitive pricing, availability, and delivery options.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Link to="/quote" className="btn btn-amber btn--xl">Request a Quote</Link>
              <a href="mailto:sales@idegdistribution.com" className="btn btn-outline-white btn--lg">Email Us Directly</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
