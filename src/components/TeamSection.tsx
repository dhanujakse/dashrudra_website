import { SITE_CONFIG } from '../data/siteConfig';
import './TeamSection.css';

const TEAM_SLOTS = [
  { id: 'founder-slot', roleLabel: 'Founder profile — coming soon' },
  { id: 'team-slot', roleLabel: 'Engineering & operations — coming soon' },
];

export function TeamSection() {
  if (!SITE_CONFIG.showTeamPlaceholders) {
    return null;
  }

  return (
    <section id="team" className="team" aria-label="Founder and team placeholder">
      <div className="container team__layout">
        <div className="team__intro">
          <h2 className="team__heading">The people behind DashRudhra</h2>
          <p className="team__note">
            Verified founder and team profiles with real photography will be published here once
            finalized.
          </p>
        </div>

        <div className="team__slots">
          {TEAM_SLOTS.map((slot) => (
            <div key={slot.id} className="team__slot">
              <div className="team__frame" aria-hidden="true">
                <div className="team__frame-inner">
                  <span className="team__frame-mark" />
                </div>
              </div>
              <p className="team__slot-label">{slot.roleLabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
