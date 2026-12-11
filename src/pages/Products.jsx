import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import InteriorHero from '../components/InteriorHero';
import CatalogueCard from '../components/CatalogueCard';
import { productGroups, products } from '../data/products';

export default function Products() {
  return (
    <>
      <PageMeta
        title="Our Products | THANOS Technologies"
        description="Explore THANOS Technologies drone platforms: surveillance, FPV, heavy-lift logistics, agricultural spraying, training and ground control systems."
      />

      <InteriorHero label="THANOS / PRODUCT CATALOGUE" title={<>ENGINEERED FOR <span>THE MISSION.</span></>}>
        Explore THANOS unmanned aerial platforms, training drones and ground systems for
        mission-specific applications.
      </InteriorHero>

      <section className="section product-hub">
        {productGroups.map((group) => (
          <div className="product-group" key={group.title}>
            <h2 className="product-group-title">{group.title}</h2>
            <div className="catalogue-grid">
              {group.slugs.map((slug) => (
                <CatalogueCard key={slug} product={products[slug]} />
              ))}
            </div>
          </div>
        ))}

        <div className="feature-block">
          <h2>
            NEED A <span>CUSTOM PLATFORM?</span>
          </h2>
          <p>
            Mission-specific engineering, payload integration, rapid prototyping and tailored unmanned
            solutions.
          </p>
          <Link className="btn btn-primary" to="/custom-drone-design">
            Explore Custom Drone Design ↗
          </Link>
        </div>
      </section>
    </>
  );
}
