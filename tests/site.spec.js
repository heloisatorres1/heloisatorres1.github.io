import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';

const LOCALES = [
  { path: 'en/', lang: 'en', headline: 'I help teams deliver quality experiences.', resume: 'resume/resume-heloisa-oller-torres-en.pdf', other: 'Português (BR)' },
  { path: 'pt-BR/', lang: 'pt-BR', headline: 'Ajudo equipes a entregar experiências de qualidade.', resume: 'resume/curriculo-heloisa-oller-torres-pt-BR.pdf', other: 'English' },
];

for (const l of LOCALES) {
  test.describe(l.lang, () => {
    test(`renders in ${l.lang} with title, lang and alternates @subpath`, async ({ page }) => {
      const failed = [];
      page.on('requestfailed', (r) => failed.push(r.url()));
      page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
      await page.goto(l.path);
      await expect(page.locator('html')).toHaveAttribute('lang', l.lang);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(l.headline);
      await expect(page.locator('link[hreflang="en"]')).toHaveCount(1);
      await expect(page.locator('link[hreflang="pt-BR"]')).toHaveCount(1);
      // Every image is the right one and actually loads, from the root and from a subpath.
      for (const img of await page.locator('img').all()) {
        await img.scrollIntoViewIfNeeded();
        await expect.poll(() => img.evaluate((i) => i.complete && i.naturalWidth > 0), { message: await img.getAttribute('src') }).toBe(true);
      }
      expect(failed, 'failed requests').toEqual([]);
    });

    test(`résumé link serves the ${l.lang} PDF without phone or e-mail @subpath`, async ({ page, request }) => {
      await page.goto(l.path);
      const link = page.locator('.hero-actions a[download]');
      await expect(link).toHaveAttribute('href', `../${l.resume}`);
      const res = await request.get(new URL(l.resume, page.url().replace(l.path, '')).href);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toBe('application/pdf');
      const pdf = (await res.body()).toString('latin1');
      expect(pdf.startsWith('%PDF')).toBe(true);
      expect(pdf.match(/\/Type\s*\/Page(?!s)/g)?.length, 'the résumé fits on one page').toBe(1);
      // PDF text is compressed, so the check is done on the source the PDF is rendered from.
      const source = readFileSync('src/resume.mjs', 'utf8');
      expect(source, 'no phone number').not.toMatch(/\+\d{1,3}\s*\(?\d{2}\)?\s*\d{4,5}-?\d{4}/);
      expect(source, 'no e-mail address').not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/);
      expect(source).toContain('PIGGY: Hunt');
    });

    test(`every external link opens a working page (${l.lang})`, async ({ page, request }) => {
      test.setTimeout(120_000);
      await page.goto(l.path);
      const hrefs = [...new Set(await page.locator('a[href^="http"]').evaluateAll((as) => as.map((a) => a.href)))];
      expect(hrefs.length).toBeGreaterThan(10);
      for (const href of hrefs) {
        if (href.includes('linkedin.com')) continue; // LinkedIn refuses automated requests (status 999).
        // YouTube pages send headers too large for a plain request; its oEmbed endpoint confirms the video is public.
        const url = href.includes('youtube.com/watch') ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(href)}` : href;
        // GitHub rate-limits bursts (429) or answers busy (5xx); wait and retry instead of reporting a broken link.
        let res = await request.get(url);
        for (let wait = 5000; (res.status() === 429 || res.status() >= 500) && wait <= 20000; wait *= 2) {
          await page.waitForTimeout(wait);
          res = await request.get(url);
        }
        expect(res.status(), href).toBeLessThan(400);
      }
    });

    for (const start of [{ name: 'scrolled by hand', y: 1800 }, { name: 'from the Projects link', hash: '#projects' }]) {
      test(`switching language keeps the place, without scrolling, ${start.name} (${l.lang}) @mobile`, async ({ page }) => {
        await page.goto(l.path + (start.hash ?? ''));
        if (start.y) await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), start.y);
        // Wait until the start position is reached and the page has stopped moving: the #projects jump and
        // late layout changes (fonts, images) can land after load.
        await expect.poll(async () => {
          const a = await page.evaluate(() => window.scrollY);
          await page.waitForTimeout(250);
          const b = await page.evaluate(() => window.scrollY);
          const onProjects = !start.hash || (await page.evaluate(() => {
            const top = document.getElementById('projects').getBoundingClientRect().top;
            return top >= 0 && top <= 120;
          }));
          return a === b && b > 500 && onProjects;
        }, { timeout: 10_000 }).toBe(true);
        // The section being read (same rule as the page script) and where it sits on screen.
        const anchor = await page.evaluate(() => {
          let el = null;
          document.querySelectorAll('main [id]:not(#main), footer[id]').forEach((e) => { if (e.getBoundingClientRect().top <= 120) el = e; });
          return { id: el.id, top: el.getBoundingClientRect().top };
        });
        // A real mouse click: Playwright's click() would scroll the page to reach the sticky header first.
        const box = await page.getByRole('navigation', { name: /Language|Idioma/ }).getByRole('link', { name: l.other }).boundingBox();
        await Promise.all([page.waitForURL((u) => !u.pathname.endsWith(l.path)), page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)]);
        await page.waitForLoadState('load');
        const positions = [];
        for (let i = 0; i < 8; i++) {
          positions.push(await page.evaluate(() => window.scrollY));
          await page.waitForTimeout(60);
        }
        await expect(page.locator('html')).not.toHaveAttribute('lang', l.lang);
        // Arrives with the same section at the same place on screen (the languages differ in length, so the
        // raw scroll distance can differ), and does not animate there.
        const top = await page.evaluate((id) => document.getElementById(id).getBoundingClientRect().top, anchor.id);
        expect(Math.abs(top - anchor.top), `#${anchor.id} at ${top} vs ${anchor.top}`).toBeLessThan(40);
        expect(Math.max(...positions) - Math.min(...positions), `positions ${positions}`).toBeLessThan(60);
      });
    }

    test(`no critical or serious accessibility violations (${l.lang})`, async ({ page }) => {
      await page.goto(l.path);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
      const serious = violations.filter((v) => ['critical', 'serious'].includes(v.impact)).map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
      expect(serious).toEqual([]);
    });

    test(`fits a 320 px phone without horizontal scroll (${l.lang}) @mobile`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 700 });
      await page.goto(l.path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      const small = await page.locator('a.btn, .icon-link, .footer-links a').evaluateAll((els) =>
        els.filter((e) => e.getBoundingClientRect().height < 44).map((e) => e.textContent.trim() || e.getAttribute('aria-label')),
      );
      expect(small, 'tap targets under 44 px').toEqual([]);
    });
  });
}

test('photos are the supplied originals, uncropped (same aspect ratio)', async ({ page }) => {
  await page.goto('en/');
  for (const [cls, w, h] of [['.portrait .photo', 768, 850], ['.luna .photo', 1440, 1600]]) {
    const img = page.locator(cls);
    await img.scrollIntoViewIfNeeded();
    const box = await img.boundingBox();
    expect(Math.abs(box.width / box.height - w / h), cls).toBeLessThan(0.01);
    await expect(img).toHaveCSS('object-fit', 'fill');
  }
});

test('keyboard: skip link is the first stop and moves focus to the content', async ({ page }) => {
  await page.goto('en/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('decorations are hidden from screen readers', async ({ page }) => {
  await page.goto('en/');
  const exposed = await page.locator('svg.pixel').evaluateAll((els) => els.filter((e) => e.getAttribute('aria-hidden') !== 'true').length);
  expect(exposed).toBe(0);
});

test('root shows English, and returns a visitor who chose Portuguese to pt-BR @subpath', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('link', { name: 'Português (BR)' }).click();
  await expect(page).toHaveURL(/pt-BR\/$/);
  await page.goto('./');
  await expect(page).toHaveURL(/pt-BR\/$/);
});

test('unknown pages get the bilingual 404 @subpath', async ({ page }) => {
  const res = await page.goto('does-not-exist/');
  expect(res.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible();
});

test('reduced motion turns off smooth scrolling and transitions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('en/');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await expect(page.locator('.btn-primary').first()).toHaveCSS('transition-duration', '0s');
});

test('automation demo: the video loads and the Playwright report opens @subpath', async ({ page, request }) => {
  await page.goto('en/');
  const demo = page.locator('#automation-demo');
  await expect(demo.getByRole('heading', { level: 3 })).toBeVisible();
  // It sits in the Projects section.
  await expect(page.locator('#projects #automation-demo')).toHaveCount(1);
  // The hero button leads to the demo.
  await expect(page.locator('.hero-actions a[href="#automation-demo"]')).toBeVisible();
  // The video is a real, playable file with a cover image.
  const video = demo.locator('video');
  await video.scrollIntoViewIfNeeded();
  const src = await video.locator('source').evaluate((s) => s.src);
  const res = await request.get(src);
  expect(res.status(), src).toBe(200);
  expect(res.headers()['content-type']).toBe('video/webm');
  await video.evaluate((v) => { v.preload = 'auto'; v.load(); });
  await expect.poll(() => video.evaluate((v) => v.readyState >= 1 && v.duration > 10)).toBe(true);
  // The report opens and shows the passing test.
  const [report] = await Promise.all([page.context().waitForEvent('page'), demo.getByRole('link', { name: /Open the test report/ }).click()]);
  await expect(report.getByText('Player completes a Medium level (Flowers, level 1)')).toBeVisible();
  await expect(report.getByText('Passed').first()).toBeVisible();
});

/* ---------- game cards ---------- */

for (const l of [
  { path: 'en/', suffix: 'en', pause: 'Pause previews', play: 'Play previews', close: 'Close' },
  { path: 'pt-BR/', suffix: 'pt-BR', pause: 'Pausar prévias', play: 'Reproduzir prévias', close: 'Fechar' },
]) {
  test(`games: 7 cards whose gameplay clips play, with nothing loaded from YouTube (${l.suffix}) @subpath`, async ({ page, request }) => {
    const youtube = [];
    page.on('request', (r) => { if (/youtube|ytimg|googlevideo/.test(r.url())) youtube.push(r.url()); });
    await page.goto(l.path);
    const cards = page.locator('.game-card');
    await expect(cards).toHaveCount(7);
    for (const card of await cards.all()) {
      await card.scrollIntoViewIfNeeded();
      const video = card.locator('video');
      await expect.poll(() => video.evaluate((v) => !v.paused && v.muted && v.currentTime > 0 && v.duration > 20), { timeout: 15_000 }).toBe(true);
      for (const url of await video.evaluate((v) => [v.currentSrc, v.poster])) expect((await request.get(url)).status(), url).toBe(200);
    }
    await expect(page.locator(`.game-card video[poster$="-${l.suffix}.webp"]`)).toHaveCount(7);
    expect(youtube).toEqual([]);
  });

  test(`games: a card opens its clip in a window; Escape and Close stop it and return focus (${l.suffix}) @mobile`, async ({ page }) => {
    await page.goto(l.path);
    const open = page.locator('.game-open');
    await expect(open).toHaveCount(7);
    const dialog = page.locator('#game-dialog');
    for (const [i, how] of [[0, 'Escape'], [6, 'Close']]) {
      await open.nth(i).click();
      await expect(dialog).toBeVisible();
      await expect(dialog.getByRole('heading')).toHaveText(await open.nth(i).getAttribute('data-name'));
      const video = dialog.locator('video');
      await expect(video).toHaveAttribute('src', new RegExp(`media/games/.*-${l.suffix}\\.mp4$`));
      await expect.poll(() => video.evaluate((v) => v.currentTime > 0 && v.muted && v.controls)).toBe(true);
      if (how === 'Escape') await page.keyboard.press('Escape');
      else await dialog.getByRole('button', { name: l.close }).click();
      await expect(dialog).toBeHidden();
      await expect(dialog.locator('video')).toHaveCount(0);
      await expect(open.nth(i)).toBeFocused();
    }
  });

  test(`games: the button pauses and restarts the previews (${l.suffix})`, async ({ page }) => {
    await page.goto(l.path);
    const video = page.locator('.game-card video').first();
    await video.scrollIntoViewIfNeeded();
    await expect.poll(() => video.evaluate((v) => v.paused)).toBe(false);
    await page.getByRole('button', { name: l.pause }).click();
    await expect.poll(() => video.evaluate((v) => v.paused)).toBe(true);
    await page.getByRole('button', { name: l.play }).click();
    await expect.poll(() => video.evaluate((v) => v.paused)).toBe(false);
  });
}

test('games: previews start paused with reduced motion, and can still be started', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('en/');
  const video = page.locator('.game-card video').first();
  await video.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  expect(await video.evaluate((v) => v.paused)).toBe(true);
  await page.getByRole('button', { name: 'Play previews' }).click();
  await expect.poll(() => video.evaluate((v) => v.paused)).toBe(false);
});

test('games: Ctrl+click on a card does not open the window', async ({ page }) => {
  await page.goto('en/');
  await page.locator('.game-open').first().click({ modifiers: ['ControlOrMeta'] });
  await page.waitForTimeout(300);
  await expect(page.locator('#game-dialog')).toBeHidden();
});

test('games: unreleased games keep generic names and link all 5 full videos in a new tab', async ({ page }) => {
  for (const path of ['en/', 'pt-BR/']) {
    await page.goto(path);
    const links = page.locator('#unreleased-games .game-full');
    await expect(links).toHaveCount(5);
    for (const a of await links.all()) {
      await expect(a).toHaveAttribute('target', '_blank');
    }
  }
});

test('games: without JavaScript the cards link to their clips and there is no dead button', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('en/');
  await expect(page.locator('.game-open[href$=".mp4"]')).toHaveCount(7);
  await expect(page.locator('.game-full[href^="https://www.youtube.com/watch"]')).toHaveCount(9);
  await expect(page.locator('#preview-toggle')).toBeHidden();
  await context.close();
});

test('games: the open player window has no serious accessibility violations', async ({ page }) => {
  await page.goto('en/');
  await page.locator('.game-open').first().click();
  const { violations } = await new AxeBuilder({ page }).include('#game-dialog').withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(violations.filter((v) => ['critical', 'serious'].includes(v.impact)).map((v) => v.id)).toEqual([]);
});

for (const l of [{ path: '/en/', suffix: 'en', heading: 'What people I worked with say', translated: false,
  orgs: { 'Kenneth Kwan': 'Previously at EA', 'Rodrigo Copello': 'Previously at PUGA Studios and Gazeus Games', 'Guilherme Evangelista Silva': 'Now at Epic Games', 'Camila Debiazzi': 'Now at Netflix Games' } },
  { path: '/pt-BR/', suffix: 'pt-BR', heading: 'O que dizem sobre mim', translated: true,
  orgs: { 'Kenneth Kwan': 'Antes na EA', 'Rodrigo Copello': 'Antes na PUGA Studios e na Gazeus Games', 'Guilherme Evangelista Silva': 'Hoje na Epic Games', 'Camila Debiazzi': 'Hoje na Netflix Games' } }]) {
  test(`recommendations: 4 quotes with name, role and a link to LinkedIn (${l.suffix})`, async ({ page }) => {
    await page.goto(l.path);
    const section = page.locator('#recommendations');
    await expect(section.getByRole('heading', { level: 2 })).toHaveText(l.heading);
    const quotes = section.locator('figure.quote');
    await expect(quotes).toHaveCount(4);
    for (const [name, org] of Object.entries(l.orgs)) {
      const q = quotes.filter({ hasText: name });
      await expect(q.locator('.quote-org')).toHaveText(org);
      await expect(q.locator('blockquote')).toHaveAttribute('lang', 'en');
      await expect(q.locator('figcaption')).toContainText('Fortis Games');
      await expect(q.locator('.quote-translation')).toHaveCount(l.translated ? 1 : 0);
    }
    await expect(section.locator('a[href$="/details/recommendations/"]')).toHaveAttribute('target', '_blank');
  });
}
