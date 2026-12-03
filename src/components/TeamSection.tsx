import { Linkedin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import './TeamSection.css';

export function TeamSection() {
  if (!SITE_CONFIG.showTeamSection) {
    return null;
  }

  return (
    <section id="team" className="team" aria-label="DashRudhra leadership">
      <div className="container">
        <div className="team__header">
          <h2 className="team__heading">The leadership behind DashRudhra</h2>
          <p className="team__note">
            Reach out directly to discuss your operational challenges or technical requirements.
          </p>
        </div>

        <div className="team__grid">
          {SITE_CONFIG.founders.map((founder) => (
            <article key={founder.id} className="founder-card">
              <div className="founder-card__photo-wrap">
                <img
                  src={founder.photoSrc}
                  alt={`${founder.name}, ${founder.role} at DashRudhra`}
                  className="founder-card__photo"
                  style={{ objectPosition: founder.photoPosition }}
                  loading="lazy"
                />
              </div>

              <div className="founder-card__body">
                <div className="founder-card__head">
                  <h3 className="founder-card__name">{founder.name}</h3>
                  <span className="founder-card__role">{founder.role}</span>
                </div>

                <div className="founder-card__links">
                  <a href={founder.phoneHref} className="founder-card__link">
                    <Phone size={15} aria-hidden="true" />
                    <span>{founder.phoneDisplay}</span>
                  </a>
                  <a
                    href={founder.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="founder-card__link"
                  >
                    <Linkedin size={15} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
