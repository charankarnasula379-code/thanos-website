import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

const DIST = path.resolve('dist');
const ROUTES = [
  '/',
  '/about',
  '/technology',
  '/products',
  '/products/uluka-x5',
  '/products/uluka-x3',
  '/products/aja',
  '/products/fpv-uav1',
  '/products/fpv-r2d2',
  '/products/gaja-20',
  '/products/gaja-30',
  '/products/syena-h10i',
  '/products/training-2kg',
  '/products/training-35kg',
  '/products/hybrid-vtol',
  '/products/thanos-gcs',
  '/custom-drone-design',
  '/contract-manufacturing',
  '/contact',
  '/privacy-policy',
  '/__notfound__',
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.json': 'application/json',
};

function outputPathFor(route) {
  if (route === '/') return path.join(DIST, 'index.html');
  if (route === '/__notfound__') return path.join(DIST, '404.html');
  return path.join(DIST, route.replace(/^\//, '') + '.html');
}

function startServer() {
  const server = http.createServer((req, res) => {
    let urlPath = req.url.split('?')[0];
    if (urlPath === '/') urlPath = '/index.html';
    const filePath = path.join(DIST, urlPath);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    } else {
      res.writeHead(200, { 'Content-Type': MIME['.html'] });
      fs.createReadStream(path.join(DIST, 'index.html')).pipe(res);
    }
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

const EXe = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function main() {
  const server = await startServer();
  const port = server.address().port;
  const browser = await puppeteer.launch({
    executablePath: EXe,
    headless: 'new',
  });

  for (const route of ROUTES) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`http://127.0.0.1:${port}${route}`, { waitUntil: 'load' });
    try {
      await page.waitForSelector('main', { timeout: 10000 });
    } catch {
      console.warn(`main not found for ${route}`);
    }
    await new Promise((r) => setTimeout(r, 300));
    const html = await page.content();
    const outPath = outputPathFor(route);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html);
    console.log(`prerendered ${route} -> ${outPath}`);
    await page.close();
  }

  await browser.close();
  server.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
