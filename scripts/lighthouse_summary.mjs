import fs from 'fs';

const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
for (const [k, v] of Object.entries(d.categories)) console.log(k, v.score);
console.log('--- perf audits ---');
for (const [id, a] of Object.entries(d.audits)) {
  if (a.score === null || a.score === 1) continue;
  if (!d.categories.performance.auditRefs.some((r) => r.id === id)) continue;
  console.log(id, a.score, a.displayValue || '', '-', a.title);
}
