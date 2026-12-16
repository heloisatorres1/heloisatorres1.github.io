import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { EXPLAINERS } from '../src/content.mjs';

const LOCALES = [
  { path: 'en/', code: 'en', suffix: 'en' },
  { path: 'pt-BR/', code: 'pt-BR', suffix: 'pt-BR' },
];

const dialog = (page) => page.locator('#explain-dialog');
const counter = (page) => dialog(page).locator('.explain-count');
const visibleStep = (page) => dialog(page).locator('.explain-step:not([hidden])');

async function openDemo(page, path = 'en/') {
  await page.goto(path);
  await page.locator('#automation-demo .explain-open').click();
  await expect(dialog(page)).toBeVisible();
}

for (const l of LOCALES) {
  test(`explain: demo opens a window on the page with step 1 of 5 (${l.suffix}) @mobile`, async ({ page, context }) => {
    await page.goto(l.path);
    const url = page.url();
    await page.locator('#automation-demo .explain-open').click();
    await expect(dialog(page)).toBeVisible();
    await expect(dialog(page).locator('h2')).toHaveText(EXPLAINERS['automation-demo'][l.code].title);
    await expect(counter(page)).toHaveText('1 / 5');
    expect(page.url()).toBe(url);
    expect(context.pages()).toHaveLength(1);
  });
}

test('explain: Next, Back, dots and arrow keys move between steps', async ({ page }) => {
  await openDemo(page);
  const back = dialog(page).locator('.explain-back');
  const next = dialog(page).locator('.explain-next');
  await expect(back).toBeDisabled();
  await next.click();
  await expect(counter(page)).toHaveText('2 / 5');
  await page.keyboard.press('ArrowRight');
  await expect(counter(page)).toHaveText('3 / 5');
  await page.keyboard.press('ArrowLeft');
  await expect(counter(page)).toHaveText('2 / 5');
  await dialog(page).locator('.explain-dots button').nth(4).click();
  await expect(counter(page)).toHaveText('5 / 5');
  await expect(next).toBeDisabled();
  await expect(dialog(page).locator('.explain-dots button').nth(4)).toHaveAttribute('aria-current', 'step');
});

test('explain: switching to Technical keeps the step and shows the technical text', async ({ page }) => {
  await openDemo(page);
  const steps = EXPLAINERS['automation-demo'].steps;
  await dialog(page).locator('.explain-dots button').nth(2).click();
  await expect(visibleStep(page).locator('h3')).toHaveText(steps[2].en.simple.title);
  await dialog(page).getByText('Technical', { exact: true }).click();
  await expect(counter(page)).toHaveText('3 / 5');
  await expect(visibleStep(page).locator('h3')).toHaveText(steps[2].en.tech.title);
  await dialog(page).getByText('Simple', { exact: true }).click();
  await expect(visibleStep(page).locator('h3')).toHaveText(steps[2].en.simple.title);
});

test('explain: a new opening starts again at step 1', async ({ page }) => {
  await openDemo(page);
  await dialog(page).locator('.explain-next').click();
  await page.keyboard.press('Escape');
  await page.locator('#automation-demo .explain-open').click();
  await expect(counter(page)).toHaveText('1 / 5');
});

test('explain: Escape and Close return focus to the button without scrolling @mobile', async ({ page }) => {
  await page.goto('en/');
  const opener = page.locator('#automation-demo .explain-open');
  await opener.scrollIntoViewIfNeeded();
  const y = await page.evaluate(() => scrollY);
  await opener.click();
  await page.keyboard.press('Escape');
  await expect(dialog(page)).toBeHidden();
  await expect(opener).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(y);
  await opener.click();
  await dialog(page).locator('.explain-close').click();
  await expect(dialog(page)).toBeHidden();
  await expect(opener).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(y);
});

test('explain: without JavaScript there are no Explain buttons to click', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('en/');
  await expect(page.locator('.explain-open')).not.toHaveCount(0);
  for (const b of await page.locator('.explain-open').all()) await expect(b).toBeHidden();
  await context.close();
});

test('explain: the open window has no serious accessibility violations', async ({ page }) => {
  await openDemo(page);
  const results = await new AxeBuilder({ page }).include('#explain-dialog').analyze();
  expect(results.violations.filter((v) => ['critical', 'serious'].includes(v.impact)).map((v) => v.id)).toEqual([]);
});

/* ---------- Task 2: real pictures, code and report inside the window ---------- */

const tab = (page, name) => dialog(page).getByRole('tab', { name });

test('explain: technical view shows the tools, the real test code and the report inside the window', async ({ page, context }) => {
  const e = EXPLAINERS['automation-demo'];
  await openDemo(page);
  await dialog(page).getByText('Technical', { exact: true }).click();
  await expect(dialog(page).locator('.explain-tools li')).toHaveText(e.tools);
  await tab(page, 'Test code').click();
  const firstLine = readFileSync(`src/explainers/${e.code}`, 'utf8').split('\n')[0];
  await expect(dialog(page).locator('.explain-code code')).toContainText(firstLine);
  await expect(dialog(page).locator('.explain-code code')).toContainText("test('Player completes a Medium level");
  await tab(page, 'Test report').click();
  const frame = page.frameLocator('#explain-dialog iframe.explain-report');
  await expect(frame.getByText('Player completes a Medium level').first()).toBeVisible();
  expect(context.pages()).toHaveLength(1);
  // Back to Simple: the technical tabs go away and the walkthrough returns.
  await dialog(page).getByText('Simple', { exact: true }).click();
  await expect(tab(page, 'Test code')).toBeHidden();
  await expect(dialog(page).locator('.explain-tools')).toBeHidden();
  await expect(counter(page)).toBeVisible();
});

test('explain: the report is loaded only when its tab is opened', async ({ page }) => {
  await openDemo(page);
  await expect(dialog(page).locator('iframe.explain-report')).not.toHaveAttribute('src', /./);
});

test('explain: every picture in the demo walkthrough loads @subpath', async ({ page }) => {
  await openDemo(page, 'en/');
  const steps = EXPLAINERS['automation-demo'].steps;
  expect(steps.filter((s) => s.pic).length, 'steps with a real picture').toBe(4);
  for (let i = 0; i < steps.length; i++) {
    await dialog(page).locator('.explain-dots button').nth(i).click();
    if (!steps[i].pic) continue;
    const img = dialog(page).locator('.explain-media img');
    await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true);
    await expect(img).toHaveAttribute('alt', /\S/);
  }
});

test('explain: only the GitHub link in the window opens a new tab', async ({ page }) => {
  await openDemo(page);
  await dialog(page).getByText('Technical', { exact: true }).click();
  const links = dialog(page).locator('a[target="_blank"]');
  await expect(links).toHaveCount(1);
  await expect(links).toHaveAttribute('href', EXPLAINERS['automation-demo'].github);
});

/* ---------- Task 3: the three "any software" skills ---------- */

const SKILLS = ['test-design', 'root-cause-analysis', 'qa-evidence'];

async function openSkill(page, id, path = 'en/') {
  await page.goto(path);
  await page.locator('.skills-all > summary').click(); // the 12-skill list starts folded
  const row = page.locator('.skill-item', { has: page.locator(`code:text-is("${id}")`) });
  await row.locator('summary').click();
  await row.locator('.explain-open').click();
  await expect(dialog(page)).toBeVisible();
}

for (const l of LOCALES) {
  for (const id of SKILLS) {
    test(`explain: ${id} opens from its skill card with its own steps (${l.suffix})`, async ({ page }) => {
      await openSkill(page, id, l.path);
      const e = EXPLAINERS[id];
      await expect(dialog(page).locator('h2')).toHaveText(e[l.code].title);
      await expect(counter(page)).toHaveText(`1 / ${e.steps.length}`);
      await expect(dialog(page).locator('.explain-dots button')).toHaveCount(e.steps.length);
    });
  }
}

test('explain: every picture in the skill walkthroughs loads, with a description', async ({ page }) => {
  for (const id of SKILLS) {
    await openSkill(page, id);
    const steps = EXPLAINERS[id].steps;
    expect(steps.some((s) => s.pic), `${id} has at least one real picture`).toBe(true);
    for (let i = 0; i < steps.length; i++) {
      await dialog(page).locator('.explain-dots button').nth(i).click();
      if (!steps[i].pic) continue;
      const img = dialog(page).locator('.explain-media img');
      await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0), { message: `${id} step ${i + 1}` }).toBe(true);
      await expect(img).toHaveAttribute('alt', /\S/);
    }
  }
});

test('explain: the numbers shown match the repo results', async () => {
  const all = (id) => JSON.stringify(EXPLAINERS[id]);
  expect(all('root-cause-analysis')).toContain('60/60');
  expect(all('root-cause-analysis')).toContain('46/60');
  expect(all('test-design')).toContain('54');
  expect(all('test-design')).toContain('13');
});

test('explain: qa-evidence shows the full QA report inside the window', async ({ page }) => {
  await openSkill(page, 'qa-evidence');
  await dialog(page).getByText('Technical', { exact: true }).click();
  await tab(page, EXPLAINERS['qa-evidence'].en.report).click();
  const frame = page.frameLocator('#explain-dialog iframe.explain-report');
  await expect(frame.getByText('BUG-002').first()).toBeVisible();
});

test('explain: no excerpt or copied report contains a personal path or e-mail', async () => {
  const { readdirSync, statSync } = await import('node:fs');
  const files = [];
  const walk = (dir) => readdirSync(dir).forEach((f) => {
    const p = `${dir}/${f}`;
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(txt|html|json|md|diff|csv)$/.test(p)) files.push(p);
  });
  walk('src/explainers');
  walk('public/demos/qa-skills-report');
  expect(files.length).toBeGreaterThan(4);
  for (const f of files) expect(readFileSync(f, 'utf8'), f).not.toMatch(/C:\\Users|C:\/Users|\/Users\/|heloi|@gmail|AppData/i);
});

/* ---------- Task 4: a how-it-works diagram in every skill card ---------- */

import { QA_SKILLS, SKILL_FLOWS } from '../src/content.mjs';

for (const l of LOCALES) {
  test(`flows: every skill card shows its how-it-works diagram (${l.suffix}) @mobile`, async ({ page }) => {
    await page.goto(l.path);
    await page.locator('.skills-all > summary').click(); // the 12-skill list starts folded
    const names = [...QA_SKILLS.any, ...QA_SKILLS.games];
    expect(Object.keys(SKILL_FLOWS).sort()).toEqual([...names].sort());
    for (const name of names) {
      const row = page.locator('.skill-item', { has: page.locator(`code:text-is("${name}")`) });
      await row.locator('summary').click();
      const f = SKILL_FLOWS[name][l.code];
      await expect(row.locator('.skill-flow .flow-text'), name).toHaveText(f.steps.map((st) => st[0]));
      // Each step says how it is done, in a sentence.
      await expect(row.locator('.skill-flow .flow-how'), name).toHaveText(f.steps.map((st) => st[1]));
      // And the card ends with a real result from an example run.
      await expect(row.locator('.skill-result'), name).toContainText(f.result.where);
      await expect(row.locator('.skill-result'), name).toContainText(f.result.text);
      expect(f.steps.length, `${name}: 3 to 5 steps`).toBeGreaterThanOrEqual(3);
      expect(f.steps.length).toBeLessThanOrEqual(5);
      // The diagram stays inside its card.
      const card = await row.boundingBox();
      const diagram = await row.locator('.skill-flow').boundingBox();
      expect(diagram.x + diagram.width, name).toBeLessThanOrEqual(card.x + card.width + 1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

/* ---------- Task 5: captioned videos in a Watch tab ---------- */

const IDS = Object.keys(EXPLAINERS);

for (const l of LOCALES) {
  test(`explain: the Watch tab plays each video in ${l.suffix} @subpath`, async ({ page }) => {
    for (const id of IDS) {
      await page.goto(l.path);
      // Open from wherever the button lives: the demo box, a team card, or a (closed) skill card.
      const row = page.locator('.skill-item', { has: page.locator(`code:text-is("${id}")`) });
      if (await row.count()) {
        await page.locator('.skills-all > summary').click(); // the 12-skill list starts folded
        await row.locator('summary').click();
      }
      await page.locator(`.explain-open[data-explain="${id}"]`).click();
      await dialog(page).locator('[role=tab][data-tab=watch]').click();
      const video = dialog(page).locator('video');
      await expect(video).toHaveAttribute('src', new RegExp(`media/explainers/${id}-${l.code}\\.mp4$`));
      await expect.poll(() => video.evaluate((v) => v.readyState), { message: id }).toBeGreaterThanOrEqual(1);
      const d = await video.evaluate((v) => v.duration);
      expect(d, `${id} duration`).toBeGreaterThan(20);
      expect(d, `${id} duration`).toBeLessThan(50);
      expect(await video.evaluate((v) => v.muted || !v.mozHasAudio), 'silent').toBe(true);
    }
  });
}

test('explain: the Watch tab is there in the Simple view too', async ({ page }) => {
  await openDemo(page);
  await expect(dialog(page).locator('[role=tab][data-tab=watch]')).toBeVisible();
});

test('explain: with reduced motion the video does not start by itself', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openDemo(page);
  await dialog(page).locator('[role=tab][data-tab=watch]').click();
  const video = dialog(page).locator('video');
  await expect.poll(() => video.evaluate((v) => v.readyState)).toBeGreaterThanOrEqual(1);
  expect(await video.evaluate((v) => v.paused)).toBe(true);
});

test('explain: closing the window stops and removes the video', async ({ page }) => {
  await openDemo(page);
  await dialog(page).locator('[role=tab][data-tab=watch]').click();
  await expect(dialog(page).locator('video')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(dialog(page).locator('video')).toHaveCount(0);
});

test('explain: each video file is small enough (3 MB at most)', async () => {
  const { statSync } = await import('node:fs');
  for (const id of IDS) for (const l of LOCALES) {
    const size = statSync(`public/media/explainers/${id}-${l.code}.mp4`).size;
    expect(size, `${id}-${l.code}`).toBeLessThanOrEqual(3 * 1024 * 1024);
  }
});

/* ---------- Final review fixes ---------- */

test('explain: keyboard focus stays in the window when Next or Back turns off', async ({ page }) => {
  await openDemo(page);
  await dialog(page).locator('.explain-next').focus();
  for (let i = 0; i < 4; i++) await page.keyboard.press('Enter');
  await expect(counter(page)).toHaveText('5 / 5');
  expect(await page.evaluate(() => !!document.activeElement.closest('#explain-dialog'))).toBe(true);
  await page.keyboard.press('ArrowLeft');
  await expect(counter(page)).toHaveText('4 / 5');
  await dialog(page).locator('.explain-back').focus();
  for (let i = 0; i < 3; i++) await page.keyboard.press('Enter');
  await expect(counter(page)).toHaveText('1 / 5');
  expect(await page.evaluate(() => !!document.activeElement.closest('#explain-dialog'))).toBe(true);
});

test('explain: clicking empty space inside the window keeps it open; clicking outside closes it', async ({ page }) => {
  await openDemo(page);
  const box = await dialog(page).boundingBox();
  await page.mouse.click(box.x + 6, box.y + box.height / 2); // the window's own padding
  await expect(dialog(page)).toBeVisible();
  const step = await dialog(page).locator('.explain-step').boundingBox();
  await page.mouse.click(box.x + box.width / 2, step.y - 8); // the gap above the step
  await expect(dialog(page)).toBeVisible();
  await page.mouse.click(5, 5); // the dark area outside
  await expect(dialog(page)).toBeHidden();
});
