import { Link } from 'react-router-dom'
import useInView from '../hooks/useInView'

/* ── Inline SVG icons ─────────────────────────────────── */
const Icon = {
  Shield:  () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Check:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  Arrow:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  Door:    () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3h18v18H3zM14 12h.01"/></svg>,
  Lumber:  () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="6" width="20" height="5" rx="1"/><rect x="2" y="13" width="20" height="5" rx="1"/></svg>,
  Network: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="5" r="3"/><circle cx="4" cy="19" r="3"/><circle cx="20" cy="19" r="3"/><line x1="12" y1="8" x2="12" y2="14"/><line x1="9" y1="14" x2="4" y2="16.5"/><line x1="15" y1="14" x2="20" y2="16.5"/></svg>,
  Price:   () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  Truck:   () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="1" y="3" width="15" height="13" rx="1"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  Gov:     () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="6" width="20" height="15" rx="1"/><path d="M12 2L2 6h20L12 2z"/><line x1="6" y1="11" x2="6" y2="17"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/><line x1="18" y1="11" x2="18" y2="17"/></svg>,
  Source:  () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Procure: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  ChevDown:() => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>,
  Building:() => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 20h20M4 20V8l8-6 8 6v12"/><path d="M10 20v-5h4v5"/></svg>,
  Hardwood:() => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3l6 18M9 3l6 18M15 3l6 18"/></svg>,
}

const DOOR_TYPES = [
  { icon: <Icon.Door />, title: 'Interior Doors', desc: 'Residential and commercial interior door systems, pre-hung and slab options.' },
  { icon: <Icon.Door />, title: 'Exterior Doors', desc: 'Durable exterior door solutions for residential, commercial, and industrial applications.' },
  { icon: <Icon.Door />, title: 'Commercial Doors', desc: 'Heavy-duty commercial-grade doors for high-traffic facilities, offices, and institutions.' },
  { icon: <Icon.Door />, title: 'Fire-Rated Doors', desc: 'Certified fire-rated door assemblies meeting UL standards for code compliance.' },
  { icon: <Icon.Door />, title: 'Fiberglass Doors', desc: 'Energy-efficient fiberglass doors with premium finishes and superior insulation.' },
  { icon: <Icon.Door />, title: 'Steel Doors', desc: 'High-security steel door systems for commercial, industrial, and institutional use.' },
]

const MATERIALS = [
  'Drywall', 'Roofing', 'Flooring', 'Windows', 'Insulation',
  'Concrete Products', 'Structural Steel', 'Masonry', 'Cabinets',
  'Electrical Supplies', 'Plumbing Supplies', 'HVAC Equipment',
  'Fasteners', 'Adhesives', 'Sealants', 'Rebar & Mesh',
]

const SERVICES = [
  { icon: <Icon.Source />,  title: 'Material Sourcing',        desc: 'We leverage our supplier network to locate the right materials for your project at the right price.' },
  { icon: <Icon.Price />,   title: 'Competitive Pricing',      desc: 'Volume relationships with trusted manufacturers allow us to offer pricing that independent buyers can\'t match.' },
  { icon: <Icon.Procure />, title: 'Procurement Support',      desc: 'End-to-end procurement coordination from quote to delivery — we manage the complexity so you don\'t have to.' },
  { icon: <Icon.Gov />,     title: 'Government Procurement',   desc: 'LSBE-certified and experienced with public-sector purchasing requirements, vendor forms, and compliance docs.' },
  { icon: <Icon.Truck />,   title: 'Delivery Coordination',    desc: 'Coordinated delivery through supplier partner networks — job-site, warehouse, or palletized freight.' },
  { icon: <Icon.Network />, title: 'Supplier Coordination',    desc: 'We manage supplier relationships, compare pricing, and handle order coordination on your behalf.' },
]

const WHY = [
  { n: '01', title: 'Trusted Supplier Network', body: 'We maintain established relationships with manufacturers and distributors across the country, giving our clients access to materials that aren\'t available through retail channels.' },
  { n: '02', title: 'Competitive Pricing at Scale', body: 'Our volume relationships translate into real savings for contractors, developers, and institutions — whether sourcing one door or ten thousand board feet of lumber.' },
  { n: '03', title: 'LSBE Certified', body: 'Our Local Small Business Enterprise certification makes IDEG Distribution a qualified partner for government, school, hospital, and public-sector procurement requirements.' },
  { n: '04', title: 'Full-Service Coordination', body: 'From the first quote request to final delivery coordination, we handle the sourcing, logistics, and supplier management — so your team stays focused on the project.' },
]

const INDUSTRIES = [
  { icon: <Icon.Building />, label: 'General Contractors' },
  { icon: <Icon.Building />, label: 'Builders' },
  { icon: <Icon.Building />, label: 'Developers' },
  { icon: <Icon.Building />, label: 'Architects' },
  { icon: <Icon.Gov />,      label: 'Government Agencies' },
  { icon: <Icon.Building />, label: 'Schools' },
  { icon: <Icon.Building />, label: 'Hospitals' },
  { icon: <Icon.Building />, label: 'Property Managers' },
  { icon: <Icon.Building />, label: 'Commercial Clients' },
  { icon: <Icon.Building />, label: 'Industrial Clients' },
]

/* ── Fade-in wrapper ─────────────────────────────────── */
function FadeUp({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`fade-up${inView ? ' in-view' : ''} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              LSBE Certified · Los Angeles, CA · Construction Material Sourcing
            </div>
            <h1>
              Strategic Material<br />
              Sourcing for <em>Commercial</em><br />
              Construction.
            </h1>
            <p className="hero-sub">
              IDEG Distribution connects contractors, developers, architects, and government
              agencies with premium construction materials — doors, lumber, plywood, and more —
              through our trusted supplier network.
            </p>
            <div className="hero-actions">
              <Link to="/quote" className="btn btn-amber btn--xl">Request a Quote</Link>
              <Link to="/products" className="btn btn-outline-white btn--xl">View Products</Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-value">500+</div>
                <div className="hero-stat-label">Products Sourced</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">LSBE</div>
                <div className="hero-stat-label">Certified Supplier</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">Gov</div>
                <div className="hero-stat-label">Procurement Ready</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">B2B</div>
                <div className="hero-stat-label">Commercial Focus</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <Icon.ChevDown />
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <div className="trust-bar">
        <div className="container">
          <div className="trust-bar-inner">
            <div className="trust-item">
              <Icon.Shield />
              <span>LSBE Certified Supplier</span>
            </div>
            <div className="trust-divider" />
            <div className="trust-item">
              <Icon.Gov />
              <span>Government Procurement</span>
            </div>
            <div className="trust-divider" />
            <div className="trust-item">
              <Icon.Network />
              <span>National Supplier Network</span>
            </div>
            <div className="trust-divider" />
            <div className="trust-item">
              <Icon.Truck />
              <span>Delivery Coordination</span>
            </div>
            <div className="trust-divider" />
            <div className="trust-item">
              <Icon.Building />
              <span>Los Angeles, California</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== DOORS — FEATURED CATEGORY ===== */}
      <section className="section doors-section">
        <div className="container">
          <div className="doors-header">
            <div>
              <span className="doors-label">Featured Specialty</span>
              <h2>Doors &amp; Hardware</h2>
            </div>
            <p>
              Our strongest product category. We source premium interior, exterior,
              commercial, fire-rated, fiberglass, steel, and custom door systems for
              projects of every scale.
            </p>
          </div>

          <div className="door-types-grid">
            {DOOR_TYPES.map((d, i) => (
              <FadeUp key={d.title} delay={i * 0.07} className="door-type-card">
                <div className="door-type-icon">{d.icon}</div>
                <h4>{d.title}</h4>
                <p>{d.desc}</p>
              </FadeUp>
            ))}
          </div>

          <div className="door-featured-row" style={{ marginTop: 4 }}>
            <FadeUp className="door-featured-card">
              <div className="door-featured-card-inner">
                <div className="door-type-icon" style={{ marginBottom: 20 }}><Icon.Door /></div>
                <h4>Door Hardware &amp; Accessories</h4>
                <p>
                  Hinges, handles, locksets, closers, thresholds, weatherstripping,
                  and all hardware components for complete door system installations.
                  Commercial and residential grades available.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.1} className="door-featured-card door-featured-card-accent">
              <div className="door-featured-card-inner">
                <div className="door-type-icon" style={{ marginBottom: 20, background: 'rgba(255,255,255,.2)' }}><Icon.Source /></div>
                <h4>Custom Door Sourcing</h4>
                <p>
                  Need a non-standard size, specialty finish, or custom specification?
                  We coordinate custom door manufacturing and sourcing through our
                  supplier network — contact us with your project requirements.
                </p>
                <Link to="/quote" className="btn btn-white" style={{ marginTop: 24 }}>
                  Get a Custom Quote <Icon.Arrow />
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ===== LUMBER & WOOD ===== */}
      <section className="section section--gray">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Also Our Specialty</span>
            <h2>Lumber &amp; Wood Products</h2>
            <p>
              Premium lumber and engineered wood products for construction, framing,
              and commercial applications — sourced through established supplier relationships.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, marginBottom: 4 }}>
            {[
              { icon: <Icon.Lumber />,  title: 'Framing Lumber', desc: 'Structural lumber for residential and commercial framing. Standard dimensions and custom lengths available.' },
              { icon: <Icon.Hardwood />,title: 'Hardwood', desc: 'Premium hardwood species for flooring, cabinetry, millwork, and specialty construction applications.' },
              { icon: <Icon.Lumber />,  title: 'Plywood & Panels', desc: 'CDX, OSB, ACX, and specialty plywood panels for structural sheathing, roofing, and finish applications.' },
              { icon: <Icon.Lumber />,  title: 'Engineered Wood', desc: 'LVL beams, I-joists, glulam, and other engineered wood products for structural and architectural use.' },
              { icon: <Icon.Lumber />,  title: 'Treated Lumber', desc: 'Pressure-treated lumber for decks, foundations, and exterior applications requiring moisture resistance.' },
              { icon: <Icon.Lumber />,  title: 'Finish Boards', desc: 'Trim, boards, fascia, and finish lumber for interior and exterior detail work.' },
            ].map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.06} className="door-type-card">
                <div className="door-type-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MATERIALS WE SOURCE ===== */}
      <section className="section materials-section">
        <div className="container">
          <FadeUp className="section-header--center section-header" style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
            <span className="section-label">Full Scope Sourcing</span>
            <h2>We Also Source</h2>
            <p>
              Beyond our specialty categories, IDEG Distribution can source virtually any
              construction material through our supplier network. Submit a quote request
              and we will find it.
            </p>
          </FadeUp>
          <div className="materials-grid">
            {MATERIALS.map((m, i) => (
              <FadeUp key={m} delay={i * 0.04} className="material-chip">
                <span className="material-chip-dot" />
                <span>{m}</span>
              </FadeUp>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/products" className="btn btn-dark btn--lg">
              View All Products &amp; Materials <Icon.Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="section section--dark">
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-label section-label--light">What We Do</span>
              <h2>Full-Service Material Procurement</h2>
              <p>
                We are not a retail store and we do not warehouse products. We are a
                sourcing and procurement partner — leveraging supplier relationships to
                get you the materials you need, at competitive pricing.
              </p>
            </div>
          </FadeUp>
          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <FadeUp key={s.title} delay={i * 0.08} className="service-card">
                <div className="service-icon">{s.icon}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY IDEG ===== */}
      <section className="section section--off">
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-label">Why IDEG</span>
              <h2>The IDEG Difference</h2>
              <p>
                We combine supplier relationships, procurement expertise, and LSBE
                certification to deliver materials and service that commodity suppliers
                simply cannot match.
              </p>
            </div>
          </FadeUp>
          <div className="why-grid">
            {WHY.map((w, i) => (
              <FadeUp key={w.n} delay={i * 0.1} className="why-card">
                <div className="why-number">{w.n}</div>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ===== INDUSTRIES ===== */}
      <section className="section section--dark">
        <div className="container">
          <FadeUp>
            <div className="section-header--center section-header" style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
              <span className="section-label section-label--light">Who We Serve</span>
              <h2>Built for Construction Professionals</h2>
              <p>
                From small contractors to government agencies, IDEG Distribution
                supports every type of commercial buyer in the construction industry.
              </p>
            </div>
          </FadeUp>
          <div className="industries-grid">
            {INDUSTRIES.map((ind, i) => (
              <FadeUp key={ind.label} delay={i * 0.05} className="industry-card">
                <div className="industry-icon">{ind.icon}</div>
                <span>{ind.label}</span>
              </FadeUp>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/industries" className="btn btn-outline-white btn--lg">
              Learn More About Who We Serve <Icon.Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== LSBE / GOVERNMENT ===== */}
      <section className="section section--charcoal">
        <div className="container">
          <div className="lsbe-block">
            <FadeUp>
              <div>
                <span className="lsbe-badge-large">
                  <Icon.Shield />
                  LSBE Certified
                </span>
                <h2 style={{ color: 'var(--white)', marginBottom: 20 }}>
                  Qualified for Government &amp; Public-Sector Procurement
                </h2>
                <p style={{ color: 'rgba(255,255,255,.55)', fontSize: 'var(--fs-lg)', marginBottom: 0, lineHeight: 1.75 }}>
                  IDEG Distribution holds an LSBE (Local Small Business Enterprise) certification,
                  making us a qualified supplier for government, school, hospital, and
                  other public-sector procurement requirements.
                </p>
                <div className="lsbe-points">
                  {[
                    { title: 'Vendor Compliance Ready', desc: 'W-9, seller\'s permit, vendor forms, and all required compliance documents available upon request.' },
                    { title: 'Public Sector Procurement', desc: 'Experienced with government purchasing processes and bid requirements at local and state levels.' },
                    { title: 'Certified Small Business', desc: 'LSBE certification supports your diversity and local business procurement requirements.' },
                    { title: 'Institutional Experience', desc: 'Serving schools, hospitals, government facilities, and other institutional construction projects.' },
                  ].map(pt => (
                    <div key={pt.title} className="lsbe-point">
                      <div className="lsbe-point-icon"><Icon.Check /></div>
                      <div>
                        <strong>{pt.title}</strong>
                        <span>{pt.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/government" className="btn btn-amber btn--lg">
                  Government Procurement Info <Icon.Arrow />
                </Link>
              </div>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="lsbe-cert-card">
                <div className="lsbe-cert-icon">
                  <Icon.Shield />
                </div>
                <h3>Local Small Business Enterprise</h3>
                <p>
                  IDEG Distribution is an LSBE-certified construction material
                  sourcing and procurement company headquartered in Los Angeles,
                  California — qualified for government and public-sector contracts.
                </p>
                <div style={{ height: 1, background: 'rgba(255,255,255,.06)', margin: '28px 0' }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left', position: 'relative' }}>
                  {['W-9 Available on Request', 'Seller\'s Permit on File', 'Vendor Forms Available', 'Compliance Docs Ready'].map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ color: 'var(--amber)', flexShrink: 0 }}><Icon.Check /></span>
                      <span style={{ color: 'rgba(255,255,255,.6)', fontSize: 'var(--fs-sm)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ===== QUOTE CTA ===== */}
      <section className="quote-strip">
        <div className="container">
          <div className="quote-strip-inner">
            <FadeUp>
              <div>
                <h2>Ready to Source Materials?</h2>
                <p>
                  Tell us what you need and where it needs to go. Our team will review
                  your request and provide competitive pricing based on availability,
                  quantity, and delivery requirements — typically within 1–2 business days.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
                <Link to="/quote" className="btn btn-amber btn--xl">Request a Quote</Link>
                <Link to="/contact" className="btn btn-outline-white btn--lg">
                  Contact Our Team
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  )
}
