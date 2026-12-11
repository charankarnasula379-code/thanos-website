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

export default function About() {
  return (
    <>
      <PageMeta
        title="About Us | THANOS Technologies"
        description="THANOS Technologies is an Indian unmanned systems manufacturer in Hyderabad. In-house design, testing and production for defence, agriculture, surveillance and logistics."
      />

      <div className="about-v2">
        <header className="about-hero">
          <div className="about-hero-top">
            <span className="about-index">About / THANOS</span>
            <span className="about-index">Hyderabad, Telangana</span>
          </div>

          <div className="about-hero-main">
            <h1>Indigenous unmanned systems, engineered in Hyderabad.</h1>

            <div className="about-hero-aside">
              <p>
                THANOS Technologies designs, tests and manufactures unmanned aircraft in-house —
                airframes, flight control, payloads and production under one roof.
              </p>
              <dl className="about-hero-meta">
                <div>
                  <dt>Established</dt>
                  <dd>2016</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>Hyderabad, India</dd>
                </div>
                <div>
                  <dt>Scope</dt>
                  <dd>Design, testing, production</dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        <section className="about-story" aria-labelledby="about-story-title">
          <div className="about-story-rail">
            <span className="about-index">01 / Story</span>
            <span className="about-year">2016</span>
            <p className="about-rail-note">
              Founded in Hyderabad.
              <br />
              Engineering and production under one roof.
            </p>
          </div>

          <div className="about-story-body">
            <h2 id="about-story-title">Built from the airframe up.</h2>
            <p>
              THANOS is an Indian company developing advanced unmanned systems. The work
              started from a narrow problem: Indian operators needed unmanned aircraft that could
              handle local conditions, and imported platforms rarely fit the job. The company
              started by building its own airframes in Hyderabad and kept the engineering in-house
              as it grew.
            </p>
            <p>
              Today that covers airframe design, flight control, payload integration, testing and
              production. Our platforms serve agriculture, defence, surveillance, logistics and
              custom applications, with each system specified around the mission rather than adapted
              from a generic catalogue.
            </p>
            <p>
              The team stays deliberately close to the field. The engineers who design a platform
              also support it once it is in service, which keeps the feedback loop short and the next
              revision honest.
            </p>
          </div>

          <div className="about-vm">
            <article>
              <span className="about-index">Vision</span>
              <h3>Systems India can rely on.</h3>
              <p>
                An Indian unmanned-systems company that defence, industry and agriculture can depend
                on for machines designed here, built here and supported here.
              </p>
            </article>
            <article>
              <span className="about-index">Mission</span>
              <h3>Build, prove, stand behind.</h3>
              <p>
                Design and manufacture dependable unmanned aircraft in Hyderabad, prove them under
                real operating conditions, and support every unit in service with the engineers who
                built it.
              </p>
            </article>
          </div>
        </section>

        <section className="about-founders" aria-labelledby="about-founders-title">
          <div className="about-section-head">
            <span className="about-index">02 / Founders</span>
            <div>
              <h2 id="about-founders-title">Led by the engineers who built it.</h2>
              <p>
                THANOS is run by its founders, not a distant management layer. Both remain directly
                involved in the platforms, the production line and the field support behind them.
              </p>
            </div>
          </div>

          <div className="founder-list">
            {FOUNDERS.map((founder) => (
              <article className="founder-profile" key={founder.name}>
                <figure>
                  <img src={founder.image} alt={founder.alt} loading="lazy" />
                  <figcaption>
                    <strong className="founder-name">{founder.name}</strong>
                    <span className="founder-role">{founder.role}</span>
                  </figcaption>
                </figure>
                <div>
                  <blockquote className="founder-quote">“{founder.quote}”</blockquote>
                  <a
                    className="founder-link"
                    href={founder.video}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Watch founder interview <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-facility" aria-labelledby="about-facility-title">
          <div className="about-section-head">
            <span className="about-index">03 / Facility</span>
            <div>
              <h2 id="about-facility-title">One facility, from prototype to production.</h2>
              <p>
                Our facility in IDA Jeedimetla, Hyderabad brings design, assembly, testing and quality
                control into a single operation.
              </p>
            </div>
          </div>

          <figure className="about-facility-media">
            <img
              src="/assets/facility-pic-1.webp"
              alt="THANOS Technologies manufacturing and engineering facility in Hyderabad"
              loading="lazy"
            />
            <figcaption>
              <span>THANOS manufacturing and engineering facility</span>
              <span>IDA Jeedimetla, Hyderabad</span>
            </figcaption>
          </figure>

          <dl className="about-specbar">
            <div>
              <dt>Quality system</dt>
              <dd>
                <span className="spec-value">ISO 9001:2015</span>
                <span className="spec-note">Certified quality management</span>
              </dd>
            </div>
            <div>
              <dt>Facility area</dt>
              <dd>
                <span className="spec-value">10,000 sq. ft.</span>
                <span className="spec-note">Design, assembly and testing</span>
              </dd>
            </div>
            <div>
              <dt>Annual capacity</dt>
              <dd>
                <span className="spec-value">Up to 3,000</span>
                <span className="spec-note">Drones per year</span>
              </dd>
            </div>
          </dl>
        </section>

        <section className="about-awards" aria-labelledby="about-awards-title">
          <div className="about-section-head">
            <span className="about-index">04 / Recognition</span>
            <div>
              <h2 id="about-awards-title">Competitions and honours.</h2>
              <p>Results from national defence, innovation and startup competitions.</p>
            </div>
          </div>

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
                  <td>
                    <span
                      className={`award-placing${award.placing === 'First Prize' ? ' is-first' : ''}`}
                    >
                      {award.placing}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="about-organisations" aria-labelledby="about-organisations-title">
          <div className="about-section-head">
            <span className="about-index">05 / Organisations</span>
            <div>
              <h2 id="about-organisations-title">
                Worked with across defence, industry and agriculture.
              </h2>
              <p>
                Organisations we have worked with across India’s defence laboratories, industrial
                leaders and agricultural research institutions.
              </p>
            </div>
          </div>

          <div className="org-directory">
            {ORGANISATIONS.map((group) => (
              <div className="org-row" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="about-legal">
            All organization names and trademarks belong to their respective owners.
          </p>
        </section>
      </div>
    </>
  );
}
