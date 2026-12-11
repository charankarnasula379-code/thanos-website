import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'new',
});
const results = {};

// Mobile nav
{
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844 });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });
  const before = await page.$eval('.nav', (n) => getComputedStyle(n).display);
  await page.click('.menu-toggle');
  const after = await page.$eval('.nav', (n) => getComputedStyle(n).display);
  await Promise.all([page.waitForNavigation({ waitUntil: 'networkidle0' }), page.click('.nav a[href="/products"]')]);
  const afterNav = await page.$eval('.nav', (n) => getComputedStyle(n).display);
  results.mobileNav = { before, after, afterNav, url: page.url() };
  await page.close();
}

// Contact validation + prefill
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1024, height: 900 });
  await page.goto('http://localhost:3000/contact?product=syena-h10i', { waitUntil: 'networkidle0' });
  const reference = await page.$eval('.form-reference', (el) => el.textContent.replace(/\s+/g, ' ').trim()).catch(() => null);
  await page.click('.contact-form button[type="submit"]');
  await new Promise((r) => setTimeout(r, 300));
  const invalid = await page.evaluate(() => {
    const el = document.querySelector('input[name="name"]');
    return {
      nameInvalid: el.matches(':invalid'),
      status: document.querySelector('.form-status').textContent.trim(),
      focused: document.activeElement?.name,
    };
  });

  await page.type('input[name="name"]', 'QA Tester');
  await page.type('input[name="email"]', 'qa@example.com');
  await page.type('textarea[name="message"]', 'Testing the enquiry workflow.');
  await page.click('input[name="consent"]');

  await page.click('.contact-form button[type="submit"]');
  await new Promise((r) => setTimeout(r, 600));
  const valid = await page.evaluate(() => ({
    url: location.href,
    status: document.querySelector('.form-status').textContent.trim(),
    tone: document.querySelector('.form-status').className,
  }));
  results.contact = { reference, invalid, valid };
  await page.close();
}

// SYENA video
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/products/syena-h10i', { waitUntil: 'networkidle0' });
  const hasCover = (await page.$('.play-cover')) !== null;
  if (hasCover) {
    await page.click('.play-cover');
    await page.waitForSelector('.video-frame iframe', { timeout: 5000 }).catch(() => {});
  }
  const iframe = await page.$eval('.video-frame iframe', (el) => el.src).catch(() => null);
  results.video = { hasCover, iframe };
  await page.close();
}

console.log(JSON.stringify(results, null, 2));
await browser.close();
