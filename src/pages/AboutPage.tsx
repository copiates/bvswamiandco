import { qualificationKey, team } from '../content/team';
import { PageHero } from '../components/PageHero';

export function AboutPage() {
  return (
    <>
      <PageHero
        title="Our Team"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />
      <section className="page-section">
        <div className="wrap">
          <p className="team-key">
            <strong>Key:</strong> {qualificationKey}
          </p>
          <div className="team-grid">
            {team.map((member) => (
              <article key={member.id} className="partner">
                <div className="partner-head">
                  <h2 className="partner-name">{member.name}</h2>
                  {member.qualifications.length > 0 && (
                    <ul className="partner-quals" aria-label="Qualifications">
                      {member.qualifications.map((qualification) => (
                        <li key={qualification} className="badge">
                          {qualification}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <p className="partner-qualified">
                  <strong>Qualified:</strong> {member.qualified}
                </p>
                <p className="partner-bio">{member.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
