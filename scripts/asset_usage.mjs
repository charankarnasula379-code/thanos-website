import fs from 'fs';
import path from 'path';

const files = fs.readdirSync('reference_pages').filter((f) => f.endsWith('.html'));
const used = new Map();
for (const file of files) {
  const html = fs.readFileSync(path.join('reference_pages', file), 'utf8');
  for (const m of html.matchAll(/assets\/[a-zA-Z0-9._-]+/g)) {
    if (!used.has(m[0])) used.set(m[0], new Set());
    used.get(m[0]).add(file);
  }
}
for (const [asset, pages] of [...used].sort()) {
  console.log(asset, '->', [...pages].join(', '));
}
const all = fs.readdirSync('public/assets').map((f) => `assets/${f}`);
console.log('\nUnused downloaded files:');
for (const asset of all.sort()) {
  if (!used.has(asset)) console.log(asset);
}
