import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
import { EXPLAINERS, LOCALES as TEXT, TEAM_AUTOMATIONS } from '../src/content.mjs';

const LOCALES = [
  { path: 'en/', code: 'en' },
  { path: 'pt-BR/', code: 'pt-BR' },
];
const section = (page) => page.locator('#team-automations');
const dialog = (page) => page.locator('#explain-dialog');

for (const l of LOCALES) {
  test(`team: 6 automation cards in the owner's order, each with a flow, why it mattered and tools (${l.code}) @mobile`, async ({ page }) => {
    await page.goto(l.path);
    const cards = section(page).locator('.team-card');
    await expect(cards).toHaveCount(6);
    await expect(cards.locator('h4')).toHaveText(TEAM_AUTOMATIONS.map((a) => a[l.code].name));
    for (let i = 0; i < 6; i++) {
      const a = TEAM_AUTOMATIONS[i];
      const card = cards.nth(i);
      await expect(card.locator('.flow-text')).toHaveText(a[l.code].flow.map((s) => s[0]));
      await expect(card.locator('.flow-how')).toHaveText(a[l.code].flow.map((s) => s[1]));
      await expect(card.locator('.team-why')).toContainText(a[l.code].why);
      await expect(card.locator('.team-tools li')).toHaveText(a.tools);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });

  test(`team: says the examples are recreated with made-up data (${l.code})`, async ({ page }) => {
    await page.goto(l.path);
    await expect(section(page)).toContainText(TEXT[l.code].team.note);
  });
}

test('team: the section sits between the automation demo and the skill list', async ({ page }) => {
  await page.goto('en/');
  const order = await page.evaluate(() =>
    ['automation-demo', 'team-automations', 'qa-skills-list'].map((id) => {
      const all = [...document.querySelectorAll('[id]')];
      return all.indexOf(document.getElementById(id));
    }));
  expect(order[0]).toBeGreaterThan(-1);
  expect(order[0]).toBeLessThan(order[1]);
  expect(order[1]).toBeLessThan(order[2]);
});

/* ---------- recreated pictures ---------- */

const MOCKUPS = ['team-emote-message', 'team-bug-task', 'team-weekly-message', 'team-weekly-doc'];

test('team: the recreated pictures exist, carry the illustration label and use only made-up names', async () => {
  const files = readdirSync('scripts/mockups').filter((f) => f.endsWith('.html'));
  expect(files.map((f) => f.replace('.html', '')).sort()).toEqual([...MOCKUPS].sort());
  const sizes = JSON.parse(readFileSync('public/media/sizes.json', 'utf8'));
  const realPeople = /Kenneth|Rodrigo|Guilherme|Camila|Heloisa|Fortis/i;
  for (const name of MOCKUPS) {
    const html = readFileSync(`scripts/mockups/${name}.html`, 'utf8');
    expect(html, name).toContain('Illustration · made-up data');
    expect(html, name).not.toMatch(realPeople);
    expect(html, name).not.toMatch(/[\w.]+@[\w-]+\.\w+/); // no e-mail addresses
    expect(sizes[`explainers/${name}`], `${name} in sizes.json`).toBeTruthy();
    expect(readFileSync(`public/media/explainers/${name}.webp`).length).toBeGreaterThan(1000);
  }
});

/* ---------- Explain windows for the two automations with a walkthrough ---------- */

const WINDOWS = ['bug-report-emote', 'weekly-report'];
const card = (page, id) => section(page).locator('.team-card', { has: page.locator(`.explain-open[data-explain="${id}"]`) });

for (const l of LOCALES) {
  for (const id of WINDOWS) {
    test(`team: ${id} opens its own walkthrough and gives focus back to its card (${l.code})`, async ({ page }) => {
      await page.goto(l.path);
      const button = card(page, id).locator('.explain-open');
      await button.click();
      await expect(dialog(page)).toBeVisible();
      await expect(dialog(page).locator('h2')).toHaveText(EXPLAINERS[id][l.code].title);
      await expect(dialog(page).locator('.explain-count')).toHaveText(`1 / ${EXPLAINERS[id].steps.length}`);
      await page.keyboard.press('Escape');
      await expect(button).toBeFocused();
    });
  }
}

test('team: only the two Claude automations have an Explain button', async ({ page }) => {
  await page.goto('en/');
  const ids = await section(page).locator('.explain-open').evaluateAll((bs) => bs.map((b) => b.dataset.explain));
  expect(ids).toEqual(WINDOWS);
});

test('team: every picture in the two walkthroughs loads, with a description', async ({ page }) => {
  for (const id of WINDOWS) {
    await page.goto('en/');
    await card(page, id).locator('.explain-open').click();
    const steps = EXPLAINERS[id].steps;
    expect(steps.filter((s) => s.pic).length, `${id}: 2 recreated pictures`).toBe(2);
    for (let i = 0; i < steps.length; i++) {
      await dialog(page).locator('.explain-dots button').nth(i).click();
      if (!steps[i].pic) continue;
      const img = dialog(page).locator('.explain-media img');
      await expect.poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0), { message: `${id} step ${i + 1}` }).toBe(true);
      await expect(img).toHaveAttribute('alt', /\S/);
    }
  }
});
