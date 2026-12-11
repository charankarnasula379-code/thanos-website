import fs from 'fs';
import path from 'path';
import { products } from '../src/data/products.js';

const DIST = path.resolve('dist');

function outputPathFor(slug) {
  return path.join(DIST, 'products', `${slug}.html`);
}

for (const slug of Object.keys(products)) {
  const file = outputPathFor(slug);
  if (!fs.existsSync(file)) {
    console.warn(`missing product file for ${slug}: ${file}`);
    continue;
  }
  let html = fs.readFileSync(file, 'utf8');
  const product = products[slug];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `https://www.thanos.in${product.image}`,
    brand: { '@type': 'Brand', name: 'THANOS' },
    offers: {
      '@type': 'Offer',
      price: product.stats.find((s) => s.label === 'Price')?.value || 'On Request',
      priceCurrency: 'INR',
    },
  };
  const script = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`;
  if (!html.includes('"@type":"Product"')) {
    html = html.replace('</head>', `${script}</head>`);
    fs.writeFileSync(file, html);
    console.log(`added Product JSON-LD for ${slug}`);
  }
}
