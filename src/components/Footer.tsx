import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import './Footer.css';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const linkedInItem = SITE_CONFIG.socialLinks.find((item) => item.label === 'LinkedIn');
  const otherSocials = SITE_CONFIG.socialLinks.filter((item) => item.label !== 'LinkedIn');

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
            <img
              src="/logo.png"
              alt="DashRudhra"
              className="footer__logo"
              width={40}
              height={40}
              draggable={false}
            />
            <span className="footer__wordmark">{SITE_CONFIG.companyName}</span>
          </Link>
          <p className="footer__desc">
            Practical AI and business automation built around real small-business operations.
          </p>

          {linkedInItem?.href && (
            <a
              href={linkedInItem.href}
              target="_blank"
              rel="noreferrer"
              className="footer__social-pill"
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>Follow DashRudhra on LinkedIn</span>
            </a>
          )}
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
            {SITE_CONFIG.contact.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className="footer__link">
                  {phone.display} · {phone.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${SITE_CONFIG.contact.verifiedEmail}`} className="footer__link">
                {SITE_CONFIG.contact.verifiedEmail}
              </a>
            </li>
            {otherSocials.map((social) => (
              <li key={social.label}>
                <span className="footer__placeholder">{social.label} — coming soon</span>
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
