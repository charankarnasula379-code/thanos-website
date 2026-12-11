import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const pages = [
  '/',
  '/about.html',
  '/technology.html',
  '/products.html',
  '/product-aja.html',
  '/product-fpv-r2d2.html',
  '/product-fpv-uav1.html',
  '/product-gaja-20.html',
  '/product-gaja-30.html',
  '/product-hybrid-vtol.html',
  '/product-syena-h10i.html',
  '/product-thanos-gcs.html',
  '/product-training-2kg.html',
  '/product-training-35kg.html',
  '/product-uluka-x3.html',
  '/product-uluka-x5.html',
  '/custom-drone-design.html',
  '/contract-manufacturing.html',
  '/contact.html',
  '/privacy-policy.html'
];

const referenceDir = path.join(rootDir, 'reference_pages');
fs.mkdirSync(referenceDir, { recursive: true });

const publicAssetsDir = path.join(rootDir, 'public', 'assets');
fs.mkdirSync(publicAssetsDir, { recursive: true });

async function downloadPages() {
  console.log('Downloading pages...');
  for (const page of pages) {
    const filename = page === '/' ? 'index.html' : page.replace(/^\//, '');
    const url = 'https://www.thanos.in' + page;
    try {
      const res = await fetch(url);
      if (!res.ok) {
        console.error(`Failed to fetch ${url}: ${res.status}`);
        continue;
      }
      const text = await res.text();
      fs.writeFileSync(path.join(referenceDir, filename), text, 'utf-8');
      console.log(`Saved ${filename} (${text.length} bytes)`);
    } catch (e) {
      console.error(`Error downloading ${url}:`, e);
    }
  }

  // Also download styles and scripts
  for (const file of ['styles.css', 'rc2-preview.css', 'script.js', 'robots.txt', 'sitemap.xml']) {
    try {
      const res = await fetch('https://www.thanos.in/' + file);
      if (res.ok) {
        const text = await res.text();
        fs.writeFileSync(path.join(referenceDir, file), text, 'utf-8');
        console.log(`Saved ${file} (${text.length} bytes)`);
      }
    } catch (e) {
      console.error(`Error downloading ${file}:`, e);
    }
  }
}

async function downloadAsset(assetPath) {
  const cleanPath = assetPath.replace(/^\//, '').replace(/^\.\//, '');
  const url = 'https://www.thanos.in/' + cleanPath;
  const dest = path.join(rootDir, 'public', cleanPath);
  fs.mkdirSync(path.dirname(dest), { recursive: true });

  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.log(`[Status ${res.status}] Could not download: ${url}`);
      return false;
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buffer);
    console.log(`Downloaded ${cleanPath} (${buffer.length} bytes)`);
    return true;
  } catch (e) {
    console.error(`Error downloading ${url}:`, e.message);
    return false;
  }
}

async function main() {
  await downloadPages();

  // Find all assets in downloaded html and css
  const assetSet = new Set([
    'assets/thanos-logo-white.png',
    'assets/gaja-30-authentic.png',
    'assets/gaja-20-authentic.png',
    'assets/syena-h10i-authentic.png',
    'assets/hybrid-vtol-authentic.png',
    'assets/uluka-x5-authentic.png',
    'assets/custom-design-ai.jpg',
    'assets/contract-manufacturing-option-b.png',
    'assets/v11-hero-poster.jpg',
    'assets/founder-pradeep.png',
    'assets/founder-prathyush.png',
    'assets/facility-pic-1.jpg',
    'assets/v11-tech-software.webp',
    'assets/v11-tech-autonomy.webp',
    'assets/v11-tech-payloads.webp',
    'assets/v11-tech-materials.webp',
    'assets/v11-tech-ew.webp',
    'assets/high-performance-hybrid-vtol-icy.webp',
    'assets/v11-tech-batteries.webp',
    'assets/v11-tech-swarm.webp',
    'assets/uluka-x3-authentic.png',
    'assets/aja-authentic.png',
    'assets/micro-fpv-1-authentic.png',
    'assets/micro-fpv-2-authentic.png',
    'assets/training-mini-authentic.png',
    'assets/training-main-authentic.png',
    'assets/thanos-gcs-authentic.png',
    'assets/design-lab-concept.jpg',
    'assets/custom-hexacopter-folded.webp',
    'assets/custom-hexacopter-open.webp',
    'assets/manufacturing-lab-concept.jpg',
    'assets/contact-us-aerial.jpg',
    'assets/hero-loop.mp4',
    'assets/hero-poster.jpg',
    'assets/agri-field-1.jpg',
    'assets/gaja-30.png',
    'assets/gaja30.png',
    'favicon.ico'
  ]);

  const files = fs.readdirSync(referenceDir);
  for (const f of files) {
    const content = fs.readFileSync(path.join(referenceDir, f), 'utf-8');
    const matches = content.match(/assets\/[a-zA-Z0-9_\-\.\/]+/g) || [];
    for (const m of matches) {
      assetSet.add(m);
    }
  }

  console.log(`Found ${assetSet.size} unique asset references to download.`);
  const results = {};
  for (const asset of assetSet) {
    const ok = await downloadAsset(asset);
    results[asset] = ok;
  }

  fs.writeFileSync(path.join(rootDir, 'asset-audit.json'), JSON.stringify(results, null, 2));
  console.log('Asset download finished. Audit written to asset-audit.json');
}

main();
