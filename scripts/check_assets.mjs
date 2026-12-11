import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'new',
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

const failed = [];
page.on('response', (res) => {
  if (res.status() >= 400) failed.push({ status: res.status(), url: res.url() });
});

const routes = ['/', '/products', '/technology', '/products/syena-h10i'];
for (const route of routes) {
  await page.goto('http://localhost:3000' + route, { waitUntil: 'networkidle0' });
  await page.evaluate(async () => {
    const step = 400;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 2000));
  const imgs = await page.evaluate(() =>
    Array.from(document.images).map((i) => ({
      file: i.currentSrc.split('/').pop(),
      ok: i.complete && i.naturalWidth > 0,
      nw: i.naturalWidth,
    })),
  );
  const broken = imgs.filter((i) => !i.ok);
  console.log(route, 'broken:', JSON.stringify(broken));
}
console.log('HTTP failures:', JSON.stringify(failed, null, 2));
await browser.close();
