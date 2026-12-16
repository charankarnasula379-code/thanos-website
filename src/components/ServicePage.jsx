import { Link } from 'react-router-dom';

export default function ServicePage({
  label,
  title,
  intro,
  image,
  imageAlt,
  steps,
  requirements,
  gallery,
  service,
}) {
  const contactTo = service ? `/contact?service=${service}` : '/contact';
  return (
    <div className="service-page">
      <section className="catalog-hero service-hero">
        <div className="service-hero-layout">
          <div className="service-hero-copy">
            <p className="mono-label">{label}</p>
            <h1>{title}</h1>
            <p className="catalog-hero-copy">{intro}</p>
            <div className="actions">
              <Link className="btn btn-primary" to={contactTo}>Discuss requirements</Link>
            </div>
          </div>
          <div className="service-hero-media">
            <img src={image} alt={imageAlt} />
          </div>
        </div>
      </section>

      <section className="section light-surface sf-section">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Engineering Process</p>
            <h2>From requirement to delivery.</h2>
          </div>
          <p className="section-note">A typical four-stage engagement. Scope and acceptance criteria are defined per programme.</p>
        </div>
        <div className="sf-steps">
          {steps.map((step, index) => (
            <article className="sf-step" key={step.title}>
              <p className="mono-label">Stage {String(index + 1).padStart(2, '0')}</p>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section sf-section">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Project Inputs</p>
            <h2>What to bring to the first discussion.</h2>
          </div>
        </div>
        <div className="sf-req-grid">
          {requirements.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      {gallery ? (
        <section className="section light-surface sf-section">
          <div className="section-head-row">
            <div>
              <p className="mono-label">Selected Design Example</p>
              <h2>Custom hexacopter configurations.</h2>
            </div>
            <p className="section-note">Original THANOS-supplied design renders showing folded and open configurations of the same platform.</p>
          </div>
          <div className="sf-gallery">
            {gallery.map((item) => (
              <figure key={item.caption}>
                <img src={item.src} alt={item.caption} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section about-closing">
        <div className="about-closing-inner">
          <p className="mono-label">Start a Programme</p>
          <h2>Share your requirement with the engineering team.</h2>
          <p>We can assess scope, feasibility, integration constraints and an appropriate engagement model.</p>
          <Link className="btn btn-primary" to={contactTo}>Contact THANOS</Link>
        </div>
      </section>
    </div>
  );
}
