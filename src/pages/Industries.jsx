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

const IconArrow    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
const IconBuilding = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 20h20M4 20V8l8-6 8 6v12"/><path d="M10 20v-5h4v5"/></svg>
const IconHardhat  = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a2 2 0 0 1 4 0v5"/><path d="M4 15V12a8 8 0 0 1 16 0v3"/></svg>
const IconGov      = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="6" width="20" height="15" rx="1"/><path d="M12 2L2 6h20L12 2z"/><line x1="6" y1="11" x2="6" y2="17"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/><line x1="18" y1="11" x2="18" y2="17"/></svg>
const IconShop     = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg>
const IconHotel    = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3h18v18H3z"/><path d="M9 18V9h6v9"/><line x1="3" y1="9" x2="21" y2="9"/></svg>
const IconIndustry = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 20h20V10l-7-4V4H9v2L2 10v10z"/><line x1="12" y1="10" x2="12" y2="20"/><line x1="8" y1="14" x2="8" y2="20"/><line x1="16" y1="14" x2="16" y2="20"/></svg>
const IconBlueprint= () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3h18v18H3z"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="12" y1="8" x2="12" y2="16"/></svg>
const IconHospital = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
const IconKey      = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>

const INDUSTRIES = [
  {
    icon: <IconHardhat />,
    title: 'General Contractors',
    desc: 'We support general contractors with competitive material pricing, flexible sourcing for large and specialty orders, and delivery coordination that keeps projects on schedule. From doors and lumber to specialty sourcing, we work within your procurement process.',
  },
  {
    icon: <IconHardhat />,
    title: 'Builders',
    desc: 'Production builders and custom home builders rely on IDEG Distribution for consistent access to lumber, wood products, doors, and hardware at volume pricing. We coordinate across multiple suppliers so you can keep building.',
  },
  {
    icon: <IconBuilding />,
    title: 'Developers',
    desc: 'Real estate developers managing large projects need a procurement partner who understands volume, lead times, and consistency. IDEG Distribution sources materials for multi-unit residential, mixed-use, and commercial development projects.',
  },
  {
    icon: <IconBlueprint />,
    title: 'Architects',
    desc: 'We support architects in specifying and sourcing materials that meet design and performance requirements — including custom doors, specialty wood products, and architectural hardware that may not be available through standard channels.',
  },
  {
    icon: <IconGov />,
    title: 'Government Agencies',
    desc: 'As an LSBE-certified supplier, IDEG Distribution is qualified for government procurement contracts at the local, county, and state level. We carry all required compliance documentation and are experienced with government purchasing processes.',
  },
  {
    icon: <IconHospital />,
    title: 'Schools & Universities',
    desc: 'Educational institutions face strict requirements for fire-rated, ADA-compliant, and durable construction materials. We source certified products that meet institutional specifications and public-sector purchasing requirements.',
  },
  {
    icon: <IconHospital />,
    title: 'Hospitals & Healthcare',
    desc: 'Healthcare facility construction requires precision sourcing of code-compliant materials including fire-rated doors, specialty hardware, and materials meeting infection control and durability standards.',
  },
  {
    icon: <IconKey />,
    title: 'Property Managers',
    desc: 'Property management companies need reliable access to maintenance, renovation, and construction materials at competitive pricing. We support single-property managers and large portfolio operators alike.',
  },
  {
    icon: <IconBuilding />,
    title: 'Commercial Clients',
    desc: 'Office buildings, retail spaces, hospitality facilities, and other commercial properties rely on IDEG Distribution for renovation and construction material procurement — from doors and flooring to specialty sourcing.',
  },
  {
    icon: <IconIndustry />,
    title: 'Industrial Clients',
    desc: 'Industrial facilities, warehouses, and manufacturing plants require heavy-duty materials and specialty products. We source to industrial specifications with volume pricing and coordinated delivery.',
  },
]

export default function Industries() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="section-label section-label--light">Industries Served</span>
          <h1>Supporting Every Segment<br />of Commercial Construction.</h1>
          <p>
            From general contractors and government agencies to architects and
            property managers — IDEG Distribution serves the full spectrum of
            commercial construction buyers.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section">
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-label">Who We Serve</span>
              <h2>Built for Construction Professionals</h2>
              <p>
                Our sourcing and procurement model is designed to serve commercial
                buyers of every type — providing competitive pricing, flexible sourcing,
                and the compliance documentation required for institutional and
                government procurement.
              </p>
            </div>
          </FadeUp>
          <div className="industries-list">
            {INDUSTRIES.map((ind, i) => (
              <FadeUp key={ind.title} delay={i * 0.07} className="industry-detail-card">
                <div className="industry-detail-icon">{ind.icon}</div>
                <div>
                  <h3>{ind.title}</h3>
                  <p>{ind.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* LSBE note */}
      <section className="section section--gray">
        <div className="container">
          <FadeUp>
            <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
              <span className="section-label">Certification</span>
              <h2>LSBE Certified for Government Procurement</h2>
              <div className="divider divider--center" />
              <p style={{ fontSize: 'var(--fs-lg)', color: 'var(--gray-600)', lineHeight: 1.75, marginBottom: 36 }}>
                For government agencies, school districts, hospitals, and other public-sector
                buyers, our LSBE certification and full compliance documentation package
                simplifies the vendor approval process. Contact us for our vendor packet.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
                <Link to="/government" className="btn btn-dark btn--lg">Government Procurement <IconArrow /></Link>
                <Link to="/quote" className="btn btn-amber btn--lg">Request a Quote</Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CTA */}
      <section className="quote-strip">
        <div className="container">
          <div className="quote-strip-inner">
            <div>
              <h2>Ready to Work Together?</h2>
              <p>Submit a quote request and our team will respond with material options, competitive pricing, and delivery coordination specific to your project.</p>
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
