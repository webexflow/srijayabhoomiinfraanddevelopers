import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import brandLogo from '../../assets/brand/sri-jaya-bhoomi-logo-wide.png';
import { siteConfig } from '../../config/site';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          to="/"
          className="brand-plaque"
          aria-label="Sri Jaya Bhoomi Infra Developers home"
        >
          <img
            src={brandLogo}
            alt=""
            className="brand-plaque__img"
          />
        </Link>

        <nav className="primary-nav" aria-label="Primary navigation">
          {siteConfig.navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `primary-nav__link${isActive ? ' primary-nav__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to={siteConfig.headerCta.to}
          className="btn btn--outline-gold site-header__cta"
        >
          {siteConfig.headerCta.label}
        </Link>

        <button
          ref={toggleBtnRef}
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="material-icon" aria-hidden="true">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <ul className="mobile-nav__list">
            {siteConfig.navLinks.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `mobile-nav__link${isActive ? ' mobile-nav__link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mobile-nav__cta-wrap">
            <Link
              to={siteConfig.headerCta.to}
              onClick={() => setMenuOpen(false)}
              className="btn btn--outline-gold"
            >
              {siteConfig.headerCta.label}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
