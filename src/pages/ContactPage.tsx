import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { ContactForm } from '../components/ContactForm';
import './ContactPage.css';

export function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="contact-page">
      <div className="container">
        <div className="contact-page__back">
          <Link to="/" className="contact-page__back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="contact-page__grid">
          <div className="contact-page__intro">
            <h1 className="contact-page__heading">
              Tell us what is slowing your business down.
            </h1>
            <p className="contact-page__subtext">
              Whether you have a process that needs simplifying or an idea you want to bring to
              life, we&apos;d love to understand what you&apos;re working on.
            </p>

            <div className="contact-page__details">
              <div className="contact-page__detail-box">
                <h2 className="contact-page__detail-title">How we prepare for your enquiry</h2>
                <p className="contact-page__detail-copy">
                  Share how your team currently handles enquiries, orders, or daily handoffs. We
                  review every submission directly so our first conversation focuses on practical
                  solutions rather than generic sales scripts.
                </p>
              </div>

              <div className="contact-page__detail-box">
                <h2 className="contact-page__detail-title">Direct contact details</h2>
                <p className="contact-page__detail-meta">
                  <a href={`mailto:${SITE_CONFIG.contact.verifiedEmail}`}>
                    {SITE_CONFIG.contact.verifiedEmail}
                  </a>
                </p>
                {SITE_CONFIG.contact.phones.map((phone) => (
                  <p key={phone.href} className="contact-page__detail-meta">
                    <a href={phone.href}>{phone.display}</a> — {phone.label}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-page__form-panel">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
