import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import RelatedCard from '../components/RelatedCard';
import { products, productPath } from '../data/products';

function specValue(product, matcher) {
  const found = product.specs.find((spec) => matcher(spec.label.toLowerCase()));
  return found?.value;
}

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products[slug];
  const [playing, setPlaying] = useState(false);

  if (!product) {
    return (
      <section className="section not-found">
        <p className="mono-label">404 / Platform not found</p>
        <h1>This platform is not in the catalogue.</h1>
        <p>The product you are looking for may have moved. Browse the current THANOS catalogue instead.</p>
        <Link className="btn btn-primary" to="/products">Explore all products</Link>
      </section>
    );
  }

  const enquireTo = `/contact?platform=${product.slug}&type=procurement`;
  const telemetry = [
    { label: 'Payload', value: specValue(product, (l) => l.includes('payload')) || 'See specifications' },
    { label: 'Endurance', value: specValue(product, (l) => l.includes('flight time')) || 'See specifications' },
    { label: 'Range / Speed', value: specValue(product, (l) => l.includes('range')) || specValue(product, (l) => l.includes('speed')) || 'See specifications' },
    { label: 'Certification', value: product.stats.find((s) => s.label === 'Certification')?.value || 'See specifications' },
  ];

  return (
    <>
      <PageMeta
        title={`${product.name} | THANOS Technologies`}
        description={`THANOS Technologies - ${product.name}. ${product.description}`}
      />

      <section className="product-detail-hero section">
        <div className="breadcrumbs">
          <Link to="/">Home</Link> <span aria-hidden="true">/</span> <Link to="/products">Products</Link> <span aria-hidden="true">/</span> <span>{product.name}</span>
        </div>

        <div className="product-detail-layout">
          <div className="product-detail-media">
            <div className="product-media-frame">
              {product.videoId && !playing ? (
                <div className="video-embed">
                  <img className="poster" src={product.image} alt={product.imageAlt} />
                  <button className="play-cover" type="button" aria-label={`Play ${product.name} video`} onClick={() => setPlaying(true)}>
                    <span className="play-label">Play product video</span>
                  </button>
                </div>
              ) : null}
              {product.videoId && playing ? (
                <div className="video-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${product.videoId}?autoplay=1&rel=0`}
                    title={`${product.name} product video`}
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              ) : null}
              {!product.videoId ? <img className="product-main-image" src={product.image} alt={product.imageAlt} /> : null}
            </div>
          </div>

          <div className="product-detail-copy">
            <p className="mono-label">{product.group} / {product.flag}</p>
            <h1>{product.name}</h1>
            <p className="product-lead">{product.description}</p>
            {product.badge ? <p className="cert-mark">{product.badge}</p> : null}

            <dl className="product-telemetry">
              {telemetry.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="actions">
              <Link className="btn btn-primary" to={enquireTo}>Request technical enquiry</Link>
              <a className="btn btn-outline" href="#specifications">View full specifications</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section product-overview light-surface" id="specifications">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Technical Specifications</p>
            <h2>Platform specifications.</h2>
          </div>
          <p className="section-note">Values shown are from the current THANOS product catalogue.</p>
        </div>
        <div className="spec-table">
          {product.specs.map((spec) => (
            <div key={spec.label}>
              <span>{spec.label}</span>
              <strong>{spec.value}</strong>
            </div>
          ))}
          {product.stats.map((stat) => (
            <div key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="section compatibility-band">
        <div>
          <p className="mono-label">Mission Fit / Enquiry</p>
          <h2>Configure for your operational requirement.</h2>
          <p>Discuss payload integration, deployment conditions, procurement, or custom adaptation with the THANOS team.</p>
        </div>
        <div className="actions">
          <Link className="btn btn-primary" to={enquireTo}>Enquire about {product.name}</Link>
          <Link className="btn btn-outline" to="/products">Back to catalogue</Link>
        </div>
      </section>

      <section className="section more-products">
        <div className="section-head-row">
          <div>
            <p className="mono-label">Related Platforms</p>
            <h2>More from the catalogue.</h2>
          </div>
        </div>
        <div className="related-grid">
          {product.related.map((relatedSlug) => (
            <RelatedCard key={relatedSlug} slug={relatedSlug} />
          ))}
        </div>
      </section>

      <div className="quote-bar" role="region" aria-label="Quick enquiry">
        <div className="quote-bar-copy">
          <span className="quote-bar-label">Technical enquiry</span>
          <strong>{product.name}</strong>
        </div>
        <div className="quote-bar-actions">
          <a className="quote-bar-phone" href="tel:+919154370050">+91 91543 70050</a>
          <Link className="btn btn-primary" to={enquireTo}>Enquire</Link>
        </div>
      </div>
      <div className="quote-bar-spacer" aria-hidden="true" />
    </>
  );
}
