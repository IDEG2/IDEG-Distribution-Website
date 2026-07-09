import { useState } from 'react'
import useInView from '../hooks/useInView'

function FadeUp({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className={`fade-up${inView ? ' in-view' : ''} ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  )
}

const IconCheck  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
const IconClock  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
const IconShield = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
const IconPrice  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>

const INITIAL = {
  name: '', company: '', email: '', phone: '',
  projectType: '', product: '', quantity: '',
  location: '', timeline: '', message: '',
}

export default function Quote() {
  const [fields, setFields]   = useState(INITIAL)
  const [errors, setErrors]   = useState({})
  const [submitted, setSubmitted] = useState(false)

  const set = key => e => setFields(f => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!fields.name.trim())    e.name    = true
    if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) e.email = true
    if (!fields.product.trim()) e.product = true
    if (!fields.location.trim()) e.location = true
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (validate()) setSubmitted(true)
  }

  const cls = key => `${errors[key] ? 'has-error' : ''}`

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="section-label section-label--light">Get Pricing</span>
          <h1>Request a Quote.</h1>
          <p>
            Tell us what you need, how much you need, and where it needs to go.
            Our team will respond with competitive pricing and sourcing options
            within 1–2 business days.
          </p>
        </div>
      </section>

      {/* Form section */}
      <section className="section section--dark">
        <div className="container">
          <div className="quote-page-layout">
            {/* Left info */}
            <FadeUp>
              <div className="quote-info">
                <span className="section-label section-label--light">How It Works</span>
                <h2>Competitive Material Pricing, Fast.</h2>
                <p>
                  Submit your quote request with as much detail as possible. Our team
                  will contact our supplier network, gather pricing and availability,
                  and respond with competitive options for your project.
                </p>

                <div className="quote-benefits">
                  {[
                    { icon: <IconClock />,  title: '1–2 Business Day Response', desc: 'We prioritize fast turnaround on quote requests so your project stays on schedule.' },
                    { icon: <IconPrice />,  title: 'Competitive Wholesale Pricing', desc: 'Our supplier relationships deliver pricing that retail buyers simply can\'t access.' },
                    { icon: <IconShield />, title: 'LSBE Certified Supplier',      desc: 'Qualified for government, school, hospital, and public-sector procurement.' },
                    { icon: <IconCheck />,  title: 'No Obligation',               desc: 'Submitting a quote request is free and places no obligation on your organization.' },
                  ].map(b => (
                    <div key={b.title} className="quote-benefit">
                      <div className="qb-icon">{b.icon}</div>
                      <div>
                        <strong>{b.title}</strong>
                        <span>{b.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 48, padding: '24px', background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.07)', borderRadius: 'var(--r-lg)' }}>
                  <p style={{ fontSize: 'var(--fs-sm)', color: 'rgba(255,255,255,.55)', lineHeight: 1.7 }}>
                    <strong style={{ color: 'rgba(255,255,255,.8)', display: 'block', marginBottom: 6 }}>Compliance &amp; Documentation</strong>
                    For government and institutional buyers: W-9, seller&apos;s permit, LSBE certification,
                    and vendor forms are available upon request. Mention this in your message or
                    contact us directly.
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Form card */}
            <FadeUp delay={0.1}>
              <div className="quote-form-card">
                {!submitted ? (
                  <>
                    <h3>Request a Quote</h3>
                    <p>Fields marked <span style={{ color: 'var(--amber)' }}>*</span> are required.</p>

                    <form onSubmit={handleSubmit} noValidate>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Full Name <span className="req">*</span></label>
                          <input type="text" value={fields.name} onChange={set('name')} placeholder="John Smith" className={cls('name')} />
                        </div>
                        <div className="form-group">
                          <label>Company</label>
                          <input type="text" value={fields.company} onChange={set('company')} placeholder="ABC Contractors" />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>Email <span className="req">*</span></label>
                          <input type="email" value={fields.email} onChange={set('email')} placeholder="you@company.com" className={cls('email')} />
                        </div>
                        <div className="form-group">
                          <label>Phone</label>
                          <input type="tel" value={fields.phone} onChange={set('phone')} placeholder="(213) 555-0100" />
                        </div>
                      </div>

                      <div className="form-group">
                        <label>Project Type</label>
                        <select value={fields.projectType} onChange={set('projectType')}>
                          <option value="">Select project type</option>
                          <option>Residential Construction</option>
                          <option>Commercial Construction</option>
                          <option>Government / Public Sector</option>
                          <option>Industrial</option>
                          <option>Renovation / Remodel</option>
                          <option>Property Maintenance</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Product / Material Needed <span className="req">*</span></label>
                        <input type="text" value={fields.product} onChange={set('product')} placeholder='e.g. Steel Entry Doors, 2×4 Framing Lumber, 3/4" Plywood' className={cls('product')} />
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>Quantity / Volume</label>
                          <input type="text" value={fields.quantity} onChange={set('quantity')} placeholder="e.g. 24 doors, 10,000 BF" />
                        </div>
                        <div className="form-group">
                          <label>Timeline</label>
                          <input type="text" value={fields.timeline} onChange={set('timeline')} placeholder="e.g. 3 weeks, Q2 2026" />
                        </div>
                      </div>

                      <div className="form-group">
                        <label>Delivery Location <span className="req">*</span></label>
                        <input type="text" value={fields.location} onChange={set('location')} placeholder="City, State (e.g. Los Angeles, CA)" className={cls('location')} />
                      </div>

                      <div className="form-group">
                        <label>Project Details / Message</label>
                        <textarea rows={4} value={fields.message} onChange={set('message')} placeholder="Describe your project, specs, grade requirements, fire-rating needs, or any other details that will help us source accurately." />
                      </div>

                      <div className="form-submit">
                        <button type="submit" className="btn btn-amber btn--xl" style={{ width: '100%', justifyContent: 'center' }}>
                          Submit Quote Request
                        </button>
                        <p className="form-note">
                          We typically respond within 1–2 business days. All inquiries are handled confidentially.
                        </p>
                      </div>
                    </form>
                  </>
                ) : (
                  <div className="form-success">
                    <div className="form-success-icon"><IconCheck /></div>
                    <h3>Quote Request Received!</h3>
                    <p>
                      Thank you for reaching out. Our team will review your request and
                      follow up with competitive pricing and sourcing options within
                      1–2 business days.
                    </p>
                    <button
                      onClick={() => { setFields(INITIAL); setSubmitted(false) }}
                      className="btn btn-dark"
                      style={{ marginTop: 24 }}
                    >
                      Submit Another Request
                    </button>
                  </div>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  )
}
