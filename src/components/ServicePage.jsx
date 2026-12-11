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
}) {
  return (
    <div className="service-page">
      <section className="sf-hero">
        <div className="sf-hero-copy">
          <span className="section-label">{label}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
          <Link className="btn btn-outline" to="/contact">
            DISCUSS REQUIREMENTS ↗
          </Link>
        </div>
        <div className="sf-hero-image">
          <img src={image} alt={imageAlt} />
        </div>
      </section>

      <section className="section sf-section">
        <div className="sf-section-head">
          <div>
            <span className="section-label">01 / OUR PROCESS</span>
            <h2>FROM BRIEF TO DELIVERY</h2>
          </div>
          <p>A typical four-stage engagement. Actual deliverables and timelines are agreed for each project.</p>
        </div>
        <div className="sf-steps">
          {steps.map((step, index) => (
            <article className="sf-step" key={step.title}>
              <b>{String(index + 1).padStart(2, '0')}</b>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section sf-section">
        <div className="sf-section-head">
          <div>
            <span className="section-label">02 / PROJECT INPUTS</span>
            <h2>WHAT WE NEED FROM YOU</h2>
          </div>
          <p>Early requirements help our team assess feasibility and define the most suitable engagement model.</p>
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
        <section className="section sf-section">
          <div className="sf-section-head">
            <div>
              <span className="section-label">03 / SELECTED DESIGN EXAMPLES</span>
              <h2>CUSTOM HEXACOPTER — TWO CONFIGURATIONS</h2>
            </div>
            <p>
              Original THANOS-supplied design renders. These demonstrate the folded and open
              configurations of the same custom platform.
            </p>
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

      <section className="sf-final-cta">
        <div>
          <span className="section-label">START A CONVERSATION</span>
          <h2>DISCUSS YOUR REQUIREMENTS.</h2>
          <p>Share a project brief with the THANOS team to explore scope, feasibility and next steps.</p>
        </div>
        <Link className="btn btn-outline" to="/contact">
          CONTACT THANOS ↗
        </Link>
      </section>
    </div>
  );
}
