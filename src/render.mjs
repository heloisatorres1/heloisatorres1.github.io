import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { bars, flow, snippet } from './diagrams.mjs';
import { DEMO, EXPLAINERS, FEATURED, NEWS, RECOMMENDATIONS, UNRELEASED_GAMES, GAMES, LINKS, LOCALES, PROJECTS, QA_SKILLS, SKILL_FLOWS, TEAM_AUTOMATIONS } from './content.mjs';

// A fingerprint of the stylesheet, added to its URL so browsers fetch the new file after every change
// instead of reusing a cached copy that no longer matches the page.
const CSS_VERSION = createHash('sha256').update(readFileSync(new URL('./styles.css', import.meta.url))).digest('hex').slice(0, 10);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- icons and pixel decorations (decorative SVG is always aria-hidden) ---------- */

const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  download: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  external: '<path d="M14 5h5v5m0-5-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  code: '<path d="m9 8-4 4 4 4m6-8 4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  linkedin: '<path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z"/>',
  github: '<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>',
  layers: '<path d="m12 4 8 4-8 4-8-4zm-8 8 8 4 8-4M4 16l8 4 8-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  chart: '<path d="M5 19V13m5 6V9m5 10v-7m5 7V5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  star: '<path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
};

const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

const PIXELS = {
  heart: ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'],
  sparkle: ['...X...', '...X...', '..XXX..', 'XXXXXXX', '..XXX..', '...X...', '...X...'],
  plus: ['.X.', 'XXX', '.X.'],
  paw: ['..XX.XX..', '..XX.XX..', 'XX.....XX', 'XX.XXX.XX', '..XXXXX..', '.XXXXXXX.', '.XXXXXXX.', '..XX.XX..'],
  controller: ['..XXXXXXX..', '.XXXXXXXXX.', 'XX.XXXXX.XX', 'X...XXX.X.X', 'XX.XXXXXXXX', 'XXXX...XXXX', 'XXX.....XXX'],
};

/** A small pixel-art shape. `cls` positions it; it is purely decorative. */
function pixel(shape, cls, unit = 3) {
  const rows = PIXELS[shape];
  const w = rows[0].length;
  const h = rows.length;
  let rects = '';
  rows.forEach((row, y) => [...row].forEach((c, x) => { if (c === 'X') rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }));
  return `<svg class="pixel ${cls}" viewBox="0 0 ${w} ${h}" width="${w * unit}" height="${h * unit}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${rects}</svg>`;
}

/* ---------- page ---------- */

/**
 * @param {'en'|'pt-BR'} code   locale
 * @param {object} opts
 * @param {string} opts.base     relative prefix from this page to the site root ('' or '../')
 * @param {string} opts.siteUrl  absolute site URL with trailing slash, for canonical and hreflang
 * @param {string} opts.path     this page's path relative to the site root ('en/', 'pt-BR/', '')
 * @param {object} opts.sizes    image sizes from public/media/sizes.json
 */
export function renderPage(code, { base, siteUrl, path, sizes }) {
  const t = LOCALES[code];
  const other = code === 'en' ? 'pt-BR' : 'en';
  const ext = (href, label, cls, iconName) =>
    `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${iconName ? icon(iconName) : ''}<span>${esc(label)}</span><span class="sr-only"> ${esc(t.projects.opensNew)}</span></a>`;
  const img = (name, alt, cls, lazy = true) => {
    const [w, h] = sizes[name];
    return `<img class="${cls}" src="${base}media/${name}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
  };

  const x = t.explain;
  // Explain buttons start hidden: the page script shows them, so without JavaScript there is no dead button.
  const explainButton = (id, cls = 'btn btn-primary') =>
    `<button class="${cls} explain-open" type="button" data-explain="${id}" hidden>${icon('layers')}<span>${esc(x.open)}</span></button>`;
  const stepMedia = (s) => {
    if (s.pic) return img(s.pic, s[code].alt, 'explain-img');
    if (s.snippet) return snippet(s.snippet);
    if (s.bars) return bars(s.bars.rows.map((r) => ({ label: r[code], value: r.value })), s.bars.max);
    return s.svg ? flow(s.svg[1][code], { label: s[code].simple.title, ...(s.svg[2] || {}) }) : '';
  };
  const readExcerpt = (file) => readFileSync(new URL(`./explainers/${file}`, import.meta.url), 'utf8');
  const explainData = Object.fromEntries(
    Object.entries(EXPLAINERS).map(([id, e]) => [id, {
      title: e[code].title,
      tools: e.tools || [],
      code: e.code ? { label: e[code].code, text: readExcerpt(e.code) } : null,
      report: e.report ? { label: e[code].report, src: base + e.report } : null,
      github: e.github || null,
      // The videos are made outside this repo and copied into public/media/explainers; an explainer without one has no Watch tab.
      watch: existsSync(new URL(`../public/media/explainers/${id}-${code}.mp4`, import.meta.url))
        ? { label: x.watch, src: `${base}media/explainers/${id}-${code}.mp4`, poster: `${base}media/explainers/${id}-${code}.webp` }
        : null,
      steps: e.steps.map((s) => ({ media: stepMedia(s), simple: s[code].simple, tech: s[code].tech })),
    }]),
  );

  const langLinks = Object.values(LOCALES)
    .map((l) =>
      l.lang === code
        ? `<a class="lang current" href="${base}${l.lang}/" hreflang="${l.lang}" lang="${l.lang}" aria-current="true">${esc(l.label)}</a>`
        : `<a class="lang" href="${base}${l.lang}/" hreflang="${l.lang}" lang="${l.lang}" data-lang="${l.lang}">${esc(l.label)}</a>`,
    )
    .join('<span class="lang-sep" aria-hidden="true">|</span>');

  const jobs = t.experience.jobs
    .map(
      (j) => `
          <li class="job">
            <span class="job-dot" aria-hidden="true"></span>
            <div class="job-head">
              <h3>${esc(j.company)}</h3>
              <p class="job-dates"><time datetime="${j.start}">${esc(j.dates.split(' – ')[0])}</time> – <time datetime="${j.end}">${esc(j.dates.split(' – ')[1])}</time></p>
            </div>
            <p class="job-role">${esc(j.role)}</p>
            ${j.highlights ? `<ul class="job-highlights">${j.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : j.summary ? `<p class="job-summary">${esc(j.summary)}</p>` : ''}
          </li>`,
    )
    .join('');

  const cards = PROJECTS.map((p) => {
    const c = t.projects.items[p.id];
    return `
        <article class="card" id="${p.id}">
          <div class="thumb">${img(p.id, t.projects.thumbAlt(p.name), 'thumb-img')}</div>
          <div class="card-body">
            <h3>${esc(p.name)}</h3>
            <p class="blurb">${esc(c.blurb)}</p>
            <p class="badges"><span class="badge badge-label">${icon(p.icon, 'icon icon-sm')}${esc(c.label)}</span>${c.tags.map((g) => `<span class="badge">${esc(g)}</span>`).join('')}</p>
            <p class="actions">
              ${ext(p.demo, c.primary, 'btn btn-primary btn-sm', null).replace('</span><span class="sr-only">', `</span>${icon('arrow', 'icon icon-after')}<span class="sr-only">`)}
              ${p.source ? ext(p.source, t.projects.source, 'btn btn-ghost btn-sm', 'code') : ''}
              ${p.id === 'qa-skills' ? `<a class="btn btn-ghost btn-sm" href="#qa-skills-list" data-open="qa-skills-all">${esc(t.skillList.open)}</a>` : ''}
            </p>
          </div>
        </article>`;
  }).join('');

  const sl = t.skillList;
  const skillGroup = (key) => `
      <div class="skill-group">
        <h4>${esc(sl.groups[key])}</h4>
        <ul class="skill-list">${QA_SKILLS[key].map((name) => `
          <li class="skill-item">
            <details>
              <summary><code>${esc(name)}</code></summary>
              <p>${esc(sl.items[name])}</p>
              <div class="skill-flow">
                <p class="skill-flow-title">${esc(x.how)}</p>
                ${flow(SKILL_FLOWS[name][code].steps, { label: `${x.how}: ${name}`, loop: SKILL_FLOWS[name].loop, loopLabel: SKILL_FLOWS[name].loopLabel })}
              </div>
              <div class="skill-result">
                <p class="skill-flow-title">${esc(x.result)} · ${esc(SKILL_FLOWS[name][code].result.where)}</p>
                <p>${esc(SKILL_FLOWS[name][code].result.text)}</p>
              </div>
              ${EXPLAINERS[name] ? `<p class="skill-explain">${explainButton(name, 'btn btn-ghost btn-sm')}</p>` : ''}
              <a class="news-link" href="${QA_SKILLS.base}${name}" target="_blank" rel="noopener"><span>${esc(sl.link)}</span>${icon('arrow', 'icon icon-sm')}<span class="sr-only">: ${esc(name)} ${esc(t.projects.opensNew)}</span></a>
            </details>
          </li>`).join('')}
        </ul>
      </div>`;

  // A card links to its clip; the page script opens it in the player window instead. The full videos are on YouTube.
  const gameCard = ({ id, name, channel, videos }) => {
    const media = `${base}media/games/${id}-${code}`;
    const full = videos.map((v, i) => `<a class="game-full" href="${v}" target="_blank" rel="noopener"><span>${esc(t.games.full)}${videos.length > 1 ? ` (${i + 1})` : ''}</span><span class="sr-only">: ${esc(name)} ${esc(t.projects.opensNew)}</span></a>`).join('');
    return `
        <li class="game-card">
          <a class="game-open" href="${media}.mp4" data-name="${esc(name)}" data-channel="${esc(channel)}">
            <video muted loop playsinline preload="none" width="1280" height="720" poster="${media}.webp" data-src="${media}.mp4" aria-hidden="true" tabindex="-1" disablepictureinpicture></video>
            <span class="game-label"><span class="game-name">${esc(name)}</span><span class="game-watch">${esc(t.games.watch)}${icon('arrow', 'icon icon-sm')}</span></span>
          </a>
          <p class="game-links">${full}</p>
        </li>`;
  };
  const games = GAMES.map(gameCard).join('');
  const unreleasedGames = UNRELEASED_GAMES.map((g) => gameCard({ ...g, name: t.games.unreleased.titles[g.id] })).join('');

  const fmtDate = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString(code, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const news = NEWS.slice(0, 3).map((n) => `
        <li class="news-item">
          <p class="news-meta"><time datetime="${n.date}">${esc(fmtDate(n.date))}</time><span class="badge">${esc(n.project)}</span></p>
          <h3>${esc(n[code].title)}</h3>
          <p>${esc(n[code].text)}</p>
          <a class="news-link" href="${n.href}"${n.href.startsWith('#') ? '' : ' target="_blank" rel="noopener"'}><span>${esc(t.news.more)}</span>${icon('arrow', 'icon icon-sm')}<span class="sr-only">: ${esc(n.project)}, ${esc(n[code].title)}${n.href.startsWith('#') ? '' : ' ' + esc(t.projects.opensNew)}</span></a>
        </li>`).join('');

  const f = t.featured;
  const d = t.demo;
  const altHref = (lc) => `${siteUrl}${lc}/`;

  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${altHref(code)}">
<link rel="alternate" hreflang="en" href="${altHref('en')}">
<link rel="alternate" hreflang="pt-BR" href="${altHref('pt-BR')}">
<link rel="alternate" hreflang="x-default" href="${siteUrl}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:url" content="${siteUrl}${path}">
<meta property="og:image" content="${siteUrl}media/heloisa.webp">
<meta property="og:locale" content="${code === 'en' ? 'en_US' : 'pt_BR'}">
<meta name="theme-color" content="#fbf5ef">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}fonts/source-serif-4-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}styles.css?v=${CSS_VERSION}">
<script>document.documentElement.classList.add('js');</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>

<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${base}${code}/">
      <span class="monogram" aria-hidden="true">HT</span>
      <span class="brand-name">Heloisa Oller Torres</span>
    </a>
    <nav class="nav" aria-label="${esc(t.nav.label)}">
      <a href="#about">${esc(t.nav.about)}</a>
      <a href="#experience">${esc(t.nav.experience)}</a>
      <a href="#games">${esc(t.nav.games)}</a>
      <a href="#recommendations">${esc(t.nav.recommendations)}</a>
      <a href="#projects">${esc(t.nav.projects)}</a>
      <a href="#how-i-work">${esc(t.nav.how)}</a>
      <a href="#skills">${esc(t.nav.skills)}</a>
      <a href="#news">${esc(t.nav.news)}</a>
      <a href="#contact">${esc(t.nav.contact)}</a>
    </nav>
    <nav class="langs" aria-label="${esc(t.langSwitch)}">${langLinks}</nav>
  </div>
</header>

<main id="main">

  <section class="hero wrap" id="about" aria-labelledby="hero-title">
    <div class="hero-text">
      <p class="eyebrow">${esc(t.hero.eyebrow)}</p>
      <h1 id="hero-title">${esc(t.hero.headline)}${pixel('sparkle', 'deco deco-title')}</h1>
      <p class="hero-name">Heloisa Oller Torres</p>
      <p class="hero-intro">${esc(t.hero.intro)}</p>
      <p class="available"><span class="available-dot" aria-hidden="true"></span>${esc(t.hero.available)}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#projects">${esc(t.hero.explore)}${icon('arrow', 'icon icon-after')}</a>
        <a class="btn btn-ghost" href="#automation-demo">${icon('star')}<span>${esc(t.hero.demo)}</span></a>
        <a class="btn btn-ghost" href="${base}${t.hero.resumeFile}" download type="application/pdf">${icon('download')}<span>${esc(t.hero.resume)}</span><span class="sr-only"> (${esc(t.hero.resumeHint)})</span></a>
        <span class="divider" aria-hidden="true"></span>
        <a class="icon-link" href="${LINKS.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn ${esc(t.projects.opensNew)}">${icon('linkedin')}</a>
        <a class="icon-link" href="${LINKS.github}" target="_blank" rel="noopener" aria-label="GitHub ${esc(t.projects.opensNew)}">${icon('github')}</a>
      </div>
    </div>
    <div class="hero-portrait">
      <figure class="photo-frame portrait">
        ${img('heloisa', t.hero.portraitAlt, 'photo', false)}
        ${pixel('heart', 'deco deco-tr')}
        ${pixel('sparkle', 'deco deco-bl')}
        ${pixel('plus', 'deco deco-bl2', 4)}
      </figure>
      <div class="expertise">
        <h2 class="sr-only">${esc(t.hero.expertiseLabel)}</h2>
        <ul class="chips">${t.hero.expertise.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <div class="wrap"><hr class="rule"></div>

  <div class="wrap experience">
    <section id="experience" aria-labelledby="exp-title">
      <h2 id="exp-title">${esc(t.experience.heading)}</h2>
      <ol class="timeline">${jobs}
      </ol>
      <p class="meta-line">${esc(t.experience.education)}</p>
      <p class="meta-line">${esc(t.experience.languages)}</p>
    </section>
  </div>

  <div class="wrap"><hr class="rule"></div>

  <section class="wrap games" id="games" aria-labelledby="games-title">
    <div class="games-head">
      <h2 id="games-title">${esc(t.games.heading)}${pixel('sparkle', 'deco deco-inline')}</h2>
      <button class="btn btn-ghost btn-sm" id="preview-toggle" type="button" data-pause="${esc(t.games.pause)}" data-play="${esc(t.games.play)}" hidden>${esc(t.games.pause)}</button>
    </div>
    <ul class="game-cards">${games}
    </ul>
    <p class="caption">${esc(t.games.caption)}</p>
    <h2 class="games-more">${esc(t.games.unreleased.heading)}</h2>
    <ul class="game-cards game-cards-3" id="unreleased-games">${unreleasedGames}
    </ul>
    <p class="caption">${esc(t.games.unreleased.caption)}</p>
  </section>

  <div class="wrap"><hr class="rule"></div>

  <section class="wrap recommendations" id="recommendations" aria-labelledby="recs-title">
    <p class="eyebrow">${esc(t.recommendations.eyebrow)}</p>
    <h2 id="recs-title">${esc(t.recommendations.heading)}</h2>
    <div class="quotes">${RECOMMENDATIONS.people.map((p) => `
      <figure class="quote">
        <blockquote lang="en"><p>${esc(p.quote)}</p></blockquote>${t.recommendations.translations ? `
        <p class="quote-translation"><span>${esc(t.recommendations.translationLabel)}</span> ${esc(t.recommendations.translations[p.id])}</p>` : ''}
        <figcaption><strong>${esc(p.name)}</strong><br>${esc(t.recommendations.roles[p.id])}<br><span class="quote-org">${esc(t.recommendations.orgs[p.id])}</span></figcaption>
      </figure>`).join('')}
    </div>
    <p class="quotes-more"><a href="${esc(RECOMMENDATIONS.url)}" target="_blank" rel="noopener">${esc(t.recommendations.more)}</a></p>
  </section>

  <div class="wrap"><hr class="rule"></div>

  <section class="wrap" id="projects" aria-labelledby="projects-title">
    <div class="section-head">
      <h2 id="projects-title">${esc(t.projects.heading)}</h2>
      ${pixel('controller', 'deco deco-controller', 4)}
    </div>
    <article class="featured" id="web-testing-lab" aria-labelledby="featured-title">
      <div class="featured-body">
        <p class="featured-head"><span id="featured-title" class="featured-name">${esc(FEATURED.name)}</span><span class="status">${esc(f.status)}</span></p>
        <h3>${esc(f.headline)}</h3>
        <p>${esc(f.text)}</p>
        <dl class="facts">${f.facts.map(([n, l]) => `<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>
        <p class="badges">${f.tags.map((g) => `<span class="badge">${esc(g)}</span>`).join('')}</p>
        <p class="actions">
          ${ext(FEATURED.page, f.primary, 'btn btn-primary', null).replace('</span><span class="sr-only">', `</span>${icon('arrow', 'icon icon-after')}<span class="sr-only">`)}
          ${ext(FEATURED.report, f.report, 'btn btn-ghost', 'external')}
          ${ext(FEATURED.source, t.projects.source, 'btn btn-ghost', 'code')}
        </p>
      </div>
      <div class="featured-thumb">
        ${img('web-testing-lab', f.thumbAlt, 'thumb-img')}
        ${pixel('sparkle', 'deco deco-tr', 3)}
      </div>
    </article>
    <article class="featured demo" id="automation-demo" aria-labelledby="demo-title">
      <div class="featured-body">
        <p class="eyebrow">${esc(d.eyebrow)}</p>
        <h3 id="demo-title">${esc(d.heading)}</h3>
        <p>${esc(d.text)}</p>
        <p class="badges">${d.tags.map((g) => `<span class="badge">${esc(g)}</span>`).join('')}</p>
        <p class="actions">
          ${explainButton('automation-demo')}
          ${ext(base + DEMO.report, d.report, 'btn btn-ghost', null).replace('</span><span class="sr-only">', `</span>${icon('arrow', 'icon icon-after')}<span class="sr-only">`)}
          ${ext(DEMO.code, d.code, 'btn btn-ghost', 'code')}
          ${ext(DEMO.game, d.play, 'btn btn-ghost', 'external')}
        </p>
      </div>
      <div class="featured-thumb demo-thumb">
        <video class="demo-video" controls muted playsinline preload="none" width="${DEMO.size[0]}" height="${DEMO.size[1]}" poster="${base}${DEMO.poster}" aria-label="${esc(d.videoLabel)}">
          <source src="${base}${DEMO.video}" type="video/webm">
        </video>
        ${pixel('sparkle', 'deco deco-tr', 3)}
      </div>
    </article>

    <div class="cards">${cards}
    </div>
    <p class="note">${esc(t.projects.note)}</p>


    <article class="team" id="team-automations" aria-labelledby="team-title">
      <p class="eyebrow">${esc(t.team.eyebrow)}</p>
      <h3 id="team-title">${esc(t.team.heading)}</h3>
      <p class="team-intro">${esc(t.team.text)}</p>
      <p class="team-note">${esc(t.team.note)}</p>
      <ul class="team-list">${TEAM_AUTOMATIONS.map((a) => `
        <li class="team-card">
          <h4>${esc(a[code].name)}</h4>
          <p class="team-why"><strong>${esc(x.why)}</strong> ${esc(a[code].why)}</p>
          <details class="team-steps"><summary>${esc(x.showSteps)}</summary>${flow(a[code].flow, { label: a[code].name })}</details>
          <ul class="team-tools" aria-label="${esc(x.tools)}">${a.tools.map((tool) => `<li>${esc(tool)}</li>`).join('')}</ul>
          ${a.explain && EXPLAINERS[a.explain] ? `<p class="team-explain">${explainButton(a.explain, 'btn btn-ghost btn-sm')}</p>` : ''}
        </li>`).join('')}
      </ul>
    </article>

    <article class="skills-catalog" id="qa-skills-list" aria-labelledby="skills-catalog-title">
      <p class="eyebrow">${esc(sl.eyebrow)}</p>
      <h3 id="skills-catalog-title">${esc(sl.heading)}</h3>
      <p class="skills-intro">${esc(sl.text)}</p>
      <details class="skills-all" id="qa-skills-all"><summary>${esc(sl.open)}</summary>${skillGroup('any')}${skillGroup('games')}
      </details>
    </article>
  </section>

  <div class="wrap"><hr class="rule"></div>

  <section class="wrap how" id="how-i-work" aria-labelledby="how-title">
    <p class="eyebrow">${esc(t.how.eyebrow)}</p>
    <h2 id="how-title">${esc(t.how.heading)}</h2>
    <p class="how-intro">${esc(t.how.intro)}</p>
    <ol class="how-steps">${t.how.steps.map(([title, text], i) => `
      <li><span class="how-num" aria-hidden="true">${i + 1}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></li>`).join('')}
    </ol>
    <p class="how-curious">${esc(t.how.curious)}</p>
    <p class="how-closing">${esc(t.how.closing)}</p>
  </section>

  <div class="wrap"><hr class="rule"></div>

  <section class="wrap skills" id="skills" aria-labelledby="skills-title">
    <h2 id="skills-title">${esc(t.skills.heading)}${pixel('sparkle', 'deco deco-inline')}</h2>
    <dl class="skill-groups">${t.skills.groups.map(([name, items]) => `
      <div><dt>${esc(name)}</dt><dd><ul class="chips">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></dd></div>`).join('')}
    </dl>
  </section>

  <div class="wrap"><hr class="rule"></div>

  <section class="wrap personal" aria-labelledby="personal-title">
    <figure class="photo-frame luna">
      ${img('luna', t.personal.lunaAlt, 'photo')}
      ${pixel('heart', 'deco deco-tr', 2.5)}
      <figcaption class="pet-tag">${pixel('paw', 'tag-paw', 2)}Luna</figcaption>
    </figure>
    <div class="personal-text">
      <p class="eyebrow">${esc(t.personal.eyebrow)}</p>
      <h2 id="personal-title">${esc(t.personal.heading)}</h2>
      ${t.personal.text.map((p) => `<p>${esc(p)}</p>`).join('')}
    </div>
    ${pixel('heart', 'deco deco-corner', 4)}
  </section>

  <div class="wrap"><hr class="rule"></div>

  <section class="wrap news" id="news" aria-labelledby="news-title">
    <p class="eyebrow">${esc(t.news.eyebrow)}</p>
    <h2 id="news-title">${esc(t.news.heading)}${pixel('heart', 'deco deco-inline', 2.5)}</h2>
    <ol class="news-list">${news}
    </ol>
  </section>

</main>

<footer class="site-footer" id="contact" aria-labelledby="contact-title">
  <div class="wrap footer-inner">
    <div>
      <h2 id="contact-title">${pixel('sparkle', 'deco deco-footer', 3)}${esc(t.contact.heading)}</h2>
      <p>${esc(t.contact.text)}</p>
    </div>
    <p class="footer-links">
      <a href="${LINKS.linkedin}" target="_blank" rel="noopener">${icon('linkedin')}<span>LinkedIn</span><span class="sr-only"> ${esc(t.projects.opensNew)}</span></a>
      <a href="${LINKS.github}" target="_blank" rel="noopener">${icon('github')}<span>GitHub</span><span class="sr-only"> ${esc(t.projects.opensNew)}</span></a>
      <a href="${base}${t.hero.resumeFile}" download type="application/pdf">${icon('download')}<span>${esc(t.hero.resume)}</span></a>
    </p>
  </div>
  <div class="wrap fine-print">© 2026 Heloisa Oller Torres · ${esc(t.footer)}</div>
</footer>

<dialog class="game-dialog" id="game-dialog" aria-labelledby="game-dialog-title">
  <div class="game-dialog-head">
    <h2 id="game-dialog-title"></h2>
    <button class="btn btn-ghost btn-sm" type="button">${esc(t.games.close)}</button>
  </div>
  <div class="game-player"></div>
  <p class="game-dialog-foot">${esc(t.games.footage)}: <span class="game-channel"></span> (YouTube)</p>
</dialog>

<dialog class="game-dialog explain-dialog" id="explain-dialog" aria-labelledby="explain-title" data-mode="simple">
  <div class="explain-head">
    <h2 id="explain-title"></h2>
    <div class="explain-mode" role="group" aria-label="${esc(x.mode)}">
      <button type="button" data-mode="simple" aria-pressed="true">${esc(x.simple)}</button>
      <button type="button" data-mode="tech" aria-pressed="false">${esc(x.technical)}</button>
    </div>
    <button class="btn btn-ghost btn-sm explain-close" type="button">${esc(x.close)}</button>
  </div>
  <div class="explain-tech-bar">
    <ul class="explain-tools" aria-label="${esc(x.tools)}"></ul>
    <a class="news-link explain-github" href="#" target="_blank" rel="noopener"><span>${esc(x.github)}</span>${icon('arrow', 'icon icon-sm')}<span class="sr-only"> ${esc(t.projects.opensNew)}</span></a>
  </div>
  <div class="explain-tabs" role="tablist" aria-label="${esc(x.tabs)}">
    <button type="button" role="tab" id="explain-tab-walk" aria-controls="explain-panel-walk" data-tab="walk">${esc(x.walkthrough)}</button>
    <button type="button" role="tab" id="explain-tab-watch" aria-controls="explain-panel-watch" data-tab="watch"></button>
    <button type="button" role="tab" id="explain-tab-code" aria-controls="explain-panel-code" data-tab="code" data-tech></button>
    <button type="button" role="tab" id="explain-tab-report" aria-controls="explain-panel-report" data-tab="report" data-tech></button>
  </div>
  <div class="explain-panel" id="explain-panel-walk" role="tabpanel" aria-labelledby="explain-tab-walk">
    <div class="explain-step" aria-live="polite">
      <div class="explain-media"></div>
      <div class="explain-text"><h3></h3><p></p></div>
    </div>
    <div class="explain-nav">
      <button class="btn btn-ghost btn-sm explain-back" type="button">${esc(x.back)}</button>
      <ol class="explain-dots" aria-label="${esc(x.steps)}"></ol>
      <span class="explain-count"></span>
      <button class="btn btn-primary btn-sm explain-next" type="button">${esc(x.next)}</button>
    </div>
  </div>
  <div class="explain-panel" id="explain-panel-watch" role="tabpanel" aria-labelledby="explain-tab-watch" hidden>
    <div class="explain-video"></div>
  </div>
  <div class="explain-panel" id="explain-panel-code" role="tabpanel" aria-labelledby="explain-tab-code" hidden>
    <pre class="explain-code" tabindex="0"><code></code></pre>
  </div>
  <div class="explain-panel" id="explain-panel-report" role="tabpanel" aria-labelledby="explain-tab-report" hidden>
    <iframe class="explain-report" title="" loading="lazy"></iframe>
  </div>
</dialog>
<script type="application/json" id="explain-data">${JSON.stringify(explainData).replace(/</g, '\\u003c')}</script>
<script>
// Explain window: walks through an automation or skill step by step, in a Simple or Technical view.
(function () {
  var dialog = document.getElementById('explain-dialog');
  if (!dialog.showModal) return; // Old browser: the buttons stay hidden.
  var data = JSON.parse(document.getElementById('explain-data').textContent);
  var media = dialog.querySelector('.explain-media');
  var title = dialog.querySelector('.explain-text h3');
  var text = dialog.querySelector('.explain-text p');
  var dots = dialog.querySelector('.explain-dots');
  var back = dialog.querySelector('.explain-back');
  var next = dialog.querySelector('.explain-next');
  var current = null, index = 0, opener = null;

  function show(i) {
    index = Math.max(0, Math.min(i, current.steps.length - 1));
    var step = current.steps[index];
    var words = step[dialog.dataset.mode];
    media.innerHTML = step.media;
    media.hidden = !step.media;
    title.textContent = words.title;
    text.textContent = words.text;
    dialog.querySelector('.explain-count').textContent = (index + 1) + ' / ' + current.steps.length;
    var focused = document.activeElement;
    back.disabled = index === 0;
    next.disabled = index === current.steps.length - 1;
    // A button that turns off while focused would drop focus out of the window: hand it to the other one.
    if (focused === next && next.disabled) back.focus();
    if (focused === back && back.disabled) next.focus();
    [].forEach.call(dots.querySelectorAll('button'), function (b, n) {
      if (n === index) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
  }
  var tabs = [].slice.call(dialog.querySelectorAll('[role=tab]'));
  var reportFrame = dialog.querySelector('iframe.explain-report');
  function tabAvailable(b) {
    if (b.hidden) return false;
    return true;
  }
  function selectTab(name) {
    tabs.forEach(function (b) {
      var on = b.dataset.tab === name;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
    if (name === 'report' && reportFrame.getAttribute('src') !== current.report.src) reportFrame.src = current.report.src;
    var holder = dialog.querySelector('.explain-video');
    var old = holder.querySelector('video');
    if (name !== 'watch') { if (old) old.pause(); return; }
    if (old) return;
    // The video exists only while its tab is open, so nothing is downloaded before a visitor asks for it.
    var video = document.createElement('video');
    video.controls = true;
    video.muted = true; // The videos are silent.
    video.playsInline = true;
    video.preload = 'metadata';
    video.poster = current.watch.poster;
    video.setAttribute('aria-label', current.watch.label + ': ' + current.title);
    video.src = current.watch.src;
    holder.replaceChildren(video);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(function () {});
  }
  function dropVideo() {
    var v = dialog.querySelector('.explain-video video');
    if (v) { v.pause(); v.remove(); }
  }
  function layoutTabs() {
    var tech = dialog.dataset.mode === 'tech';
    tabs.forEach(function (b) {
      var part = b.dataset.tab === 'walk' ? true : current[b.dataset.tab];
      b.hidden = !part || (b.hasAttribute('data-tech') && !tech);
      if (part && part.label) b.textContent = part.label;
    });
    dialog.querySelector('.explain-tabs').hidden = tabs.filter(tabAvailable).length < 2;
    dialog.querySelector('.explain-tech-bar').hidden = !tech;
    var selected = tabs.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0];
    if (!selected || selected.hidden) selectTab('walk');
  }
  tabs.forEach(function (b, n) {
    b.addEventListener('click', function () { selectTab(b.dataset.tab); });
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      e.stopPropagation();
      var open = tabs.filter(tabAvailable);
      var to = open[(open.indexOf(b) + (e.key === 'ArrowRight' ? 1 : open.length - 1)) % open.length];
      to.focus();
      selectTab(to.dataset.tab);
    });
  });
  function setMode(mode) {
    dialog.dataset.mode = mode;
    [].forEach.call(dialog.querySelectorAll('.explain-mode button'), function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
    });
    if (current) { layoutTabs(); show(index); }
  }

  document.querySelectorAll('.explain-open').forEach(function (button) {
    button.hidden = false;
    button.addEventListener('click', function () {
      opener = button;
      current = data[button.dataset.explain];
      dialog.querySelector('h2').textContent = current.title;
      dots.replaceChildren.apply(dots, current.steps.map(function (s, n) {
        var li = document.createElement('li');
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', (n + 1) + ': ' + s.simple.title);
        b.addEventListener('click', function () { show(n); });
        li.appendChild(b);
        return li;
      }));
      dialog.querySelector('.explain-tools').replaceChildren.apply(dialog.querySelector('.explain-tools'), current.tools.map(function (name) {
        var li = document.createElement('li');
        li.textContent = name;
        return li;
      }));
      var gh = dialog.querySelector('.explain-github');
      gh.hidden = !current.github;
      if (current.github) gh.href = current.github;
      dialog.querySelector('.explain-code code').textContent = current.code ? current.code.text : '';
      reportFrame.removeAttribute('src');
      dropVideo();
      reportFrame.title = current.report ? current.report.label : '';
      tabs.forEach(function (b) { b.setAttribute('aria-selected', 'false'); });
      layoutTabs();
      show(0);
      dialog.showModal();
    });
  });
  [].forEach.call(dialog.querySelectorAll('.explain-mode button'), function (b) {
    b.addEventListener('click', function () { setMode(b.dataset.mode); });
  });
  back.addEventListener('click', function () { show(index - 1); });
  next.addEventListener('click', function () { show(index + 1); });
  dialog.addEventListener('keydown', function (e) {
    if (document.getElementById('explain-panel-walk').hidden) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
  });
  dialog.querySelector('.explain-close').addEventListener('click', function () { dialog.close(); });
  // Close only on clicks outside the window's box, not on its own padding or empty space.
  dialog.addEventListener('click', function (e) {
    if (e.target !== dialog) return;
    var r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', function () {
    dropVideo();
    if (opener) opener.focus({ preventScroll: true });
  });
})();
</script>
<script>
// Game cards: silent previews that play only while visible, and a window that plays the clip with sound controls.
(function () {
  var toggle = document.getElementById('preview-toggle');
  var dialog = document.getElementById('game-dialog');
  var videos = [].slice.call(document.querySelectorAll('.game-card video'));
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');
  var paused = reduced.matches;
  var visible = new Set();
  function sync() {
    videos.forEach(function (v) {
      if (paused || dialog.open || !visible.has(v)) return v.pause();
      if (!v.getAttribute('src')) v.src = v.dataset.src;
      v.muted = true;
      v.play().catch(function () {}); // Autoplay blocked: the still image stays.
    });
    toggle.textContent = paused ? toggle.dataset.play : toggle.dataset.pause;
  }
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.isIntersecting ? 'add' : 'delete'](e.target); });
      sync();
    }, { threshold: 0.2 });
    videos.forEach(function (v) { observer.observe(v); });
    toggle.hidden = false;
    toggle.addEventListener('click', function () { paused = !paused; sync(); });
    reduced.addEventListener('change', function () { paused = reduced.matches; sync(); });
    sync();
  }

  if (!dialog.showModal) return; // Old browser: the cards stay plain links to the clips.
  var player = dialog.querySelector('.game-player');
  var opener = null;
  document.querySelectorAll('a.game-open').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      opener = a;
      dialog.querySelector('h2').textContent = a.dataset.name;
      dialog.querySelector('.game-channel').textContent = a.dataset.channel;
      var video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.muted = true; // Starts silent, like the previews; the visitor turns the sound on.
      video.volume = 0.4;
      video.poster = a.querySelector('video').poster;
      video.setAttribute('aria-label', a.dataset.name);
      video.src = a.href;
      player.replaceChildren(video);
      if (!reduced.matches) video.play().catch(function () {});
      dialog.showModal();
      sync();
    });
  });
  dialog.querySelector('button').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', function () {
    var video = player.querySelector('video');
    if (video) video.pause();
    player.replaceChildren();
    if (opener) opener.focus({ preventScroll: true });
    sync();
  });
})();
</script>
<script>
(function () {
  var KEY = 'lang-switch-position';

  // Switching language: remember the section being read and where it sits on screen,
  // so the other language opens at the same place instead of at the top.
  document.querySelectorAll('.langs a[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('lang', a.dataset.lang); } catch (e) {}
      var anchor = null;
      document.querySelectorAll('main [id]:not(#main), footer[id]').forEach(function (el) {
        if (el.getBoundingClientRect().top <= 120) anchor = el;
      });
      var position = anchor && window.scrollY > 0 ? { id: anchor.id, offset: anchor.getBoundingClientRect().top } : { top: true };
      try { sessionStorage.setItem(KEY, JSON.stringify(position)); } catch (e) {}
      if (location.hash) a.href = a.getAttribute('href') + location.hash;
    });
  });

  // Arriving from a language switch: restore that place instantly, without a scroll animation.
  var saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(KEY)); sessionStorage.removeItem(KEY); } catch (e) {}
  function restore() {
    if (saved.top) return window.scrollTo(0, 0);
    var el = document.getElementById(saved.id);
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - saved.offset);
  }
  if (saved) {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    restore();
    // Web fonts change line heights when they arrive, which moves everything below. Keep the place
    // while the layout settles (at most 3 s), unless the visitor starts scrolling.
    var moved = false;
    var stop = function () { moved = true; };
    window.addEventListener('wheel', stop, { once: true, passive: true });
    window.addEventListener('touchstart', stop, { once: true, passive: true });
    window.addEventListener('keydown', stop, { once: true });
    if ('ResizeObserver' in window) {
      var observer = new ResizeObserver(function () { if (!moved) restore(); });
      observer.observe(document.body);
      setTimeout(function () { observer.disconnect(); }, 3000);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!moved) restore(); });
  }

  document.querySelectorAll('a[data-open]').forEach(function (a) {
    a.addEventListener('click', function () { var d = document.getElementById(a.dataset.open); if (d) d.open = true; });
  });

  // Smooth scrolling only for clicks inside the page, never for arriving on it.
  requestAnimationFrame(function () { document.documentElement.classList.add('smooth'); });
})();
try { if (document.querySelector('.langs [aria-current]')) localStorage.setItem('lang', '${code}'); } catch (e) {}
</script>
</body>
</html>
`;
}

/** Root page: English content, but returns a visitor who explicitly chose Portuguese to their language. */
export function renderRoot(opts) {
  const html = renderPage('en', { ...opts, path: '' });
  const redirect = `<script>try{if(localStorage.getItem('lang')==='pt-BR')location.replace('pt-BR/'+location.hash)}catch(e){}</script>`;
  return html
    .replace('<script>document.documentElement', `${redirect}\n<script>document.documentElement`)
    // On the root page the language links must not overwrite the stored choice by merely loading.
    .replace(`try { if (document.querySelector('.langs [aria-current]')) localStorage.setItem('lang', 'en'); } catch (e) {}\n`, '');
}

export function renderNotFound({ siteUrl }) {
  const en = LOCALES.en.notFound;
  const pt = LOCALES['pt-BR'].notFound;
  // A 404 can be served at any depth, so it uses absolute URLs.
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(en.title)} · Heloisa Oller Torres</title>
<meta name="robots" content="noindex">
<link rel="icon" href="${siteUrl}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${siteUrl}styles.css?v=${CSS_VERSION}">
</head>
<body class="not-found">
<main id="main" class="wrap nf">
  ${pixel('heart', 'deco nf-heart', 6)}
  <h1>${esc(en.title)}</h1>
  <p>${esc(en.text)}</p>
  <p><a class="btn btn-primary" href="${siteUrl}en/">${esc(en.back)}</a></p>
  <div lang="pt-BR" class="nf-pt">
    <h2>${esc(pt.title)}</h2>
    <p>${esc(pt.text)}</p>
    <p><a class="btn btn-ghost" href="${siteUrl}pt-BR/">${esc(pt.back)}</a></p>
  </div>
</main>
</body>
</html>
`;
}
