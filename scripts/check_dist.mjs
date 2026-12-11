import fs from 'fs';

const s = fs.readFileSync('dist/index.html', 'utf8');
console.log('unmanned:', /unmanned/i.test(s));
console.log(
  'nav hrefs:',
  (s.match(/href="\/(about|technology|products|contact)"/g) || []).join(' '),
);
console.log('root filled:', s.includes('<div id="root"><div class="site-shell">'));
console.log('h1 count:', (s.match(/<h1/g) || []).length);
console.log('header/nav/main/footer:', ['header', 'nav', 'main', 'footer'].map((t) => `<${t}`).map((t) => `${t}:${s.includes(t)}`).join(' '));
