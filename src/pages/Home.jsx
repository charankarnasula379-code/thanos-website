import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { products, productPath, featuredProducts } from '../data/products';

const TECH_TILES = [
  {
    name: 'Software & Firmware Integration',
    icon: (
      <>
        <rect x="12" y="12" width="24" height="24" rx="2" />
        <path d="M17 17h14v14H17zM5 17h7M5 24h7M5 31h7M36 17h7M36 24h7M36 31h7M17 5v7M24 5v7M31 5v7M17 36v7M24 36v7M31 36v7" />
      </>
    ),
  },
  {
    name: 'AI Autonomy Stack',
    icon: <path d="M24 5L40 14 24 23 8 14zM8 23l16 9 16-9M8 32l16 9 16-9" />,
  },
  {
    name: 'Modular Payloads',
    icon: (
      <path d="M24 5 37 12v15l-13 7-13-7V12zM24 5v15m-13-8 13 8 13-8M24 20v14M12 30l-6 4 10 6 8-6 8 6 10-6-6-4" />
    ),
  },
  {
    name: 'Advanced Materials & Composites',
    icon: (
      <path d="M15 5l11 6v12l-11 6-11-6V11zM34 19l10 6v12l-10 6-10-6V25zM15 5v12m-11-6 11 6 11-6M34 19v12m-10-6 10 6 10-6" />
    ),
  },
  {
    name: 'Electronic Warfare Resilience',
    icon: (
      <path d="M24 4 41 10v13c0 12-8 17-17 21C15 40 7 35 7 23V10zM24 16v17M17 22c-5 3-5 5 0 8M31 22c5 3 5 5 0 8" />
    ),
  },
  {
    name: 'High Performance Platforms',
    icon: <path d="M8 34a19 19 0 1 1 32 0M24 25l10-11M24 25l-3 4M13 35h22M24 5v5M8 19l5 3M40 19l-5 3" />,
  },
  {
    name: 'Advanced Battery Technologies',
    icon: (
      <>
        <rect x="14" y="9" width="21" height="34" rx="3" />
        <path d="M20 4h9v5M26 16l-6 11h6l-4 10 11-15h-7z" />
      </>
    ),
  },
  {
    name: 'Swarm Systems',
    icon: (
      <>
        <circle cx="24" cy="23" r="5" />
        <circle cx="7" cy="9" r="4" />
        <circle cx="41" cy="9" r="4" />
        <circle cx="7" cy="39" r="4" />
        <circle cx="41" cy="39" r="4" />
        <path d="M11 12l9 8M37 12l-9 8M11 36l9-10M37 36l-9-10" />
      </>
    ),
  },
];

const SOLUTIONS = [
  {
    number: '01 — DEFENCE',
    title: 'DEFENCE & SECURITY',
    copy: 'Surveillance · Tactical support · Logistics',
    image: '/assets/gaja-20-authentic.webp',
    alt: 'Original THANOS gaja 20 product photograph from the June 2026 catalogue',
    to: '#platforms',
    external: false,
  },
  {
    number: '02 — AGRICULTURE',
    title: 'AGRICULTURE',
    copy: 'Precision spraying · Field operations',
    image: '/assets/syena-h10i-authentic.webp',
    alt: 'Original THANOS syena h10i product photograph from the June 2026 catalogue',
    to: productPath('syena-h10i'),
    external: false,
  },
  {
    number: '03 — ENTERPRISE',
    title: 'ENTERPRISE & CUSTOM',
    copy: 'Inspection · Custom platforms · Integration',
    image: '/assets/hybrid-vtol-authentic.webp',
    alt: 'Original THANOS hybrid vtol product photograph from the June 2026 catalogue',
    to: '/contact',
    external: false,
  },
];

const TICKER = [
  'PRECISION ENGINEERING',
  'UNMANNED SYSTEMS',
  'AUTONOMY & INTEGRATION',
  'MISSION-READY PLATFORMS',
];

export default function Home() {
  return (
    <>
      <PageMeta
        title="THANOS Technologies | Engineering Advanced Unmanned Systems"
        description="THANOS Technologies engineers unmanned aerial platforms for defence, agriculture, enterprise and beyond."
      />

      <section className="hero" aria-label="Featured THANOS capabilities">
        <div className="hero-media">
          <video
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
            poster="/assets/v11-hero-poster.webp"
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/assets/hero-loop.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-media-shade" aria-hidden="true" />

        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" /> DESIGNED &amp; BUILT IN INDIA
            <span className="eyebrow-rule" aria-hidden="true" /> SINCE 2016
          </div>
          <h1>
            ENGINEERING
            <br />
            <em>THE NEXT ERA</em>
            <br />
            OF UNMANNED SYSTEMS
          </h1>
          <p>
            Designed and built in India. Purpose-driven aerial platforms and intelligent engineering
            for demanding real-world missions.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="#platforms">
              EXPLORE PLATFORMS ↗
            </a>
            <a
              className="btn btn-outline"
              href="https://www.youtube.com/watch?v=UeWqTOgmrEI"
              rel="noopener noreferrer"
              target="_blank"
            >
              WATCH FULL CATALOGUE ↗
            </a>
          </div>
        </div>
      </section>

      <div className="ticker" aria-label="Company sectors">
        {TICKER.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <section className="section solutions-section" id="solutions">
        <div className="section-intro">
          <div>
            <div className="section-label">01 / WHAT WE BUILD</div>
            <h2>
              ENGINEERED FOR
              <br />
              <span>EVERY MISSION.</span>
            </h2>
          </div>
          <p>
            From agriculture and logistics to surveillance and custom platform development, our
            systems are driven by application-specific engineering.
          </p>
        </div>

        <div className="solution-grid">
          {SOLUTIONS.map((solution) => {
            const inner = (
              <>
                <div className="card-number">{solution.number}</div>
                <div className="solution-art">
                  <img src={solution.image} alt={solution.alt} />
                </div>
                <div className="solution-content">
                  <h3>{solution.title}</h3>
                  <p>{solution.copy}</p>
                  <span className="circle-arrow">↗</span>
                </div>
              </>
            );
            return solution.to.startsWith('#') ? (
              <a className="solution-card" key={solution.title} href={solution.to}>
                {inner}
              </a>
            ) : (
              <Link className="solution-card" key={solution.title} to={solution.to}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section platforms-section" id="platforms">
        <div className="section-intro">
          <div>
            <div className="section-label">02 / FIELD-READY SYSTEMS</div>
            <h2>
              BUILT WITH
              <br />
              <span>PURPOSE.</span>
            </h2>
          </div>
          <Link className="text-link" to="/products">
            Explore full product catalogue ↗
          </Link>
        </div>

        <div className="product-grid">
          {featuredProducts.map((slug) => {
            const product = products[slug];
            const category =
              slug === 'syena-h10i' ? 'AGRICULTURE / TYPE CERTIFIED' : slug === 'uluka-x5' ? 'DEFENCE / SURVEILLANCE' : 'DEFENCE / LOGISTICS';
            const productCategory =
              slug === 'syena-h10i'
                ? 'FLAGSHIP AGRICULTURAL PLATFORM'
                : slug === 'uluka-x5'
                  ? 'SURVEILLANCE PLATFORM'
                  : 'HEAVY PAYLOAD PLATFORM';
            const tileName =
              slug === 'syena-h10i' ? 'SYENA–H10i' : slug === 'uluka-x5' ? 'ULUKA–X5' : 'GAJA–30';
            const tileSpecs =
              slug === 'gaja-30'
                ? ['UP TO 30 KG PAYLOAD', 'UP TO 40 MIN']
                : slug === 'uluka-x5'
                  ? ['UP TO 40 MIN', 'UP TO 4 KG PAYLOAD']
                  : ['10 L TANK', '22+ MIN FLIGHT TIME', 'DGCA TYPE CERTIFIED'];
            return (
              <Link
                key={slug}
                className={`product-tile${slug === 'syena-h10i' ? ' featured' : ''}`}
                to={productPath(slug)}
              >
                <div className="tile-top">
                  <span>{category}</span>
                  <span className="tile-arrow">↗</span>
                </div>
                <div className="tile-image">
                  <img src={product.image} alt={product.imageAlt} />
                </div>
                <div className="tile-bottom">
                  <span className="product-category">{productCategory}</span>
                  <h3>{tileName}</h3>
                  <div className="tile-specs">
                    {tileSpecs.map((spec) => (
                      <span key={spec}>{spec}</span>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="tech-section" id="technology">
        <div className="tech-inner">
          <div className="section-label">03 / TECHNOLOGY &amp; INNOVATION</div>
          <h2 className="tech-title">
            ADVANCED TECHNOLOGIES FOR <span>NEXT-GEN UNMANNED SYSTEMS</span>
          </h2>
          <p className="tech-intro">
            Our technology direction spans flight systems, autonomy, hardware integration and modular
            design — building foundations for the next generation of unmanned platforms.
          </p>

          <div className="tech-grid">
            {TECH_TILES.map((tile) => (
              <Link className="tech-tile" key={tile.name} to="/technology">
                <span className="tech-glyph">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    {tile.icon}
                  </svg>
                </span>
                <span className="tech-name">{tile.name}</span>
              </Link>
            ))}
          </div>

          <Link className="btn btn-outline tech-cta" to="/contact">
            Discuss capabilities ↗
          </Link>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="about-visual">
          <div className="about-giant">2016</div>
          <div className="about-visual-caption">ONE DECADE OF BUILDING UNMANNED SYSTEMS</div>
        </div>
        <div className="about-copy">
          <div className="section-label">04 / WHO WE ARE</div>
          <h2>
            INDIGENOUS
            <br />
            <span>BY DESIGN.</span>
          </h2>
          <p>
            Founded in 2016, THANOS Technologies develops advanced drone and automation solutions
            across agriculture, defence, surveillance, logistics and custom applications.
          </p>
          <p>
            Our engineering approach places the mission first — designing and building platforms for
            practical conditions, performance and reliability.
          </p>
          <div className="about-facts">
            <div>
              <strong>2016</strong>
              <span>FOUNDED</span>
            </div>
            <div>
              <strong>INDIA</strong>
              <span>DESIGNED &amp; BUILT</span>
            </div>
            <div>
              <strong>ISO 9001:2015</strong>
              <span>CERTIFIED</span>
            </div>
            <div>
              <strong>DGCA</strong>
              <span>TYPE CERTIFIED UAVs</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section service-section" id="engineering-services">
        <div className="section-intro">
          <div>
            <div className="section-label">05 / DESIGN AND MANUFACTURING SERVICES</div>
            <h2>
              DESIGN &amp;
              <br />
              <span>MANUFACTURING SERVICES.</span>
            </h2>
          </div>
          <p>
            From application-specific UAV design and prototypes to subsystem integration and contract
            manufacturing.
          </p>
        </div>

        <div className="service-grid">
          <Link className="service-card" to="/custom-drone-design">
            <div className="service-image">
              <img src="/assets/custom-design-ai.webp" alt="Conceptual UAV prototyping workbench" />
            </div>
            <div className="service-info">
              <div className="section-label">01 / DESIGN SERVICES</div>
              <h3>
                CUSTOM DRONE
                <br />
                DESIGN
              </h3>
              <p>
                Mission-driven platform design, prototyping, engineering and payload integration.
              </p>
              <span className="btn btn-outline service-action">EXPLORE CUSTOM DESIGN ↗</span>
            </div>
          </Link>

          <Link className="service-card" to="/contract-manufacturing">
            <div className="service-image">
              <img
                src="/assets/contract-manufacturing-option-b.webp"
                alt="Concept illustration of technicians assembling multirotor UAVs across multiple workstations"
              />
            </div>
            <div className="service-info">
              <div className="section-label">02 / MANUFACTURING SERVICES</div>
              <h3>
                CONTRACT
                <br />
                MANUFACTURING
              </h3>
              <p>
                UAV assembly, subsystem integration, production builds, quality inspection and
                engineering-led manufacturing support.
              </p>
              <span className="btn btn-outline service-action">EXPLORE MANUFACTURING ↗</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-label">06 / CONNECT WITH US</div>
        <h2>
          LET&apos;S BUILD
          <br />
          <span>WHAT&apos;S NEXT.</span>
        </h2>
        <p>Discuss your mission requirements, platform applications or engineering collaboration with THANOS.</p>
        <div className="actions">
          <a className="btn btn-primary" href="mailto:contact@thanos.in">
            contact@thanos.in ↗
          </a>
          <a className="btn btn-outline" href="tel:+919154370050">
            +91 9154370050 ↗
          </a>
        </div>
      </section>
    </>
  );
}
