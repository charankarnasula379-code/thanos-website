import fs from 'fs';
import path from 'path';
import { products } from '../src/data/products.js';

const DIST = path.resolve('dist');

const BASE_META = {
  '/': {
    title: 'THANOS Technologies | Engineering Advanced Unmanned Systems',
    description:
      'THANOS Technologies engineers unmanned aerial platforms for defence, agriculture, enterprise and beyond.',
  },
  '/about': {
    title: 'About Us | THANOS Technologies',
    description:
      'THANOS Technologies is an Indian unmanned systems manufacturer in Hyderabad. In-house design, testing and production for defence, agriculture, surveillance and logistics.',
  },
  '/technology': {
    title: 'Our Technology | THANOS Technologies',
    description:
      'Explore THANOS Technologies research and engineering focus: autonomy, firmware, modular payloads, EW resilience, advanced materials, batteries and high-performance UAVs.',
  },
  '/products': {
    title: 'Our Products | THANOS Technologies',
    description:
      'Explore THANOS Technologies drone platforms: surveillance, FPV, heavy-lift logistics, agricultural spraying, training and ground control systems.',
  },
  '/products/compare': {
    title: 'Compare Platforms | THANOS Technologies',
    description:
      'Compare THANOS unmanned platforms side by side: payload, flight time, range, certification and specifications.',
  },
  '/contact': {
    title: 'Contact Us | THANOS Technologies',
    description:
      'Contact THANOS Technologies for drone products, custom UAV engineering, contract manufacturing and business enquiries.',
  },
  '/contract-manufacturing': {
    title: 'Contract Manufacturing | THANOS Technologies',
    description:
      'THANOS Technologies — Contract Manufacturing. UAV and subsystem assembly, manufacturing integration, testing and production support.',
  },
  '/custom-drone-design': {
    title: 'Custom Drone Design | THANOS Technologies',
    description:
      'THANOS Technologies — Custom Drone Design. Application-specific UAV design, development, prototyping and integration.',
  },
  '/privacy-policy': {
    title: 'Privacy Notice | THANOS Technologies',
    description:
      'How THANOS Technologies handles enquiries submitted through its corporate website.',
  },
};

function outputPathFor(route) {
  if (route === '/') return path.join(DIST, 'index.html');
  if (route.startsWith('/products/')) {
    return path.join(DIST, route.replace(/^\//, '') + '.html');
  }
  return path.join(DIST, route.replace(/^\//, '') + '.html');
}

function metaFor(route) {
  if (BASE_META[route]) return BASE_META[route];
  const slug = route.split('/').pop();
  const product = products[slug];
  if (product) {
    return {
      title: `${product.name} | THANOS Technologies`,
      description: product.description,
    };
  }
  return {
    title: 'THANOS Technologies',
    description: 'THANOS Technologies',
  };
}

const routes = Object.keys(BASE_META);
for (const slug of Object.keys(products)) routes.push(`/products/${slug}`);

for (const route of routes) {
  const file = outputPathFor(route);
  if (!fs.existsSync(file)) {
    console.warn(`missing prerendered file for ${route}: ${file}`);
    continue;
  }
  let html = fs.readFileSync(file, 'utf8');
  const meta = metaFor(route);
  // Replace <title>...</title>
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`);
  // Replace meta description content
  html = html.replace(
    /(<meta name="description" content=")[^"]*(")/,
    `$1${meta.description}$2`,
  );
  // Point canonical and og:url at the specific page
  const canonicalUrl = `https://www.thanos.in${route === '/' ? '/' : route}`;
  html = html.replace(
    /(<link rel="canonical" href=")[^"]*(")/,
    `$1${canonicalUrl}$2`,
  );
  html = html.replace(
    /(<meta property="og:url" content=")[^"]*(")/,
    `$1${canonicalUrl}$2`,
  );
  fs.writeFileSync(file, html);
  console.log(`updated SEO for ${route}`);
}
