import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'new',
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://localhost:3000/products/syena-h10i', { waitUntil: 'networkidle0' });
const info = await page.evaluate(() => {
  const h1 = document.querySelector('.product-detail-copy h1');
  return {
    text: h1.textContent,
    html: h1.innerHTML,
    displayed: h1.innerText,
  };
});
console.log(info);
await page.screenshot({ path: 'qa-screens/check-syena-hero.png' });

// skip link keyboard check
await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });
await page.keyboard.press('Tab');
const skip = await page.evaluate(() => {
  const el = document.activeElement;
  return { text: el.textContent.trim(), top: el.getBoundingClientRect().top, cls: el.className };
});
console.log(skip);
await browser.close();
