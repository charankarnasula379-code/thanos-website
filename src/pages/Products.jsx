import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import CatalogueCard from '../components/CatalogueCard';
import { productGroups, products } from '../data/products';

const MAX_COMPARE = 4;
const ALL_PRODUCTS = Object.values(products);

const DOMAIN_FILTERS = [
  { label: 'All Systems', value: 'All' },
  { label: 'Defence & Security', value: 'Defence & Security' },
  { label: 'Agriculture', value: 'Agriculture' },
  { label: 'Enterprise & Custom', value: 'Enterprise & Custom' },
];

function domainForGroup(group) {
  if (group === 'Agricultural Spraying') return 'Agriculture';
  if (group === 'Other') return 'Enterprise & Custom';
  return 'Defence & Security';
}

function searchableText(product) {
  return [
    product.name,
    product.subtitle,
    product.description,
    product.group,
    product.flag,
    ...product.cardSpecs,
    ...product.stats.map((stat) => `${stat.label} ${stat.value}`),
    ...product.specs.map((spec) => `${spec.label} ${spec.value}`),
  ]
    .join(' ')
    .toLowerCase();
}

export default function Products() {
  const [query, setQuery] = useState('');
  const [domain, setDomain] = useState('All');
  const [certifiedOnly, setCertifiedOnly] = useState(false);
  const [sort, setSort] = useState('default');
  const [compare, setCompare] = useState([]);

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let list = ALL_PRODUCTS.filter((product) => {
      const productDomain = domainForGroup(product.group);
      if (domain !== 'All' && productDomain !== domain) return false;
      if (certifiedOnly && !product.badge) return false;
      if (terms.length === 0) return true;
      const haystack = searchableText(product);
      return terms.every((term) => haystack.includes(term));
    });

    if (sort === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'za') list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [query, domain, certifiedOnly, sort]);

  const grouped = productGroups
    .map((entry) => ({
      ...entry,
      items: filtered.filter((product) => product.group === entry.title),
    }))
    .filter((entry) => entry.items.length > 0);

  const toggleCompare = (slug) => {
    setCompare((current) => {
      if (current.includes(slug)) return current.filter((item) => item !== slug);
      if (current.length >= MAX_COMPARE) return current;
      return [...current, slug];
    });
  };

  const reset = () => {
    setQuery('');
    setDomain('All');
    setCertifiedOnly(false);
    setSort('default');
  };

  const filtersActive = query || domain !== 'All' || certifiedOnly || sort !== 'default';
  const compareProducts = compare.map((slug) => products[slug]).filter(Boolean);

  const compareRow = (label, getter) => (
    <tr key={label}>
      <th scope="row">{label}</th>
      {compareProducts.map((product) => (
        <td key={product.slug}>{getter(product) || '—'}</td>
      ))}
    </tr>
  );

  return (
    <>
      <PageMeta
        title="Our Products | THANOS Technologies"
        description="Explore THANOS Technologies drone platforms: surveillance, FPV, heavy-lift logistics, agricultural spraying, training and ground control systems."
      />

      <section className="catalog-hero">
        <div className="catalog-hero-inner">
          <p className="mono-label">Systems Catalogue</p>
          <h1>Field-ready unmanned platforms.</h1>
          <p className="catalog-hero-copy">
            Mission-configured aerial systems and ground control equipment engineered, integrated and
            manufactured in India.
          </p>
          <div className="domain-filter-bar" role="group" aria-label="Filter by domain">
            {DOMAIN_FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                className={`domain-filter${domain === item.value ? ' is-active' : ''}`}
                aria-pressed={domain === item.value}
                onClick={() => setDomain(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={`section catalogue-section${compare.length ? ' has-compare-tray' : ''}`}>
        <div className="catalogue-toolbar">
          <div className="finder-search">
            <label className="sr-only" htmlFor="product-search">
              Search products
            </label>
            <input
              id="product-search"
              type="search"
              placeholder="Search platform, payload, range, specification"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query ? (
              <button className="finder-clear" type="button" aria-label="Clear search" onClick={() => setQuery('')}>
                Clear
              </button>
            ) : null}
          </div>
          <div className="finder-options">
            <label className="finder-check">
              <input
                type="checkbox"
                checked={certifiedOnly}
                onChange={(event) => setCertifiedOnly(event.target.checked)}
              />
              <span>DGCA type certified only</span>
            </label>
            <label className="finder-sort">
              <span>Sort</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="default">Catalogue order</option>
                <option value="az">Name A–Z</option>
                <option value="za">Name Z–A</option>
              </select>
            </label>
            <p className="finder-count" aria-live="polite">
              {filtered.length} / {ALL_PRODUCTS.length} platforms
            </p>
          </div>
        </div>

        {grouped.length === 0 ? (
          <div className="finder-empty">
            <p>No platforms match the current filters.</p>
            <button className="btn btn-outline" type="button" onClick={reset}>
              Clear filters
            </button>
          </div>
        ) : (
          grouped.map((entry) => (
            <div className="product-group" key={entry.title}>
              <div className="product-group-head">
                <p className="mono-label">{domainForGroup(entry.title)}</p>
                <h2 className="product-group-title">{entry.title}</h2>
              </div>
              <div className="catalogue-grid">
                {entry.items.map((product) => (
                  <CatalogueCard
                    key={product.slug}
                    product={product}
                    compared={compare.includes(product.slug)}
                    compareDisabled={compare.length >= MAX_COMPARE}
                    onCompare={toggleCompare}
                  />
                ))}
              </div>
            </div>
          ))
        )}

        {filtersActive ? (
          <p className="finder-reset-row">
            <button className="text-link" type="button" onClick={reset}>
              Reset search and filters
            </button>
          </p>
        ) : null}

        <div className="compare-matrix-wrap" id="compare-systems">
          <div className="compare-matrix-head">
            <div>
              <p className="mono-label">Compare Systems</p>
              <h2>Side-by-side technical comparison.</h2>
            </div>
            <p>
              Select up to four platforms from the catalogue. The matrix updates from verified
              product specifications.
            </p>
          </div>
          {compareProducts.length < 2 ? (
            <p className="compare-matrix-empty">Select at least two platforms to generate a comparison matrix.</p>
          ) : (
            <div className="compare-scroll">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th scope="col">Parameter</th>
                    {compareProducts.map((product) => (
                      <th scope="col" key={product.slug}>{product.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRow('Domain', (p) => domainForGroup(p.group))}
                  {compareRow('Payload', (p) => p.specs.find((s) => s.label.toLowerCase().includes('payload'))?.value || '—')}
                  {compareRow('Endurance / Flight time', (p) => p.specs.find((s) => s.label.toLowerCase().includes('flight time'))?.value || '—')}
                  {compareRow('Range', (p) => p.specs.find((s) => s.label.toLowerCase().includes('range'))?.value || '—')}
                  {compareRow('All-up weight', (p) => p.specs.find((s) => s.label === 'All-up weight')?.value || '—')}
                  {compareRow('Certification', (p) => p.stats.find((s) => s.label === 'Certification')?.value || '—')}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="feature-block">
          <div>
            <p className="mono-label">Custom Platform Requirement</p>
            <h2>Need a mission-specific configuration?</h2>
            <p>
              THANOS supports application-specific UAV design, payload integration, prototyping and
              manufacturing programmes.
            </p>
          </div>
          <Link className="btn btn-primary" to="/custom-drone-design">
            Discuss custom design
          </Link>
        </div>
      </section>

      {compare.length ? (
        <div className="compare-tray" role="region" aria-label="Comparison selection">
          <div className="compare-tray-items">
            {compare.map((slug) => (
              <button
                key={slug}
                className="compare-chip"
                type="button"
                aria-label={`Remove ${products[slug].name} from comparison`}
                onClick={() => toggleCompare(slug)}
              >
                {products[slug].name} <span aria-hidden="true">×</span>
              </button>
            ))}
          </div>
          <div className="compare-tray-actions">
            <button className="compare-clear" type="button" onClick={() => setCompare([])}>
              Clear
            </button>
            <a className="btn btn-primary" href="#compare-systems">
              Compare ({compare.length})
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
