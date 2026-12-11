import fs from 'fs';

const css = fs.readFileSync(new URL('../reference_pages/styles.css', import.meta.url), 'utf-8');

// naive top-level splitter that keeps @media blocks intact
const rules = [];
let depth = 0, start = 0;
for (let i = 0; i < css.length; i++) {
  const c = css[i];
  if (c === '{') depth++;
  if (c === '}') {
    depth--;
    if (depth === 0) {
      rules.push(css.slice(start, i + 1).trim());
      start = i + 1;
    }
  }
}

const needles = process.argv.slice(2);
for (const rule of rules) {
  if (!rule) continue;
  if (needles.some(n => rule.includes(n))) {
    console.log(rule + '\n');
  }
}
