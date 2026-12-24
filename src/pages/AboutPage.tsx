import { team } from '../content/team';
import { site } from '../content/site';
import { CheckIcon, UsersIcon } from '../components/Icons';
import { ContactCta, PageHero } from '../components/PageHero';

const initials = (name: string) =>
  name
    .replace(/^CA\.\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

const strengths = [
  'Statutory, internal, concurrent and tax audits',
  'Management consultancy and project finance',
  'Tax planning, return filing and representation',
  'Registrations, filings and secretarial support',
];

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A team of experienced chartered accountants"
        description="Founded in 2000, B.V. Swami & Co. brings together distinguished chartered accountants, corporate financial advisors and tax consultants in Bengaluru."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      >
        <div className="page-hero__facts">
          <span>
            <CheckIcon width={16} height={16} /> Established {site.established}
          </span>
          <span>
            <UsersIcon width={16} height={16} /> {team.length} partners &amp; team
            members
          </span>
          <span>
            <CheckIcon width={16} height={16} /> Based in Indiranagar, Bengaluru
          </span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="about-intro">
            <div>
              <p className="eyebrow eyebrow--blue">Our firm</p>
              <h2>Professional advice, practical solutions</h2>
              <p>
                B.V. Swami &amp; Co. is a professionally managed chartered
                accountancy firm rendering comprehensive professional services
                including audit, management consultancy, tax consultancy,
                accounting services, manpower management and secretarial
                services.
              </p>
              <p>
                Our partners combine specialised skills with regular interaction
                with industry and other professionals, enabling the firm to keep
                pace with contemporary developments and meet the needs of its
                clients.
              </p>
            </div>
            <ul className="check-list">
              {strengths.map((item) => (
                <li key={item}>
                  <span className="check-list__icon">
                    <CheckIcon width={15} height={15} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow eyebrow--blue">Our people</p>
              <h2>Our Team</h2>
            </div>
            <p className="section-head__desc">
              Meet the partners who lead our practice across audit, taxation,
              project finance and advisory.
            </p>
          </div>

          <div className="team-grid">
            {team.map((member) => (
              <article key={member.name} className="team-card">
                <div className="team-card__head">
                  <span className="team-card__avatar" aria-hidden="true">
                    {initials(member.name)}
                  </span>
                  <div>
                    <h3>{member.name}</h3>
                    <p className="team-card__credentials">{member.credentials}</p>
                  </div>
                </div>
                <p className="team-card__bio">{member.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCta
        title="Looking for a chartered accountant in Bengaluru?"
        text="Speak directly with our team about audits, taxation, registrations or project finance."
        message="Hello B.V. Swami & Co., I would like to speak with your team."
      />
    </>
  );
}
