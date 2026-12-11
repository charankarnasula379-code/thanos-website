import fs from 'fs';
import path from 'path';

const dirs = ['src/pages', 'src/components', 'src/data'];
let count = 0;

for (const dir of dirs) {
  for (const file of fs.readdirSync(dir)) {
    if (!/\.(jsx|js)$/.test(file)) continue;
    const p = path.join(dir, file);
    let src = fs.readFileSync(p, 'utf8');
    const before = src;
    src = src.replace(/\/assets\/([a-zA-Z0-9._-]+)\.(png|jpg)/g, (m, name, ext) => {
      if (name === 'thanos-logo-white') return m; // keep PNG logo for favicon
      return `/assets/${name}.webp`;
    });
    if (src !== before) {
      fs.writeFileSync(p, src);
      count++;
      console.log(`updated ${p}`);
    }
  }
}
console.log(`${count} files updated`);
