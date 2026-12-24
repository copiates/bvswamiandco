import { team } from '../content/team';
import { PageHero } from '../components/PageHero';

export function AboutPage() {
  return (
    <>
      <PageHero
        title="Our Team"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />
      <section className="section">
        <div className="container team-list">
          {team.map((member) => (
            <article key={member.name} className="team-entry">
              <h2>{member.name}</h2>
              <p>{member.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
