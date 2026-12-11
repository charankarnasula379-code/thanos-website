import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const dir = 'public/assets';
const files = fs.readdirSync(dir).filter((f) => /\.(png|jpe?g)$/i.test(f));
const dims = {};

for (const file of files) {
  const src = path.join(dir, file);
  const meta = await sharp(src).metadata();
  dims[file] = { width: meta.width, height: meta.height };

  // Keep small UI assets (logo) as PNG for favicon compatibility.
  if (file === 'thanos-logo-white.png') continue;

  const out = src.replace(/\.(png|jpe?g)$/i, '.webp');
  if (!fs.existsSync(out)) {
    await sharp(src).webp({ quality: 82 }).toFile(out);
    console.log(`converted ${file} -> ${path.basename(out)}`);
  }
}

fs.writeFileSync('image-dimensions.json', JSON.stringify(dims, null, 2));
console.log('wrote image-dimensions.json');
