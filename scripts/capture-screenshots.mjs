import { chromium } from 'playwright';
import { mkdir } from 'fs/promises';

const base = process.env.BASE_URL || 'http://localhost:4321';
const pages = ['/', '/about', '/experience'];
const outDir = 'screenshots';

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();

for (const theme of ['dark', 'light']) {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.addInitScript((t) => {
    localStorage.setItem('theme', t);
    document.documentElement.classList.toggle('dark', t === 'dark');
    document.documentElement.classList.toggle('light', t === 'light');
  }, theme);

  for (const path of pages) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    const name = path === '/' ? 'home' : path.slice(1);
    await page.screenshot({ path: `${outDir}/${name}-${theme}-desktop.png`, fullPage: true });
  }

  await context.close();
}

await browser.close();
console.log('Screenshots saved to', outDir);
