import fs from 'fs';

const raw = fs.readFileSync(process.argv[2]);
let s;
if (raw[0] === 0xff && raw[1] === 0xfe) s = raw.toString('utf16le');
else if (raw[1] === 0 && raw[3] === 0) s = raw.toString('utf16le');
else s = raw.toString('utf8');

console.log('bytes:', raw.length, 'chars:', s.length);
const i = s.indexOf('<div id="root"');
console.log(i >= 0 ? s.slice(i, i + 300) : 'no root div');
console.log('--- title ---');
console.log((s.match(/<title>[^<]*<\/title>/) || [])[0]);
console.log('--- canonical ---');
console.log((s.match(/<link rel="canonical"[^>]*>/) || [])[0]);
console.log('--- h1 count ---', (s.match(/<h1/g) || []).length);
console.log('--- unmanned heading ---', s.includes('OF UNMANNED SYSTEMS'));
