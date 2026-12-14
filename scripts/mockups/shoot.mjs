/**
 * Screenshots the recreated screens in scripts/mockups/ into public/media/explainers/<name>.webp
 * and records their sizes in public/media/sizes.json. The screens use made-up data only.
 * Run with: node scripts/mockups/shoot.mjs
 */
import { chromium } from '@playwright/test';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const DIR = resolve('scripts/mockups');
const sizes = JSON.parse(readFileSync('public/media/sizes.json', 'utf8'));
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1.5 });
for (const file of readdirSync(DIR).filter((f) => f.endsWith('.html'))) {
  const name = file.replace('.html', '');
  await page.goto(pathToFileURL(`${DIR}/${file}`).href);
  const png = await page.locator('.mock').screenshot();
  // Encode as WebP in the browser, as scripts/capture-media.mjs does.
  const webp = await page.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const c = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
    c.getContext('2d').drawImage(img, 0, 0);
    return { url: c.toDataURL('image/webp', 0.88), w: c.width, h: c.height };
  }, png.toString('base64'));
  writeFileSync(`public/media/explainers/${name}.webp`, Buffer.from(webp.url.split(',')[1], 'base64'));
  sizes[`explainers/${name}`] = [webp.w, webp.h];
  console.log(`${name}: ${webp.w}x${webp.h}`);
}
writeFileSync('public/media/sizes.json', `${JSON.stringify(sizes, null, 2)}\n`);
await browser.close();
