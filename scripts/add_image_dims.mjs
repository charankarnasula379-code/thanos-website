import fs from 'fs';
import path from 'path';

const dims = JSON.parse(fs.readFileSync('image-dimensions.json', 'utf8'));
const dimsByBase = {};
for (const [file, d] of Object.entries(dims)) {
  const base = file.replace(/\.(png|jpe?g)$/i, '');
  dimsByBase[base] = d;
}

const p = 'src/data/products.js';
let src = fs.readFileSync(p, 'utf8');
src = src.replace(
  /image: '\/assets\/([a-zA-Z0-9._-]+)\.webp',\n(\s*)imageAlt:/g,
  (m, base, indent) => {
    const d = dimsByBase[base];
    if (!d) return m;
    return `image: '/assets/${base}.webp',\n${indent}imageWidth: ${d.width},\n${indent}imageHeight: ${d.height},\n${indent}imageAlt:`;
  },
);
fs.writeFileSync(p, src);
console.log('products.js updated');
