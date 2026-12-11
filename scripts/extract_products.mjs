import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const refDir = path.join(rootDir, 'reference_pages');

const productFiles = fs.readdirSync(refDir).filter(f => f.startsWith('product-') && f.endsWith('.html'));

function decode(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&rsquo;/g, '\u2019')
    .replace(/&lsquo;/g, '\u2018')
    .replace(/&mdash;/g, '\u2014')
    .replace(/&ndash;/g, '\u2013')
    .replace(/&nbsp;/g, ' ');
}

const result = {};

for (const file of productFiles) {
  const html = fs.readFileSync(path.join(refDir, file), 'utf-8');
  const slug = file.replace('product-', '').replace('.html', '');
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);

  const heroCopyMatch = html.match(/<div class="interior-copy">([\s\S]*?)<\/div><div class="product-detail-media">/);
  const heroCopy = heroCopyMatch ? heroCopyMatch[1] : '';

  const labelMatch = heroCopy.match(/<div class="section-label">([\s\S]*?)<\/div>/);
  const h1Match = heroCopy.match(/<h1>([\s\S]*?)<\/h1>/);
  const pMatch = heroCopy.match(/<p>([\s\S]*?)<\/p>/);

  const statMatches = [...heroCopy.matchAll(/<div class="rc2-stat"><b>([\s\S]*?)<\/b><span>([\s\S]*?)<\/span><\/div>/g)];
  const stats = statMatches.map(m => ({ label: decode(m[1].trim()), value: decode(m[2].trim()) }));

  const imgMatch = html.match(/<div class="product-detail-media">\s*<img[^>]*alt="([^"]*)"[^>]*src="([^"]*)"/);
  const mainImage = imgMatch ? { alt: imgMatch[1], src: imgMatch[2] } : null;

  // Spec table
  const specBlockMatch = html.match(/<div class="spec-table">([\s\S]*?)<\/div><\/section>/);
  const specBlock = specBlockMatch ? specBlockMatch[1] : '';
  const specMatches = [...specBlock.matchAll(/<div><span>([\s\S]*?)<\/span><strong>([\s\S]*?)<\/strong><\/div>/g)];
  const specs = specMatches.map(m => ({ label: decode(m[1].trim()), value: decode(m[2].trim()) }));

  // Enquire product slug
  const enquireMatch = html.match(/contact\.html\?product=([a-z0-9\-]+)/);
  const enquireSlug = enquireMatch ? enquireMatch[1] : slug;

  // More products
  const miniMatch = html.match(/<div class="mini-products">([\s\S]*?)<\/div><div class="v10-range-link">/);
  const mini = miniMatch ? miniMatch[1] : '';
  const miniCards = [...mini.matchAll(/<a class="catalogue-card" href="([^"]+)">[\s\S]*?<span class="small-overline">([\s\S]*?)<\/span>[\s\S]*?<img[^>]*alt="([^"]*)"[^>]*src="([^"]*)"[\s\S]*?<h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)].map(m => ({
    href: m[1],
    overline: decode(m[2].trim()),
    alt: m[3],
    src: m[4],
    name: decode(m[5].trim()),
    description: decode(m[6].trim())
  }));

  // Catalogue overline from products page (e.g. DEFENCE label)
  const flagMatch = html.match(/<span class="rc2-flag[^"]*">([^<]*)<\/span>/);

  result[slug] = {
    slug,
    file,
    title: titleMatch ? titleMatch[1] : '',
    label: labelMatch ? decode(labelMatch[1].trim()) : '',
    name: h1Match ? decode(h1Match[1].trim()) : '',
    description: pMatch ? decode(pMatch[1].trim()) : '',
    stats,
    mainImage,
    specs,
    enquireSlug,
    miniCards
  };
}

fs.writeFileSync(path.join(rootDir, 'products-data.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
