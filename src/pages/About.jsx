import PageMeta from '../components/PageMeta';

const AWARDS = [
  {
    year: '2019',
    title: 'Drone Olympics Challenge',
    organisation: 'Ministry of Defence, India',
    placing: 'First Prize',
  },
  {
    year: '2019',
    title: 'Global UAV Challenge',
    organisation: 'Aero India Show',
    placing: 'Official Recognition',
  },
  {
    year: '2018',
    title: 'Business Pitching Competition',
    organisation: 'SMC – ISB, Hyderabad',
    placing: 'Second Position',
  },
  {
    year: '2018',
    title: 'IEEE International Makers Fair',
    organisation: 'IEEE',
    placing: 'Second Position',
  },
  {
    year: '2018',
    title: 'Crowdfunding Product Hunt',
    organisation: 'Catapooolt',
    placing: 'Second Position',
  },
  {
    year: '2017',
    title: 'National Level Innovation Competition',
    organisation: 'NIRD',
    placing: 'First Prize',
  },
];

const ORGANISATIONS = [
  {
    title: 'Defence & Research',
    items: ['DRDO', 'DRDL', 'BARC', 'ECIL', 'IIT Hyderabad', 'IIIT Hyderabad'],
  },
  {
    title: 'Industry & Technology',
    items: ['Airbus', 'TCS', 'Ananth Technologies', 'Unistring Tech Solutions'],
  },
  {
    title: 'Agriculture & Research',
    items: [
      'IFFCO',
      'Bayer',
      'Syngenta',
      'Coromandel',
      'ICRISAT',
      'Indian Institute of Rice Research',
      'PJTSAU',
    ],
  },
];

const FOUNDERS = [
  {
    name: 'Pradeep Palelli',
    role: 'Co-founder & CEO',
    image: '/assets/founder-pradeep.webp',
    alt: 'Pradeep Palelli, co-founder and CEO of THANOS Technologies',
    quote:
      'We started THANOS to build machines that do difficult work in Indian conditions — not to import them and put our name on the box.',
    video: 'https://www.youtube.com/watch?v=UglYVDCsEQQ',
  },
  {
    name: 'Prathyush Akepati',
    role: 'Co-founder & CTO',
    image: '/assets/founder-prathyush.webp',
    alt: 'Prathyush Akepati, co-founder and CTO of THANOS Technologies',
    quote:
      'Every platform we ship carries the same standard: it has to work when the conditions are worst and the operator is least experienced.',
    video: 'https://www.youtube.com/watch?v=EQSG8Feog4c',
  },
];

const MILESTONES = [
  {
    year: '2016',
    title: 'Founded in Hyderabad',
    detail:
      'THANOS Technologies established with a focus on indigenous unmanned aerial systems and in-house engineering and production.',
  },
  {
    year: '2017',
    title: 'National Level Innovation Competition, NIRD',
    detail: 'First Prize.',
  },
  {
    year: '2018',
    title: 'Industry and maker recognition',
    detail:
      'Second Position at SMC–ISB, IEEE International Makers Fair and Catapooolt Crowdfunding Product Hunt.',
  },
  {
    year: '2019',
    title: 'Defence and aerospace recognition',
    detail:
      'First Prize at the Drone Olympics Challenge, Ministry of Defence, India; Official Recognition at Global UAV Challenge, Aero India Show.',
  },
  {
    year: 'Present',
    title: 'Design, testing and production under one roof',
    detail:
      'Platforms across defence, agriculture, surveillance, logistics and custom applications, supported by ISO 9001:2015 processes and DGCA type-certified UAV capability.',
  },
];

const PRINCIPLES = [
  {
    title: 'Full-stack ownership',
    copy: 'Airframe, electronics, firmware, integration and testing are handled with direct engineering accountability.',
  },
  {
    title: 'Mission-first reliability',
    copy: 'Platforms are designed around operating conditions, payload duty and maintainability—not demonstration-only performance.',
  },
  {
    title: 'Built for Indian field conditions',
    copy: 'Design decisions account for heat, dust, terrain, operator workflows and service realities in deployment.',
  },
];

export default function About() {
  return (
    <>
      <PageMeta
        title="About Us | THANOS Technologies"
        description="THANOS Technologies is an Indian unmanned systems manufacturer in Hyderabad. In-house design, testing and production for defence, agriculture, surveillance and logistics."
      />

      <section className="catalog-hero about-hero">
        <div className="about-hero-inner">
          <p className="mono-label">About / THANOS Technologies</p>
          <h1>Indigenous aerospace engineering.</h1>
          <svg className="about-hero-curve" viewBox="0 0 1200 140" preserveAspectRatio="none" aria-hidden="true">
            <path d="M 40 120 C 260 24 940 24 1160 120" />
          </svg>
          <div className="about-hero-copy">
            <p>
              THANOS Technologies designs, tests and manufactures unmanned aircraft in-house —
              airframes, flight control, payloads and production under one roof in Hyderabad, India.
            </p>
            <p>
              Field-proven since 2016, our work is grounded in full-stack engineering: airframes,
              electronics, flight systems, payload integration, testing and production under one
              operating discipline.
            </p>
          </div>
          <div className="about-hero-meta">
            <span>Hyderabad, India</span>
            <span>Est. 2016</span>
            <span>ISO 9001:2015</span>
          </div>
        </div>
      </section>

      <section className="section light-surface credentials-ledger">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Credentials &amp; Compliance</p>
            <h2>Verified operating foundation.</h2>
          </div>
        </div>
        <div className="credentials-grid">
          <div className="credential">
            <span className="credential-value">Est. 2016</span>
            <span className="credential-label">Indigenous UAV R&amp;D and field deployment</span>
          </div>
          <div className="credential">
            <span className="credential-value">ISO 9001:2015</span>
            <span className="credential-label">Certified quality management</span>
          </div>
          <div className="credential">
            <span className="credential-value">DGCA Type Certified</span>
            <span className="credential-label">Regulatory-cleared aerial platform capability (SYENA-H10i)</span>
          </div>
          <div className="credential">
            <span className="credential-value">Hyderabad, India</span>
            <span className="credential-label">In-house design, integration, testing and manufacturing</span>
          </div>
        </div>
      </section>

      <section className="section light-surface facility-band">
        <div className="facility-layout">
          <figure className="facility-media">
            <img
              src="/assets/facility-pic-1.webp"
              alt="THANOS manufacturing and engineering facility in Hyderabad"
              loading="lazy"
            />
            <figcaption>
              <span>THANOS manufacturing and engineering facility</span>
              <span>IDA Jeedimetla, Hyderabad</span>
            </figcaption>
          </figure>
          <div className="facility-copy">
            <p className="mono-label">Facility</p>
            <h2>One facility, from prototype to production.</h2>
            <p>
              Our facility in IDA Jeedimetla, Hyderabad brings design, assembly, testing and quality
              control into a single operation.
            </p>
            <div className="facility-specs">
              <div>
                <span className="facility-spec-value">10,000 sq. ft.</span>
                <span className="facility-spec-label">Design, assembly and testing</span>
              </div>
              <div>
                <span className="facility-spec-value">Up to 3,000</span>
                <span className="facility-spec-label">Drones per year</span>
              </div>
              <div>
                <span className="facility-spec-value">ISO 9001:2015</span>
                <span className="facility-spec-label">Certified quality management</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-timeline">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Engineering Timeline</p>
            <h2>Built over a decade, not a launch cycle.</h2>
          </div>
          <p className="section-note">
            Milestones below reflect verified recognition and company information present in THANOS materials.
          </p>
        </div>
        <div className="timeline-ledger">
          {MILESTONES.map((item) => (
            <article className="timeline-row" key={item.year + item.title}>
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-body">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section light-surface recognition-ledger">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Recognition</p>
            <h2>Competitions and honours.</h2>
          </div>
          <p className="section-note">Results from national defence, innovation and startup competitions.</p>
        </div>
        <div className="compare-scroll">
          <table className="award-ledger">
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Award &amp; organisation</th>
                <th scope="col">Placing</th>
              </tr>
            </thead>
            <tbody>
              {AWARDS.map((award) => (
                <tr key={`${award.year}-${award.title}`}>
                  <td className="award-year">{award.year}</td>
                  <td className="award-cell">
                    <span className="award-title">{award.title}</span>
                    <span className="award-org">{award.organisation}</span>
                  </td>
                  <td>{award.placing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section about-organisations">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Organisations</p>
            <h2>Worked with across defence, industry and agriculture.</h2>
          </div>
          <p className="section-note">
            Organisations we have worked with across India’s defence laboratories, industrial leaders
            and agricultural research institutions.
          </p>
        </div>
        <div className="org-directory">
          {ORGANISATIONS.map((group) => (
            <article className="org-row" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="org-legal">
          All organization names and trademarks belong to their respective owners.
        </p>
      </section>

      <section className="section light-surface founder-section">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Founders</p>
            <h2>Led by the engineers who built it.</h2>
          </div>
          <p className="section-note">
            THANOS is run by its founders, not a distant management layer. Both remain directly
            involved in the platforms, the production line and the field support behind them.
          </p>
        </div>
        <div className="founder-list">
          {FOUNDERS.map((founder) => (
            <article className="founder-profile" key={founder.name}>
              <figure className="founder-media">
                <img src={founder.image} alt={founder.alt} loading="lazy" />
                <figcaption>
                  <strong>{founder.name}</strong>
                  <span>{founder.role}</span>
                </figcaption>
              </figure>
              <div className="founder-copy">
                <blockquote>{founder.quote}</blockquote>
                <a href={founder.video} rel="noopener noreferrer" target="_blank">
                  Watch founder interview
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section light-surface about-principles">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Engineering Principles</p>
            <h2>How the systems are built.</h2>
          </div>
        </div>
        <div className="principles-grid">
          {PRINCIPLES.map((item) => (
            <article className="principle" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section about-closing">
        <div className="about-closing-inner">
          <p className="mono-label">Work With THANOS</p>
          <h2>Discuss a platform, programme, or manufacturing requirement.</h2>
          <p>
            We work with defence, agricultural, enterprise and institutional teams on product
            procurement, custom UAV development and contract manufacturing.
          </p>
          <a className="btn btn-primary" href="/contact">
            Contact the team
          </a>
        </div>
      </section>
    </>
  );
}
