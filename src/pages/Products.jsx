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
const IconDoor  = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 3h18v18H3zM14 12h.01"/></svg>
const IconLumber= () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="2" y="6" width="20" height="5" rx="1"/><rect x="2" y="13" width="20" height="5" rx="1"/></svg>
const IconGrid  = () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
const IconSearch= () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>

const DOORS = [
  { title: 'Interior Doors', desc: 'Residential and commercial interior door systems. Pre-hung and slab options, standard and custom dimensions.' },
  { title: 'Exterior Doors', desc: 'Durable exterior door solutions engineered for weather resistance and security across residential and commercial applications.' },
  { title: 'Commercial Doors', desc: 'Heavy-duty commercial-grade doors for high-traffic offices, schools, hospitals, and institutional facilities.' },
  { title: 'Fire-Rated Doors', desc: 'UL-certified fire-rated door assemblies meeting local and national code requirements. Available in multiple ratings.' },
  { title: 'Fiberglass Doors', desc: 'Energy-efficient fiberglass doors with premium wood-grain finishes. Excellent insulation and long-term durability.' },
  { title: 'Steel Doors', desc: 'High-security steel door systems for commercial, industrial, warehouse, and institutional applications.' },
  { title: 'Custom Doors', desc: 'Non-standard sizes, specialty finishes, custom configurations — we source to your exact specification.' },
  { title: 'Door Hardware', desc: 'Hinges, locksets, closers, handles, thresholds, weatherstripping, and all accessory components.' },
  { title: 'Door Frames & Jambs', desc: 'Metal and wood door frames, split and knock-down jambs for new construction and retrofit installations.' },
]

const LUMBER = [
  { title: 'Framing Lumber', desc: 'Structural lumber for residential and commercial framing. Standard dimensions, custom lengths and grades available.' },
  { title: 'Hardwood', desc: 'Premium hardwood species — oak, maple, walnut, ash — for flooring, cabinetry, millwork, and architectural applications.' },
  { title: 'Plywood', desc: 'CDX, ACX, OSB, and specialty plywood panels for structural sheathing, roofing, and finish work.' },
  { title: 'Engineered Wood', desc: 'LVL beams, I-joists, glulam, and other engineered products for structural and architectural applications.' },
  { title: 'Treated Lumber', desc: 'Pressure-treated lumber for decks, ground contact, foundations, and exterior applications requiring moisture resistance.' },
  { title: 'Finish Boards', desc: 'Trim boards, fascia, moulding, and finish lumber for interior and exterior detail and millwork.' },
]

const OTHER_MATERIALS = [
  { title: 'Drywall', desc: 'Standard, moisture-resistant, fire-rated, and specialty gypsum board products.' },
  { title: 'Roofing', desc: 'Shingles, tiles, metal roofing, underlayment, and roofing accessory materials.' },
  { title: 'Flooring', desc: 'Hardwood, LVT, tile, concrete, and other commercial and residential flooring.' },
  { title: 'Windows', desc: 'Aluminum, vinyl, and wood window systems for residential and commercial projects.' },
  { title: 'Insulation', desc: 'Batt, roll, rigid board, and spray foam insulation for thermal and acoustic performance.' },
  { title: 'Concrete Products', desc: 'Premix concrete, block, CMU, pavers, and specialty concrete materials.' },
  { title: 'Structural Steel', desc: 'Beams, columns, angles, plates, and structural steel components.' },
  { title: 'Masonry', desc: 'Brick, block, stone, mortar, and masonry accessory products.' },
  { title: 'Cabinets', desc: 'Commercial and residential cabinet systems for kitchens, baths, and built-ins.' },
  { title: 'Electrical Supplies', desc: 'Conduit, wire, panels, switches, and electrical supply materials.' },
  { title: 'Plumbing Supplies', desc: 'Pipe, fittings, fixtures, valves, and plumbing material supply.' },
  { title: 'HVAC Equipment', desc: 'Ductwork, equipment, grilles, and HVAC supply materials for commercial and residential systems.' },
  { title: 'Fasteners', desc: 'Screws, bolts, nails, anchors, and specialty fasteners in bulk quantities.' },
  { title: 'Adhesives & Sealants', desc: 'Construction adhesives, sealants, caulks, and bonding materials.' },
  { title: 'Rebar & Wire Mesh', desc: 'Deformed rebar, welded wire mesh, and concrete reinforcement materials.' },
  { title: 'Waterproofing', desc: 'Membranes, coatings, and waterproofing systems for below-grade and exposed applications.' },
]

export default function Products() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="section-label section-label--light">Product Catalog</span>
          <h1>Construction Materials<br />Sourced to Specification.</h1>
          <p>
            Doors, lumber, plywood, hardwood, and virtually any construction material —
            sourced through our supplier network at competitive pricing.
          </p>
        </div>
      </section>

      {/* Doors */}
      <section className="section">
        <div className="container">
          <div className="product-category-header">
            <IconDoor />
            <div>
              <span className="section-label" style={{ marginBottom: 4 }}>Specialty Category</span>
              <h2>Doors &amp; Hardware</h2>
            </div>
          </div>
          <p style={{ fontSize: 'var(--fs-lg)', color: 'var(--gray-500)', marginBottom: 40, maxWidth: 680 }}>
            Our strongest and most requested product category. We source premium door
            systems and hardware for residential, commercial, and institutional applications.
          </p>
          <div className="products-card-grid">
            {DOORS.map((d, i) => (
              <FadeUp key={d.title} delay={i * 0.05} className="product-card-item">
                <h4>{d.title}</h4>
                <p>{d.desc}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Lumber */}
      <section className="section section--gray">
        <div className="container">
          <div className="product-category-header">
            <IconLumber />
            <div>
              <span className="section-label" style={{ marginBottom: 4 }}>Specialty Category</span>
              <h2>Lumber &amp; Wood Products</h2>
            </div>
          </div>
          <p style={{ fontSize: 'var(--fs-lg)', color: 'var(--gray-500)', marginBottom: 40, maxWidth: 680 }}>
            Premium lumber and engineered wood products for framing, finish, and specialty
            construction applications — sourced through established supplier partnerships.
          </p>
          <div className="products-card-grid">
            {LUMBER.map((l, i) => (
              <FadeUp key={l.title} delay={i * 0.06} className="product-card-item">
                <h4>{l.title}</h4>
                <p>{l.desc}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Other materials */}
      <section className="section">
        <div className="container">
          <div className="product-category-header">
            <IconGrid />
            <div>
              <span className="section-label" style={{ marginBottom: 4 }}>Full Sourcing Network</span>
              <h2>All Other Construction Materials</h2>
            </div>
          </div>
          <p style={{ fontSize: 'var(--fs-lg)', color: 'var(--gray-500)', marginBottom: 40, maxWidth: 680 }}>
            Beyond our specialty categories, IDEG Distribution can source virtually any
            construction material through our supplier network. If it's not listed below,
            submit a sourcing request and we'll find it.
          </p>
          <div className="products-card-grid">
            {OTHER_MATERIALS.map((m, i) => (
              <FadeUp key={m.title} delay={i * 0.04} className="product-card-item">
                <h4>{m.title}</h4>
                <p>{m.desc}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Sourcing CTA */}
      <section className="section section--dark">
        <div className="container">
          <FadeUp>
            <div className="sourcing-banner">
              <div className="sourcing-banner-text">
                <h2>Need Something Not Listed?</h2>
                <p>
                  Submit a sourcing request and our team will research availability,
                  pricing, and delivery options through our supplier network — at no
                  obligation to you.
                </p>
              </div>
              <div className="sourcing-banner-action">
                <Link to="/quote" className="btn btn-amber btn--xl">
                  Submit a Sourcing Request <IconArrow />
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
