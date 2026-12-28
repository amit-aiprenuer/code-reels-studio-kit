// Capture a crisp 1.5x retina screenshot of any website/GitHub repo for real_element proof shots.
// Usage: node engine/capture_screen.mjs <url> <out.jpg> [scrollY] [colorScheme: dark|light]
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const [url, outPath, scrollY = '0', colorScheme = 'light'] = process.argv.slice(2);
if (!url || !outPath) {
  console.error('Usage: node engine/capture_screen.mjs <url> <out.jpg> [scrollY] [dark|light]');
  process.exit(1);
}

fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
const opts = { headless: true, args: ['--disable-blink-features=AutomationControlled'] };
if (process.env.PLAYWRIGHT_CHROME && fs.existsSync(process.env.PLAYWRIGHT_CHROME)) {
  opts.executablePath = process.env.PLAYWRIGHT_CHROME;
} else {
  opts.channel = 'chrome';
}

let browser;
try {
  browser = await chromium.launch(opts);
} catch {
  delete opts.channel;
  browser = await chromium.launch(opts);
}

const ctx = await browser.newContext({
  viewport: { width: 1280, height: 860 },
  deviceScaleFactor: 1.5,
  colorScheme: colorScheme === 'dark' ? 'dark' : 'light',
});
const page = await ctx.newPage();
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => {});
await page.waitForTimeout(2200);
if (Number(scrollY) > 0) {
  await page.evaluate((y) => window.scrollTo(0, y), Number(scrollY));
  await page.waitForTimeout(700);
}
await page.screenshot({ path: outPath, type: 'jpeg', quality: 92 });
await browser.close();
console.log('[capture_screen] Saved:', outPath);
