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

const IconArrow  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const IconShield = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
const IconCheck  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
const IconDoc    = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
const IconGov    = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="6" width="20" height="15" rx="1"/><path d="M12 2L2 6h20L12 2z"/><line x1="6" y1="11" x2="6" y2="17"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/><line x1="18" y1="11" x2="18" y2="17"/></svg>
const IconPrice  = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
const IconTruck  = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="1" y="3" width="15" height="13" rx="1"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
const IconNet    = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="5" r="3"/><circle cx="4" cy="19" r="3"/><circle cx="20" cy="19" r="3"/><line x1="12" y1="8" x2="12" y2="14"/><line x1="9" y1="14" x2="4" y2="16.5"/><line x1="15" y1="14" x2="20" y2="16.5"/></svg>

const GOV_CARDS = [
  { icon: <IconShield />, title: 'LSBE Certified',       desc: 'IDEG Distribution holds an LSBE (Local Small Business Enterprise) certification, satisfying diversity and local business procurement requirements for government contracts.' },
  { icon: <IconDoc />,    title: 'Compliance Ready',     desc: 'W-9, seller\'s permit, vendor registration forms, certificates of insurance, and all standard vendor compliance documents are available upon request.' },
  { icon: <IconGov />,    title: 'Bid Procurement',      desc: 'Experienced with the bid and vendor qualification process at local, county, and state levels. We work within your procurement procedures and timelines.' },
  { icon: <IconPrice />,  title: 'Competitive Pricing',  desc: 'Government purchasing requires documented, competitive pricing. Our supplier network relationships allow us to provide defensible, competitive rates for public-sector projects.' },
  { icon: <IconNet />,    title: 'Sourcing Network',     desc: 'We source construction materials across categories — doors, lumber, plywood, hardware, and more — from our network of trusted manufacturers and distributors.' },
  { icon: <IconTruck />,  title: 'Delivery Coordination',desc: 'Coordinated delivery for government facilities, schools, hospitals, and public infrastructure projects. Job-site and facility delivery options available.' },
]

const AGENCIES = [
  'City & County Government', 'State Agencies', 'School Districts',
  'Community Colleges', 'Universities', 'Hospitals & Healthcare Systems',
  'Public Housing Authorities', 'Military & Federal Facilities',
  'Utilities & Infrastructure', 'Transit Agencies',
]

const DOCS = [
  'W-9 (IRS Request for Taxpayer Identification)',
  'Seller\'s Permit',
  'LSBE Certification Documentation',
  'Certificate of Insurance',
  'Standard Vendor Registration Forms',
  'Business License',
  'References Available Upon Request',
]

export default function Government() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero section--charcoal" style={{ background: 'var(--charcoal)' }}>
        <div className="container page-hero-inner">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(212,146,42,.1)', border: '1px solid rgba(212,146,42,.25)', color: 'var(--amber-light)', fontSize: 'var(--fs-xs)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '8px 16px', borderRadius: 'var(--r-full)', marginBottom: 28 }}>
            <IconShield />
            LSBE Certified Supplier
          </div>
          <h1>Government &amp; Public-Sector<br />Procurement Partner.</h1>
          <p>
            IDEG Distribution is an LSBE-certified construction material sourcing
            company qualified for government, school, hospital, and public-sector
            procurement. We carry all required compliance documentation.
          </p>
        </div>
      </section>

      {/* LSBE Highlight */}
      <section className="section section--dark">
        <div className="container">
          <FadeUp>
            <div className="lsbe-highlight">
              <div className="lsbe-highlight-icon"><IconShield /></div>
              <h2>Local Small Business Enterprise<br />Certification</h2>
              <p>
                Our LSBE certification designates IDEG Distribution as a qualified local
                small business enterprise, satisfying diversity, local preference, and small
                business participation requirements for government and public-sector
                procurement programs. We are ready to be added to your approved vendor list.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
                <Link to="/quote" className="btn btn-amber btn--lg">Request a Quote</Link>
                <Link to="/contact" className="btn btn-outline-white btn--lg">Request Vendor Packet</Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section section--dark" style={{ paddingTop: 0 }}>
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-label section-label--light">What We Offer</span>
              <h2>Government Procurement Capabilities</h2>
              <p>Everything your agency needs from a material supplier — from certification and compliance to competitive pricing and delivery coordination.</p>
            </div>
          </FadeUp>
          <div className="gov-grid">
            {GOV_CARDS.map((c, i) => (
              <FadeUp key={c.title} delay={i * 0.07} className="gov-card">
                <div className="gov-card-icon">{c.icon}</div>
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Agencies + Docs */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
            <FadeUp>
              <span className="section-label">Public Sector Experience</span>
              <h2>Agencies &amp; Institutions We Serve</h2>
              <div className="divider" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
                {AGENCIES.map(a => (
                  <div key={a} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ color: 'var(--amber)', flexShrink: 0 }}><IconCheck /></span>
                    <span style={{ fontSize: 'var(--fs-base)', color: 'var(--gray-700)' }}>{a}</span>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 28, fontSize: 'var(--fs-sm)', color: 'var(--gray-500)' }}>
                Don&apos;t see your agency type listed? Contact us — we work with all
                government and public-sector purchasing structures.
              </p>
            </FadeUp>

            <FadeUp delay={0.1}>
              <span className="section-label">Compliance Documents</span>
              <h2>Vendor Documentation</h2>
              <div className="divider" />
              <p style={{ fontSize: 'var(--fs-base)', color: 'var(--gray-600)', lineHeight: 1.75, marginBottom: 28 }}>
                The following compliance and vendor documentation is available upon request
                for government, institutional, and commercial procurement processes:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {DOCS.map(d => (
                  <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--gray-50)', border: '1px solid var(--gray-200)', borderRadius: 'var(--r-md)', padding: '14px 18px' }}>
                    <span style={{ color: 'var(--amber)', flexShrink: 0 }}><IconCheck /></span>
                    <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 500, color: 'var(--gray-700)' }}>{d}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn btn-dark btn--lg" style={{ marginTop: 28 }}>
                Request Vendor Packet <IconArrow />
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="quote-strip">
        <div className="container">
          <div className="quote-strip-inner">
            <div>
              <h2>Add IDEG Distribution to Your Vendor List</h2>
              <p>Contact us to receive our complete vendor packet including LSBE certification, W-9, and all required compliance documentation for your procurement process.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Link to="/quote" className="btn btn-amber btn--xl">Request a Quote</Link>
              <Link to="/contact" className="btn btn-outline-white btn--lg">Request Vendor Packet</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
