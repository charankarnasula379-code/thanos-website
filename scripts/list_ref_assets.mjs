import fs from 'fs';
for (const file of ['technology.html', 'index.html', 'about.html', 'contact.html']) {
  const html = fs.readFileSync(`reference_pages/${file}`, 'utf8');
  const srcs = [...html.matchAll(/assets\/[a-zA-Z0-9._-]+/g)].map((m) => m[0]);
  console.log(file, [...new Set(srcs)].join('\n  '));
}
