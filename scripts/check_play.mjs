import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'new',
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://localhost:3000/products/syena-h10i', { waitUntil: 'networkidle0' });
const info = await page.evaluate(() => {
  const disc = document.querySelector('.play-disc');
  const rect = disc.getBoundingClientRect();
  const style = getComputedStyle(disc);
  return {
    rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
    display: style.display,
    border: style.border,
    color: style.color,
    background: style.backgroundColor,
    fontSize: style.fontSize,
    opacity: style.opacity,
  };
});
console.log(info);
const el = await page.$('.product-detail-media');
if (el) await el.screenshot({ path: 'qa-screens/check-play.png' });
await browser.close();
