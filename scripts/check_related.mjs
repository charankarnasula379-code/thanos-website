import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'new',
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto('http://localhost:3000/products/uluka-x5', { waitUntil: 'networkidle0' });
const cards = await page.$$('.related-card');
for (let i = 0; i < cards.length; i += 1) {
  await cards[i].screenshot({ path: `qa-screens/card-${i + 1}.png` });
}
const info = await page.evaluate(() =>
  [...document.querySelectorAll('.related-card')].map((card) => {
    const h3 = card.querySelector('h3');
    const r = h3.getBoundingClientRect();
    const cs = getComputedStyle(h3);
    return {
      text: h3.textContent,
      height: r.height,
      scrollHeight: h3.scrollHeight,
      width: r.width,
      font: cs.font,
      lineHeight: cs.lineHeight,
      overflow: cs.overflow,
      webkitLineClamp: cs.webkitLineClamp,
    };
  }),
);
console.log(JSON.stringify(info, null, 2));
await browser.close();
