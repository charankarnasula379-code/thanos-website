import fs from 'fs';
import path from 'path';
import { render } from '../dist-server/entry-server.js';

const DIST = path.resolve('dist');

const ROUTES = [
  '/',
  '/about',
  '/technology',
  '/products',
  '/products/compare',
  '/products/uluka-x5',
  '/products/uluka-x3',
  '/products/aja',
  '/products/fpv-uav1',
  '/products/fpv-r2d2',
  '/products/gaja-20',
  '/products/gaja-30',
  '/products/syena-h10i',
  '/products/training-2kg',
  '/products/training-35kg',
  '/products/hybrid-vtol',
  '/products/thanos-gcs',
  '/custom-drone-design',
  '/contract-manufacturing',
  '/contact',
  '/privacy-policy',
];

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

function outputPath(route) {
  if (route === '/') return path.join(DIST, 'index.html');
  return path.join(DIST, `${route.replace(/^\//, '')}.html`);
}

for (const route of ROUTES) {
  const appHtml = render(route);
  const html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  const file = outputPath(route);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`prerendered ${route} (${appHtml.length} chars)`);
}

// Custom 404 page.
const notFoundHtml = template.replace(
  '<div id="root"></div>',
  `<div id="root">${render('/__not_found__')}</div>`,
);
fs.writeFileSync(path.join(DIST, '404.html'), notFoundHtml);
console.log('prerendered /404');
