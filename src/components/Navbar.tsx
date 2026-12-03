import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG, type NavItem } from '../data/siteConfig';
import './Navbar.css';

const SECTION_MAP: { sectionId: string; navId: string }[] = [
  { sectionId: 'home', navId: 'home' },
  { sectionId: 'workflow-story', navId: 'home' },
  { sectionId: 'impact-curves', navId: 'home' },
  { sectionId: 'about', navId: 'about' },
  { sectionId: 'what-we-do', navId: 'what-we-do' },
  { sectionId: 'work', navId: 'work' },
  { sectionId: 'how-we-work', navId: 'work' },
  { sectionId: 'team', navId: 'work' },
  { sectionId: 'contact', navId: 'contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === '/contact') {
      setActiveSection('contact');
      return;
    }

    let rafId = 0;

    const updateActiveFromScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 18);

      const probeY = 135;
      let current = 'home';

      for (const entry of SECTION_MAP) {
        const el = document.getElementById(entry.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = entry.navId;
        }
      }

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveFromScroll);
      }
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [location.pathname]);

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
      setActiveSection('home');
      if (location.pathname !== '/') {
        navigate('/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActiveSection(item.id);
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
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${menuOpen ? 'navbar--menu-open' : ''}`}>
        <div className="container navbar__inner">
          <Link
            to="/"
            className="navbar__brand"
            aria-label="DashRudhra Home"
            onClick={() => {
              setActiveSection('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img
              src="/logo.png"
              alt="DashRudhra"
              className="navbar__logo-img"
              width={38}
              height={38}
              draggable={false}
            />
            <span className="navbar__wordmark">DashRudhra</span>
          </Link>

          <nav className="navbar__desktop" aria-label="Primary navigation">
            <ul className="navbar__list">
              {SITE_CONFIG.navItems.map((item) => {
                const isActive =
                  location.pathname === '/contact'
                    ? item.route === '/contact'
                    : activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      className={`navbar__link ${isActive ? 'is-active' : ''}`}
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
      </header>

      <div
        id="mobile-nav-drawer"
        className={`navbar__mobile ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="navbar__mobile-inner container">
          <ul className="navbar__mobile-list">
            {SITE_CONFIG.navItems.map((item, idx) => {
              const isActive =
                location.pathname === '/contact'
                  ? item.route === '/contact'
                  : activeSection === item.id;
              return (
                <li
                  key={item.id}
                  className="navbar__mobile-item"
                  style={{ transitionDelay: `${idx * 45}ms` }}
                >
                  <button
                    type="button"
                    className={`navbar__mobile-link ${isActive ? 'is-active' : ''}`}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => handleNavClick(item)}
                  >
                    <span>{item.label}</span>
                    <span className="navbar__mobile-dot" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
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
    </>
  );
}
