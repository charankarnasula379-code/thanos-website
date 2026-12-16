import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';
import { products } from '../src/data/products.js';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = 'http://localhost:3000';
const OUT = path.resolve('qa-screens');
fs.mkdirSync(OUT, { recursive: true });
for (const file of fs.readdirSync(OUT)) fs.rmSync(path.join(OUT, file), { force: true });

const productRoutes = Object.keys(products).map((slug) => [`product-${slug}`, `/products/${slug}`]);

const routes = [
  ['home', '/'],
  ['about', '/about'],
  ['technology', '/technology'],
  ['products', '/products'],
  ['compare', '/products/compare?ids=uluka-x5,gaja-30,syena-h10i'],
  ...productRoutes,
  ['custom-drone-design', '/custom-drone-design'],
  ['contract-manufacturing', '/contract-manufacturing'],
  ['contact', '/contact'],
  ['privacy', '/privacy-policy'],
  ['not-found', '/no-such-page'],
];

const viewports = [
  ['desktop-1440', 1440, 900],
  ['laptop-1366', 1366, 768],
  ['tablet-768', 768, 1024],
  ['mobile-390', 390, 844],
  ['small-360', 360, 800],
];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--hide-scrollbars'],
});

const report = [];

for (const [vpName, width, height] of viewports) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  const consoleErrors = [];
  const failed = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('requestfailed', (req) => {
    failed.push({ url: req.url(), error: req.failure()?.errorText });
  });

  for (const [name, route] of routes) {
    await page.goto(BASE + route, { waitUntil: 'networkidle0', timeout: 30000 });
    await page.evaluate(() => document.fonts.ready);

    // force all lazy images to load so full-page captures are complete
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
        img.loading = 'eager';
      });
      const step = Math.round(window.innerHeight * 0.8);
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
      await Promise.all(
        [...document.images].map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
              }),
        ),
      );
    });
    await new Promise((r) => setTimeout(r, 250));

    const metrics = await page.evaluate(() => {
      const doc = document.documentElement;
      const overflowing = [];
      document.querySelectorAll('body *').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.right > window.innerWidth + 1) {
          const style = getComputedStyle(el);
          if (style.position !== 'fixed') {
            overflowing.push({
              tag: el.tagName,
              cls: typeof el.className === 'string' ? el.className : '',
              right: Math.round(rect.right),
            });
          }
        }
      });
      const brokenImages = [...document.images]
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.currentSrc || img.getAttribute('src'));
      return {
        title: document.title,
        scrollWidth: doc.scrollWidth,
        innerWidth: window.innerWidth,
        scrollHeight: doc.scrollHeight,
        overflowing: overflowing.slice(0, 8),
        brokenImages,
      };
    });

    await page.screenshot({ path: path.join(OUT, `${vpName}--${name}.png`), fullPage: true });

    report.push({
      viewport: vpName,
      route,
      status: metrics.scrollWidth > metrics.innerWidth ? 'OVERFLOW' : 'ok',
      ...metrics,
    });
  }
  report.push({ viewport: vpName, consoleErrors, failed });
  await page.close();
}

await browser.close();
fs.writeFileSync('qa-report.json', JSON.stringify(report, null, 2));

const problems = report.filter(
  (r) =>
    r.status === 'OVERFLOW' ||
    (r.consoleErrors && r.consoleErrors.length) ||
    (r.failed && r.failed.length) ||
    (r.brokenImages && r.brokenImages.length),
);
console.log('Routes per viewport:', routes.length, '| Viewports:', viewports.length);
console.log('Screens saved to', OUT);
console.log('Problems:', JSON.stringify(problems, null, 2));
