import { Link } from 'react-router-dom';
import { products, productPath, relatedBlurb } from '../data/products';

export default function RelatedCard({ slug }) {
  const product = products[slug];
  if (!product) return null;

  return (
    <Link className="related-card" to={productPath(product.slug)}>
      <span className="small-overline">{product.group}</span>
      <div className="related-img">
        <img
          src={product.image}
          alt={product.imageAlt}
          width={product.imageWidth}
          height={product.imageHeight}
          loading="lazy"
        />
      </div>
      <h3>{product.name}</h3>
      <p>{relatedBlurb[product.slug] || product.subtitle}</p>
      <span className="card-link">Explore platform ↗</span>
    </Link>
  );
}
