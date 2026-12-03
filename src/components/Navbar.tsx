import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG, type NavItem } from '../data/siteConfig';
import './Navbar.css';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (item: NavItem) => {
    setMenuOpen(false);

    if (item.route === '/contact') {
      navigate('/contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (item.id === 'home') {
      if (location.pathname !== '/') {
        navigate('/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname !== '/') {
      navigate(`/#${item.id}`);
      return;
    }

    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link
          to="/"
          className="navbar__brand"
          aria-label="DashRudhra Home"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="navbar__logo-medallion">
            <img
              src="/logo.png"
              alt="DashRudhra"
              className="navbar__logo-img"
              width={26}
              height={26}
              draggable={false}
            />
          </span>
          <span className="navbar__wordmark">DashRudhra</span>
        </Link>

        <nav className="navbar__desktop" aria-label="Primary navigation">
          <ul className="navbar__list">
            {SITE_CONFIG.navItems.map((item) => {
              const isContactPage = item.route === '/contact' && location.pathname === '/contact';
              const isHashMatch = location.pathname === '/' && location.hash === `#${item.id}`;
              const isHome = item.id === 'home' && location.pathname === '/' && !location.hash;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`navbar__link ${isContactPage || isHashMatch || isHome ? 'is-active' : ''}`}
                    onClick={() => handleNavClick(item)}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
          <Link to="/contact" className="btn btn-primary navbar__cta">
            <span className="btn-pulse-dot" aria-hidden="true" />
            <span>Let&apos;s Talk</span>
          </Link>
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`navbar__mobile ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="navbar__mobile-inner container">
          <ul className="navbar__mobile-list">
            {SITE_CONFIG.navItems.map((item, idx) => (
              <li
                key={item.id}
                className="navbar__mobile-item"
                style={{ transitionDelay: `${idx * 45}ms` }}
              >
                <button
                  type="button"
                  className="navbar__mobile-link"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => handleNavClick(item)}
                >
                  <span>{item.label}</span>
                  <span className="navbar__mobile-dot" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <div className="navbar__mobile-foot">
            <p className="navbar__mobile-note">
              Practical automation and custom workflows for small businesses.
            </p>
            <Link
              to="/contact"
              className="btn btn-primary navbar__mobile-cta"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span className="btn-pulse-dot" aria-hidden="true" />
              <span>Let&apos;s Talk</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
