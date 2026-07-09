import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="header-logo" style={{ marginBottom: 0 }}>
              <span className="logo-main">IDEG</span>
              <span className="logo-sep" />
              <span className="logo-sub">Distribution</span>
            </Link>
            <p>
              Construction material sourcing and procurement for contractors,
              developers, government agencies, and commercial clients across
              Los Angeles and beyond.
            </p>
            <span className="footer-lsbe-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              LSBE Certified
            </span>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/products">Products</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/government">Government</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* Products */}
          <div className="footer-col">
            <h4>Products</h4>
            <Link to="/products">Doors &amp; Hardware</Link>
            <Link to="/products">Lumber &amp; Wood</Link>
            <Link to="/products">Plywood &amp; Panels</Link>
            <Link to="/products">Construction Materials</Link>
            <Link to="/products">View All Products</Link>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <a href="mailto:sales@idegdistribution.com">sales@idegdistribution.com</a>
            <span className="footer-info">Los Angeles, California</span>
            <span className="footer-info">LSBE Certified Supplier</span>
            <span className="footer-info">Government &amp; Commercial</span>
            <Link to="/quote" className="btn btn-amber" style={{ marginTop: 16, justifyContent: 'center' }}>
              Request a Quote
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} IDEG Distribution. All rights reserved.</p>
          <p>Los Angeles, CA &nbsp;·&nbsp; Construction Material Sourcing &amp; Procurement &nbsp;·&nbsp; LSBE Certified</p>
        </div>
      </div>
    </footer>
  )
}
