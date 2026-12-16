import { Link } from 'react-router-dom';
import { productPath } from '../data/products';

function domainForGroup(group) {
  if (group === 'Agricultural Spraying') return 'Agriculture';
  if (group === 'Other') return 'Enterprise';
  return 'Defence';
}

export default function CatalogueCard({
  product,
  compared = false,
  compareDisabled = false,
  onCompare,
}) {
  const specs = product.cardSpecs.slice(0, 4);
  return (
    <article className={`catalogue-card${compared ? ' is-compared' : ''}`}>
      <div className="catalogue-card-top">
        <span className="catalogue-model">{product.name}</span>
        <span className="catalogue-domain">{domainForGroup(product.group)}</span>
      </div>
      <Link className="catalogue-img" to={productPath(product.slug)} aria-label={`View ${product.name} specifications`}>
        <img
          src={product.image}
          alt={product.imageAlt}
          width={product.imageWidth}
          height={product.imageHeight}
          loading="lazy"
        />
      </Link>
      <div className="catalogue-body">
        <p className="catalogue-role">{product.description}</p>
        <dl className="catalogue-specs">
          {specs.map((spec, index) => {
            const parts = spec.split(/(?<=kg|km|hr|min|m\/s|g|L|MP|SSD|RAM|screen|i7|battery|weight|time|range|speed|payload|capacity|display|tank|processor|dimensions|feed)\s+/i);
            const value = parts.length > 1 ? parts[0] : spec;
            const label = parts.length > 1 ? parts.slice(1).join(' ') : `Spec ${index + 1}`;
            return (
              <div key={spec}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            );
          })}
        </dl>
      </div>
      <div className="catalogue-footer">
        <Link className="card-link" to={productPath(product.slug)}>View specifications</Link>
        {onCompare ? (
          <button
            className="compare-toggle"
            type="button"
            aria-pressed={compared}
            disabled={compareDisabled && !compared}
            onClick={() => onCompare(product.slug)}
          >
            {compared ? 'Selected for compare' : compareDisabled ? 'Compare limit reached' : 'Add to compare'}
          </button>
        ) : null}
      </div>
    </article>
  );
}
