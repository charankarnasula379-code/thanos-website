import { Link, useSearchParams } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { productPath, products } from '../data/products';

const MAX_COMPARE = 4;

export default function Compare() {
  const [searchParams] = useSearchParams();
  const ids = (searchParams.get('ids') || '')
    .split(',')
    .map((id) => id.trim())
    .filter((id, index, list) => products[id] && list.indexOf(id) === index)
    .slice(0, MAX_COMPARE);

  const selected = ids.map((id) => products[id]);
  const specLabels = [...new Set(selected.flatMap((product) => product.specs.map((spec) => spec.label)))];
  const statLabels = [...new Set(selected.flatMap((product) => product.stats.map((stat) => stat.label)))];

  return (
    <>
      <PageMeta
        title="Compare Platforms | THANOS Technologies"
        description="Compare THANOS unmanned platforms side by side: payload, endurance, range, certification and specifications."
      />

      <section className="catalog-hero compare-hero">
        <div className="catalog-hero-inner">
          <p className="mono-label">Systems Catalogue / Comparison</p>
          <h1>Compare platforms.</h1>
          <p className="catalog-hero-copy">
            Put THANOS platforms side by side to match payload, endurance, range and certification to
            your mission.
          </p>
        </div>
      </section>

      <section className="section light-surface compare-page">
        {selected.length < 2 ? (
          <div className="finder-empty">
            <p>Select at least two platforms in the catalogue to compare them here.</p>
            <Link className="btn btn-outline" to="/products">
              Go to the catalogue
            </Link>
          </div>
        ) : (
          <>
            <div className="compare-toolbar">
              <p className="finder-count">Comparing {selected.length} platforms</p>
              <Link className="text-link" to="/products">
                Change selection
              </Link>
            </div>

            <div className="compare-scroll">
              <table className="compare-table">
                <caption className="sr-only">
                  Specification comparison of selected THANOS platforms
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    {selected.map((product) => (
                      <th scope="col" key={product.slug}>
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          width={product.imageWidth}
                          height={product.imageHeight}
                          loading="lazy"
                        />
                        <Link className="compare-head-name" to={productPath(product.slug)}>
                          {product.name}
                        </Link>
                        <span className="compare-head-group">{product.group}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Description</th>
                    {selected.map((product) => (
                      <td key={product.slug}>{product.description}</td>
                    ))}
                  </tr>
                  {statLabels.map((label) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {selected.map((product) => (
                        <td key={product.slug}>
                          {product.stats.find((stat) => stat.label === label)?.value || '—'}
                        </td>
                      ))}
                    </tr>
                  ))}
                  {specLabels.map((label) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {selected.map((product) => (
                        <td key={product.slug}>
                          {product.specs.find((spec) => spec.label === label)?.value || '—'}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">Enquire</th>
                    {selected.map((product) => (
                      <td key={product.slug}>
                        <Link
                          className="btn btn-outline compare-enquire"
                          to={`/contact?platform=${product.slug}&type=procurement`}
                        >
                          Enquire
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </>
  );
}
