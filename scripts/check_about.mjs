import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: 'new',
});

const sizes = [
  { name: '1440', width: 1440, height: 900 },
  { name: '768', width: 768, height: 900 },
  { name: '390', width: 390, height: 844 },
  { name: '360', width: 360, height: 800 },
];

for (const size of sizes) {
  const page = await browser.newPage();
  await page.setViewport({ width: size.width, height: size.height });
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto('http://localhost:4173/about', { waitUntil: 'networkidle0' });
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach((img) => {
      img.loading = 'eager';
    });
    await Promise.all(
      [...document.images].map((img) =>
        img.complete ? null : new Promise((resolve) => img.addEventListener('load', resolve, { once: true })),
      ),
    );
  });
  const info = await page.evaluate(() => {
    const headings = [...document.querySelectorAll('h1,h2,h3')].map((h) => ({
      level: h.tagName,
      text: h.innerText.trim(),
    }));
    const root = document.documentElement;
    const broken = [...document.images].filter((img) => !img.complete || img.naturalWidth === 0);
    const hero = document.querySelector('.about-hero');
    const body = document.querySelector('.about-story');
    return {
      title: document.title,
      h1: headings.filter((h) => h.level === 'H1'),
      h2: headings.filter((h) => h.level === 'H2').map((h) => h.text),
      h3: headings.filter((h) => h.level === 'H3').map((h) => h.text),
      overflow: root.scrollWidth - root.clientWidth,
      broken: broken.map((img) => img.src),
      bg: hero ? getComputedStyle(hero.closest('.about-v2')).backgroundColor : null,
      heroFont: hero ? getComputedStyle(hero.querySelector('h1')).fontFamily : null,
      storyDisplay: body ? getComputedStyle(body).display : null,
      screens: document.querySelectorAll('.about-specbar > div').length,
      awards: document.querySelectorAll('.award-ledger tbody tr').length,
      orgs: document.querySelectorAll('.org-row li').length,
    };
  });
  await page.screenshot({ path: `qa-screens/about-${size.name}.png`, fullPage: true });
  console.log(size.name, JSON.stringify({ ...info, errors }, null, 2));
  await page.close();
}

await browser.close();
