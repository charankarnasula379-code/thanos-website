import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'new',
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://localhost:3000/products/syena-h10i', { waitUntil: 'networkidle0' });
const cards = await page.$$('.related-card');
if (cards[0]) await cards[0].screenshot({ path: 'qa-screens/check-related-card.png' });
await browser.close();
