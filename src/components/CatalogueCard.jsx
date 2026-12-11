import { Link } from 'react-router-dom';
import { productPath } from '../data/products';

export default function CatalogueCard({ product }) {
  return (
    <Link className="catalogue-card" to={productPath(product.slug)}>
      <div className="catalogue-img">
        <span className={`flag-badge${product.flag === 'Commercial' ? ' commercial' : ''}`}>
          {product.flag}
        </span>
        <img
          src={product.image}
          alt={product.imageAlt}
          width={product.imageWidth}
          height={product.imageHeight}
          loading="lazy"
        />
      </div>
      <div className="card-copy">
        <h3>{product.name}</h3>
        <p className="card-subtitle">{product.subtitle}</p>
        <div className="card-specs">
          {product.cardSpecs.map((spec) => (
            <span key={spec}>{spec}</span>
          ))}
        </div>
        <span className="card-link">EXPLORE PLATFORM ↗</span>
      </div>
    </Link>
  );
}
