import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';
import './Footer.css';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLink = (id: string, route?: string) => {
    if (route === '/contact') {
      navigate('/contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (id === 'home') {
      if (location.pathname !== '/') navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }

    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand-col">
          <Link
            to="/"
            className="footer__brand"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span className="footer__logo-medallion">
              <img
                src="/logo.png"
                alt="DashRudhra"
                className="footer__logo"
                width={26}
                height={26}
                draggable={false}
              />
            </span>
            <span className="footer__wordmark">{SITE_CONFIG.companyName}</span>
          </Link>
          <p className="footer__desc">
            Practical AI and business automation built around real small-business operations.
          </p>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Navigation</h3>
          <ul className="footer__list">
            {SITE_CONFIG.navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="footer__nav-btn"
                  onClick={() => handleLink(item.id, item.route)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Contact &amp; Channels</h3>
          <ul className="footer__list">
            <li>
              {SITE_CONFIG.contact.verifiedEmail ? (
                <a href={`mailto:${SITE_CONFIG.contact.verifiedEmail}`} className="footer__link">
                  {SITE_CONFIG.contact.verifiedEmail}
                </a>
              ) : (
                <span className="footer__placeholder">{SITE_CONFIG.contact.emailPlaceholder}</span>
              )}
            </li>
            <li>
              {SITE_CONFIG.contact.verifiedPhone ? (
                <a href={`tel:${SITE_CONFIG.contact.verifiedPhone}`} className="footer__link">
                  {SITE_CONFIG.contact.verifiedPhone}
                </a>
              ) : (
                <span className="footer__placeholder">{SITE_CONFIG.contact.phonePlaceholder}</span>
              )}
            </li>
            {SITE_CONFIG.socialPlaceholders.map((social) => (
              <li key={social.label}>
                {social.href ? (
                  <a href={social.href} target="_blank" rel="noreferrer" className="footer__link">
                    {social.label}
                  </a>
                ) : (
                  <span className="footer__placeholder">{social.label} — coming soon</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__copy">
          &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.companyName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
