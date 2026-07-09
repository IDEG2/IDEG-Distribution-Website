import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/',            label: 'Home' },
  { to: '/about',       label: 'About' },
  { to: '/products',    label: 'Products' },
  { to: '/industries',  label: 'Industries' },
  { to: '/government',  label: 'Government' },
  { to: '/contact',     label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : 'transparent'}`}>
        <div className="container">
          <div className="header-inner">
            <Link to="/" className="header-logo" onClick={closeMenu}>
              <span className="logo-main">IDEG</span>
              <span className="logo-sep" />
              <span className="logo-sub">Distribution</span>
            </Link>

            <nav className="header-nav">
              {NAV_ITEMS.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            <div className="header-cta">
              <Link to="/quote" className="btn btn-amber">
                Request a Quote
              </Link>
            </div>

            <button
              className={`hamburger${menuOpen ? ' open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {NAV_ITEMS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className="mobile-nav-link"
            onClick={closeMenu}
          >
            {label}
          </NavLink>
        ))}
        <Link to="/quote" className="btn btn-amber mobile-nav-cta" onClick={closeMenu}>
          Request a Quote
        </Link>
      </div>
    </>
  )
}
