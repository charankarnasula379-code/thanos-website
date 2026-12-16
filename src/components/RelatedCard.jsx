import { Link } from 'react-router-dom';
import { products, productPath, relatedBlurb } from '../data/products';

export default function RelatedCard({ slug }) {
  const product = products[slug];
  if (!product) return null;
  return (
    <Link className="related-card" to={productPath(product.slug)}>
      <div className="related-img">
        <img src={product.image} alt={product.imageAlt} width={product.imageWidth} height={product.imageHeight} loading="lazy" />
      </div>
      <div className="related-copy">
        <p className="mono-label">{product.group}</p>
        <h3>{product.name}</h3>
        <p>{relatedBlurb[product.slug] || product.subtitle}</p>
        <span className="card-link">View platform</span>
      </div>
    </Link>
  );
}
