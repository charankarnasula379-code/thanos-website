import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { products, productPath, featuredProducts } from '../data/products';

const SOLUTIONS = [
  { title: 'Defence & Security', copy: 'Surveillance, tactical support and mission payload platforms.', image: '/assets/gaja-20-authentic.webp', alt: 'THANOS GAJA-20 heavy-lift platform', to: '/products' },
  { title: 'Agriculture', copy: 'Precision spraying and field operations with certified platforms.', image: '/assets/syena-h10i-authentic.webp', alt: 'THANOS SYENA-H10i agricultural spraying drone', to: productPath('syena-h10i') },
  { title: 'Enterprise & Custom', copy: 'Inspection, custom platforms and integrated engineering programmes.', image: '/assets/hybrid-vtol-authentic.webp', alt: 'THANOS hybrid VTOL fixed-wing platform', to: '/custom-drone-design' },
];

const TICKER = ['Designed & Built in India', 'Unmanned Aerial Systems', 'Defence / Agriculture / Enterprise', 'Since 2016'];

export default function Home() {
  return (
    <>
      <PageMeta
        title="THANOS Technologies | Engineering Advanced Unmanned Systems"
        description="THANOS Technologies engineers unmanned aerial platforms for defence, agriculture, enterprise and beyond."
      />

      <section className="hero" aria-label="THANOS Technologies">
        <div className="hero-media">
          <video className="hero-video" autoPlay loop muted playsInline poster="/assets/v11-hero-poster.webp" preload="metadata" aria-hidden="true">
            <source src="/assets/hero-loop.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-media-shade" aria-hidden="true" />
        <div className="hero-copy">
          <p className="mono-label">Designed &amp; Built in India / Since 2016</p>
          <h1>Engineering the next era of unmanned systems.</h1>
          <p>Purpose-driven aerial platforms and integrated engineering for defence, agriculture, enterprise and custom missions.</p>
          <div className="actions">
            <a className="btn btn-primary" href="#platforms">Explore platforms</a>
            <Link className="btn btn-outline" to="/contact">Discuss a requirement</Link>
          </div>
        </div>
      </section>

      <div className="ticker" aria-label="Company sectors">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((item, index) => (
            <span key={`${item}-${index}`} aria-hidden={index >= TICKER.length ? 'true' : undefined}>{item}</span>
          ))}
        </div>
      </div>

      <section className="section light-surface" id="solutions">
        <div className="section-head-row">
          <div>
            <p className="mono-label">What We Build</p>
            <h2>Engineered for every mission.</h2>
          </div>
          <p className="section-note">From agriculture and logistics to surveillance and custom platform development, systems are built around the application.</p>
        </div>
        <div className="solution-grid">
          {SOLUTIONS.map((solution) => (
            <Link className="solution-card" key={solution.title} to={solution.to}>
              <div className="solution-art">
                <img src={solution.image} alt={solution.alt} loading="lazy" />
              </div>
              <div className="solution-content">
                <p className="mono-label">{solution.title}</p>
                <h3>{solution.title}</h3>
                <p>{solution.copy}</p>
                <span className="card-link">Explore</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" id="platforms">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Field-Ready Systems</p>
            <h2>Built with purpose.</h2>
          </div>
          <Link className="text-link" to="/products">View full catalogue</Link>
        </div>
        <div className="product-grid">
          {featuredProducts.map((slug) => {
            const product = products[slug];
            const specs = product.cardSpecs.slice(0, 3);
            return (
              <Link key={slug} className="product-tile" to={productPath(slug)}>
                <div className="tile-top">
                  <span>{product.name}</span>
                  <span>{product.group}</span>
                </div>
                <div className="tile-image">
                  <img src={product.image} alt={product.imageAlt} loading="lazy" />
                </div>
                <div className="tile-bottom">
                  <span className="product-category">{product.subtitle}</span>
                  <h3>{product.name}</h3>
                  <div className="tile-specs">
                    {specs.map((spec) => <span key={spec}>{spec}</span>)}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section light-surface home-about-band">
        <div className="home-about-layout">
          <div className="home-about-media">
            <img src="/assets/facility-pic-1.webp" alt="THANOS facility and team with drone platforms" loading="lazy" />
          </div>
          <div className="home-about-copy">
            <p className="mono-label">Who We Are</p>
            <h2>Indigenous by design.</h2>
            <p>Founded in 2016, THANOS Technologies develops advanced drone and automation solutions across agriculture, defence, surveillance, logistics and custom applications.</p>
            <p>The engineering approach places the mission first — designing and building platforms for practical conditions, performance and reliability.</p>
            <div className="about-facts">
              <div><strong>2016</strong><span>Founded</span></div>
              <div><strong>India</strong><span>Designed &amp; built</span></div>
              <div><strong>ISO 9001:2015</strong><span>Certified</span></div>
              <div><strong>DGCA</strong><span>Type certified UAVs</span></div>
            </div>
            <Link className="text-link" to="/about">About THANOS</Link>
          </div>
        </div>
      </section>

      <section className="section" id="engineering-services">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Design &amp; Manufacturing</p>
            <h2>Engineering services.</h2>
          </div>
          <p className="section-note">From mission-specific UAV design and prototyping to subsystem integration and contract manufacturing.</p>
        </div>
        <div className="service-grid">
          <Link className="service-card" to="/custom-drone-design">
            <div className="service-image">
              <img src="/assets/custom-hexacopter-open.webp" alt="Custom THANOS hexacopter design render" loading="lazy" />
            </div>
            <div className="service-info">
              <p className="mono-label">Custom Development</p>
              <h3>Custom drone design</h3>
              <p>Mission-driven platform design, prototyping, engineering and payload integration.</p>
              <span className="card-link">Explore custom design</span>
            </div>
          </Link>
          <Link className="service-card" to="/contract-manufacturing">
            <div className="service-image">
              <img src="/assets/facility-pic-1.webp" alt="THANOS manufacturing facility" loading="lazy" />
            </div>
            <div className="service-info">
              <p className="mono-label">Manufacturing Services</p>
              <h3>Contract manufacturing</h3>
              <p>UAV assembly, subsystem integration, production builds, quality inspection and manufacturing support.</p>
              <span className="card-link">Explore manufacturing</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="section about-closing home-contact-band">
        <div className="about-closing-inner">
          <p className="mono-label">Contact</p>
          <h2>Build what’s next.</h2>
          <p>Discuss mission requirements, platform applications or engineering collaboration with THANOS.</p>
          <div className="actions" style={{ justifyContent: 'center' }}>
            <a className="btn btn-primary" href="mailto:contact@thanos.in">contact@thanos.in</a>
            <a className="btn btn-outline" href="tel:+919154370050">+91 91543 70050</a>
          </div>
        </div>
      </section>
    </>
  );
}
