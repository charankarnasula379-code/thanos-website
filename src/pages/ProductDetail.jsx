import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import RelatedCard from '../components/RelatedCard';
import { products } from '../data/products';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products[slug];
  const [playing, setPlaying] = useState(false);

  if (!product) {
    return (
      <section className="section not-found">
        <div className="section-label">404 / PLATFORM NOT FOUND</div>
        <h1>THIS PLATFORM IS NOT IN THE CATALOGUE.</h1>
        <p>The product you are looking for may have moved. Browse the current THANOS catalogue instead.</p>
        <Link className="btn btn-primary" to="/products">
          Explore all products ↗
        </Link>
      </section>
    );
  }

  const enquireTo = `/contact?product=${product.slug}`;

  return (
    <>
      <PageMeta
        title={`${product.name} | THANOS Technologies`}
        description={`THANOS Technologies — ${product.name}. ${product.description}`}
      />

      <section className="interior-hero product-hero-page">
        <div className="breadcrumbs">
          <Link to="/">HOME</Link> / <Link to="/products">PRODUCTS</Link> / {product.name}
        </div>

        <div className="product-detail-hero">
          <div className="product-detail-copy">
            <div className="section-label">{product.label}</div>
            <h1>
              {product.slug === 'syena-h10i' ? (
                <>
                  SYENA-H10<span className="model-i">i</span>
                </>
              ) : (
                product.name
              )}
            </h1>
            <p>{product.description}</p>

            {product.badge ? (
              <div className="cert-badge">
                <span aria-hidden="true">✓</span> {product.badge.replace('✓ ', '')}
              </div>
            ) : null}

            <div className="product-stats">
              {product.stats.map((stat) => (
                <div className="product-stat" key={stat.label}>
                  <b>{stat.label}</b>
                  <span>{stat.value}</span>
                </div>
              ))}
            </div>

            <div className="actions">
              <Link className="btn btn-primary" to={enquireTo}>
                Enquire about this platform ↗
              </Link>
              <a className="btn btn-outline" href="#specifications">
                View specifications ↓
              </a>
            </div>
          </div>

          <div className="product-detail-media">
            {product.videoId && !playing ? (
              <div className="video-embed">
                <img className="poster" src={product.image} alt={product.imageAlt} />
                <button
                  className="play-cover"
                  type="button"
                  aria-label={`Play ${product.name} video`}
                  onClick={() => setPlaying(true)}
                >
                  <span className="play-disc" aria-hidden="true">
                    ▶
                  </span>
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

            {!product.videoId ? (
              <img className="product-main-image" src={product.image} alt={product.imageAlt} />
            ) : null}
          </div>
        </div>
      </section>

      <section className="section product-overview" id="specifications">
        <div className="section-label">01 / PRODUCT DATA</div>
        <div className="section-intro">
          <div>
            <h2>
              PLATFORM
              <br />
              <span>SPECIFICATIONS.</span>
            </h2>
          </div>
        </div>

        <div className="spec-table">
          {product.specs.map((spec) => (
            <div key={spec.label}>
              <span>{spec.label}</span>
              <strong>{spec.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="section more-products">
        <div className="section-label">02 / EXPLORE THE RANGE</div>
        <h2>
          MORE FROM <span>THANOS.</span>
        </h2>
        <div className="related-grid">
          {product.related.map((relatedSlug) => (
            <RelatedCard key={relatedSlug} slug={relatedSlug} />
          ))}
        </div>
        <div className="range-link">
          <Link className="btn btn-outline" to="/products">
            EXPLORE ALL PRODUCTS ↗
          </Link>
        </div>
      </section>

      <section className="product-cta">
        <div className="section-label">DISCUSS YOUR REQUIREMENT</div>
        <h2>
          LET&apos;S TALK <span>PLATFORMS.</span>
        </h2>
        <p>Reach our team to confirm current product specifications, integration options and availability.</p>
        <Link className="btn btn-primary" to={enquireTo}>
          Contact THANOS ↗
        </Link>
      </section>
    </>
  );
}
