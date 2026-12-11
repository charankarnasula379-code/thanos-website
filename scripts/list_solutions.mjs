import fs from 'fs';
const html = fs.readFileSync('reference_pages/index.html', 'utf8');
const blocks = [...html.matchAll(/<a class="solution-card[\s\S]*?<\/a>/g)].map((m) => m[0]);
for (const block of blocks) {
  const img = block.match(/src="([^"]+)"/)?.[1];
  const title = block.match(/<h3>([^<]+)<\/h3>/)?.[1];
  console.log(title, '->', img);
}
