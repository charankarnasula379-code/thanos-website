import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const referenceDir = path.join(rootDir, 'reference_pages');

const files = fs.readdirSync(referenceDir).filter(f => f.endsWith('.html'));

const audit = {};

for (const file of files) {
  const content = fs.readFileSync(path.join(referenceDir, file), 'utf-8');
  
  // Extract title
  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';

  // Extract meta description
  const descMatch = content.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
  const description = descMatch ? descMatch[1] : '';

  // Extract main sections / containers
  const mainMatch = content.match(/<main[\s\S]*?<\/main>/i);
  const mainContent = mainMatch ? mainMatch[0] : content;

  // Extract headings
  const h1s = [...content.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
  const h2s = [...content.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
  const h3s = [...content.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map(m => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());

  // Extract images in page
  const imgs = [...content.matchAll(/<img[^>]*src=["']([^"']+)["'][^>]*alt=["']([^"']*)["']/gi)].map(m => ({
    src: m[1],
    alt: m[2]
  }));

  audit[file] = {
    title,
    description,
    h1s,
    h2s,
    h3s,
    images: imgs,
    hasForm: /<form/i.test(content),
    hasVideo: /<video/i.test(content) || /data-youtube/i.test(content)
  };
}

fs.writeFileSync(path.join(rootDir, 'pages-audit.json'), JSON.stringify(audit, null, 2));
console.log('Audit generated for', Object.keys(audit).length, 'pages.');
