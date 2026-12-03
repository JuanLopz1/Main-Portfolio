import { projects, site } from '../content/projects.mjs';
import { columns, reviewStatuses as statuses } from '../public/scripts/address-validation.mjs';

export const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const paths = {
  right: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  left: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  external: '<path d="M6 18 18 6M8 6h10v10"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  table: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-12 0v9"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
};

export function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

const detailUrl = project => `/projects/${project.slug}/`;
const tags = list => `<ul class="tags" aria-label="Technologies">${list.map(text => `<li>${escape(text)}</li>`).join('')}</ul>`;
const kicker = text => `<p class="kicker">${escape(text)}</p>`;
const linkDestination = (href, newTab) => `href="${escape(href)}"${newTab ? ' target="_blank" rel="noopener"' : ''}`;
const linkLabel = (label, newTab) => `${escape(label)}${newTab ? '<span class="sr-only"> (opens in a new tab)</span>' : ''}`;
const button = (href, label, kind, glyph, { id, newTab } = {}) => `<a ${id ? `id="${escape(id)}" ` : ''}class="button button-${kind}" ${linkDestination(href, newTab)}>${linkLabel(label, newTab)}${glyph ? icon(glyph) : ''}</a>`;
const link = (href, label, glyph = 'right', extra = '', newTab = false) => `<a class="text-link ${extra}" ${linkDestination(href, newTab)}>${glyph === 'left' ? icon(glyph) : ''}${linkLabel(label, newTab)}${glyph !== 'left' ? icon(glyph) : ''}</a>`;
const demoLink = (href, label) => link(href, label, 'external', '', true);
const image = (shot, eager = false) => `<img src="/assets/${escape(shot.src)}" width="${shot.width}" height="${shot.height}" alt="${escape(shot.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;

function nav() {
  return `<header class="site-header dark"><nav class="wrap site-nav" aria-label="Main">
    <a class="brand" href="/" aria-label="Juan López home"><img class="monogram" src="/assets/favicon.svg" width="35" height="35" alt=""><span class="brand-name">Juan López</span></a>
    <ul><li><a class="nav-link" href="/#projects">Projects</a></li><li><a class="nav-link" href="/#about">About</a></li><li><a class="nav-link" href="/#contact">Contact</a></li><li class="nav-resume-item"><a class="nav-link nav-resume" href="${site.resume}">Resume</a></li><li><button class="theme-toggle" type="button" data-theme-toggle hidden>Light</button></li></ul>
  </nav></header>`;
}

function footer() {
  return `<footer class="footer dark"><div class="wrap"><p>Juan López <span aria-hidden="true">·</span> Ontario, Canada</p>${link(site.resume, 'View resume', 'external')}</div></footer>`;
}

export function page({ title, description, path, body, stylesheet, script, noindex = false }) {
  const canonical = escape(site.url + path);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b0b0b">
  <script src="/scripts/theme.js"></script>
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  ${stylesheet ? `<link rel="stylesheet" href="/assets/${stylesheet}">` : ''}
  ${noindex ? '<meta name="robots" content="noindex">' : ''}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Juan López">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:image" content="${site.url}/assets/share.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Juan López, software, data and automation. Portfolio of projects from Ontario, Canada.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(title)}">
  <meta name="twitter:description" content="${escape(description)}">
  <meta name="twitter:image" content="${site.url}/assets/share.jpg">
  ${path === '/' ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "ProfilePage", "@id": site.url + "/#profile", url: site.url + "/", mainEntity: { "@type": "Person", "@id": site.url + "/#person", name: "Juan David López Murillo", alternateName: site.name, url: site.url + "/", description: site.description, jobTitle: "IT Coordinator", sameAs: [site.linkedin] } }).replace(/</g, "\\u003c")}</script>` : ''}
  <script type="module" src="/scripts/project-navigation.mjs"></script>
  ${script ? `<script type="module" src="/scripts/${script}"></script>` : ''}
</head>
<body class="${stylesheet === 'demo.css' ? 'demo-page' : 'portfolio-page'}">
  <a class="skip-link" href="#main">Skip to main content</a>
  ${nav()}
  <main id="main" tabindex="-1">${body}</main>
  ${footer()}
</body>
</html>\n`;
}

function card(project) {
  const projectLink = `<a id="featured-${project.slug}" class="project-card-link" href="${detailUrl(project)}" aria-label="View project: ${escape(project.title)}"><span>View project</span>${icon('right')}</a>`;
  return `<article class="project-card">
    <div class="project-shot">${image(project.cardImage ?? project.image)}</div>
    <div class="card-content">
      <div class="card-heading"><h3>${escape(project.title)}</h3><p class="project-category">${escape(project.area)}</p></div>
      <p class="card-summary">${escape(project.summary)}</p>
      ${tags(project.stack)}
      <div class="actions">${projectLink}${project.demo ? demoLink(project.demo.href, project.demo.label) : ''}</div>
    </div>
  </article>`;
}

export function home() {
  const [amt] = projects;
  return page({ title: "Juan López | Software, Data & Automation in Ontario", description: site.description, path: '/', body: `
    <section class="hero dark" aria-labelledby="hero-title">
      <div class="wrap">
        <div class="hero-meta"><p>IT Coordinator</p><p>Ontario, Canada</p></div>
        <h1 id="hero-title" class="hero-name"><span>Juan</span> <span>López</span></h1>
        <div class="hero-bottom">
          <div class="hero-copy">
            <p class="hero-role">Software development<br> &amp; data automation.</p>
            <p class="hero-intro">I build tools for checking and moving data, automating repeatable work and making records easier to manage.</p>
            <div class="actions">
              ${button('#projects', 'Explore projects', 'primary', 'down')}
              ${link(site.resume, 'View resume', 'external')}
              ${link(site.bot, `Talk to ${site.botName}`, 'external', '', true)}
            </div>
          </div>
          <article class="hero-feature" aria-label="Featured project: Address Migration Toolkit">
            <div class="hero-feature-image">${image(amt.image, true)}</div>
            <div class="hero-feature-caption">
              <div><p class="project-category">Python · Data automation</p><h2><a id="hero-project" class="project-card-link" href="${detailUrl(amt)}">Address Migration Toolkit${icon('right')}</a></h2></div>
              ${demoLink(amt.demo.href, 'Try demo')}
            </div>
          </article>
        </div>
      </div>
    </section>
    <section id="projects" class="section wrap" aria-labelledby="featured-title">
      <div class="section-title"><h2 id="featured-title">Selected<br> work.</h2><p>Applications, automation<br> and a game you can play.</p></div>
      <div class="feature-grid">${projects.filter(project => project.featured).map(card).join('')}</div>
    </section>
    <section class="section project-index wrap" aria-labelledby="index-title">
      <div class="section-title index-heading"><h2 id="index-title">All projects</h2></div>
      <ul class="index-list">${projects.map(project => `<li><a id="project-${project.slug}" class="index-link" href="${detailUrl(project)}">
        <span><span class="index-title">${escape(project.title)}</span><span class="index-area">${escape(project.area)}</span></span>
        <span class="index-status">${escape(project.status)}</span>${icon('right')}
      </a></li>`).join('')}</ul>
    </section>
    <section id="about" class="section about" aria-labelledby="about-title">
      <div class="wrap about-grid">
        <h2 id="about-title">A little<br> about me.</h2>
        <div class="about-copy"><p class="intro">I’m Juan David López Murillo, an IT Coordinator at PenFinancial Credit Union in Welland. I support workplace technology and build Python and SQL workflows for data validation, migration and reporting. I’m also finishing the Computer Programming and Analysis advanced diploma at Niagara College.</p><h3>Professional goal</h3><p>My goal is to grow as a technology professional by building practical software, automating business processes and using data to solve real-world problems. I want to continue developing my technical and leadership skills while contributing to meaningful projects.</p>${link(site.resume, 'View my resume', 'external')}
        <dl class="profile-facts"><div><dt>PenFinancial Credit Union</dt><dd>IT Coordinator · May 2026–Present</dd></div><div><dt>Niagara College</dt><dd>Computer Programming and Analysis · Expected December 2026</dd></div><div><dt>Based in</dt><dd>Ontario, Canada</dd></div></dl>
        </div>
      </div>
    </section>
    <section id="contact" class="section contact dark" aria-labelledby="contact-title">
      <div class="wrap"><h2 id="contact-title">Let’s talk.</h2><div class="contact-grid">
      <a class="contact-email" href="mailto:${site.email}">${site.email}${icon('external')}</a>
      <div class="actions">${link(site.linkedin, 'LinkedIn', 'external')}${link(site.bot, site.botName, 'external', '', true)}</div></div></div>
    </section>` });
}

export function detail(project) {
  const action = project.demo ? button(project.demo.href, project.demo.label, 'primary', 'external', { id: 'project-action', newTab: true }) : '';
  const watch = project.media ? button('#project-demo', project.media.label, action ? 'outline' : 'primary', 'down') : '';
  const gallery = [project.media ? null : project.image, ...(project.gallery ?? [])].filter(Boolean);
  return page({ title: `${project.title} | Juan López`, description: project.summary, path: detailUrl(project), body: `
    <section class="project-hero dark" aria-labelledby="project-title"><div class="wrap">
      ${link(`/#project-${project.slug}`, 'Back to projects', 'left', 'back-link')}
      ${kicker(project.context)}
      <h1 id="project-title">${escape(project.title)}</h1>
      <p class="lede">${escape(project.summary)}</p>
      ${action || watch ? `<div class="actions">${action}${watch}</div>` : ''}
    </div></section>
    ${project.media ? `<section class="wrap project-demo" id="project-demo" tabindex="-1" aria-labelledby="project-demo-title">
      <h2 id="project-demo-title">${escape(project.media.heading)}</h2>
      <figure class="detail-shot"><video controls playsinline preload="none" width="${project.media.width}" height="${project.media.height}" poster="/assets/${escape(project.image.src)}" aria-labelledby="project-demo-title" aria-describedby="demo-caption"><source src="/assets/${escape(project.media.src)}" type="video/mp4"></video><figcaption id="demo-caption">${escape(project.media.caption)}</figcaption></figure>
    </section>` : ''}
    <div class="section wrap detail-layout">
      <div class="detail-content">
        <section><h2>The problem</h2><p>${escape(project.problem)}</p></section>
        <section><h2>${escape(project.creditTitle ?? 'What I built')}</h2><p>${escape(project.contribution)}</p></section>
        ${project.workflow ? `<section><h2>How it works</h2><p>${escape(project.workflow)}</p></section>` : ''}
        <section><h2>What it does</h2><ul>${project.features.map(feature => `<li>${escape(feature)}</li>`).join('')}</ul></section>
        ${gallery.map(shot => `<figure class="detail-shot">${image(shot)}${shot.caption ? `<figcaption>${escape(shot.caption)}</figcaption>` : ''}</figure>`).join('')}
        <section><h2>Result and lessons</h2><p>${escape(project.outcome)}</p></section>
      </div>
      <aside class="detail-aside" aria-label="Project facts">
        <section><h2>Skills demonstrated</h2><h3>Primary skills</h3>${tags(project.primarySkills)}<h3>Secondary skills</h3>${tags(project.secondarySkills)}</section>
        <section><h2>Stack</h2>${tags(project.stack)}</section>
        <section><h2>${escape(project.status)}</h2><p>${escape(project.instructions)}</p>${project.demo ? demoLink(project.demo.href, project.demo.label) : ''}</section>
      </aside>
    </div>` });
}

export function demo() {
  return page({ title: 'Address Migration Toolkit Demo | Juan López', description: 'Try local CSV validation, duplicate detection and report export on synthetic address records.', path: '/demos/address-migration/', stylesheet: 'demo.css', script: 'address-demo.mjs', body: `
    <section class="demo-heading dark" aria-labelledby="demo-title"><div class="wrap">
      ${link('/projects/address-migration-toolkit/', 'Project case study', 'left', 'back-link')}
      ${kicker('Cedar Vale Cooperative / Fictional data')}
      <h1 id="demo-title">Address Migration Toolkit</h1>
      <p>Parse and review fictional addresses with the Python rules from the original toolkit. The file stays in your browser.</p>
    </div></section>
    <div class="wrap demo-shell">
      <section class="demo-panel controls-panel" aria-labelledby="input-title">
        <div class="panel-heading"><div><h2 id="input-title">1. Load a CSV</h2><p id="input-summary">No CSV loaded</p></div><button class="button button-quiet" type="button" id="reset-demo" disabled>Reset</button></div>
        <div class="actions"><button class="button button-outline" type="button" id="load-sample">Load sample CSV</button><button class="button button-outline" type="button" id="choose-file" aria-describedby="file-guidance">Choose CSV</button><input type="file" id="csv-file" accept=".csv,text/csv" hidden></div>
        <p class="file-guidance" id="file-guidance">Use synthetic records only. Up to 1 MB or 5,000 rows. Files stay in this browser tab.</p>
        <details class="csv-format"><summary>Required CSV format</summary><p>Use the header <code>${columns.join(', ')}</code>. The sample uses <code>NORTH</code>, <code>SOUTH</code>, or <code>WEST</code> with <code>DEMO-###</code> postal codes. You can also enter region and postal formats with invented addresses.</p></details>
        <p id="demo-error" class="demo-error" role="alert" hidden></p>
      </section>
      <section class="demo-panel controls-panel" aria-labelledby="check-title">
        <div class="panel-heading"><div><h2 id="check-title">2. Run validation</h2><p id="demo-status" role="status">Load the sample or choose a synthetic CSV to get started.</p></div></div>
        <div class="actions"><button class="button button-primary" type="button" id="run-validation" disabled>Run validation${icon('right')}</button><button class="button button-outline" type="button" id="download-report" disabled>Download report${icon('download')}</button></div>
        <div class="progress-meta"><label for="demo-progress">Processing progress</label><span id="progress-label">0% complete</span></div>
        <progress id="demo-progress" value="0" max="1"></progress>
      </section>
      <section class="demo-panel results-panel" id="results-panel" aria-labelledby="results-title">
        <div class="panel-heading result-heading"><div><h2 id="results-title">3. Review results</h2><p id="result-count">Preview</p></div><label class="filter-label" for="result-filter">Result status<select id="result-filter" disabled><option value="">All statuses</option>${statuses.map(status => `<option>${escape(status)}</option>`).join('')}</select></label></div>
        <dl class="result-stats">${statuses.map((status, index) => `<div class="stat stat-${index}"><dt>${escape(status)}</dt><dd data-result-status="${escape(status)}">0</dd></div>`).join('')}</dl>
        <div class="table-wrap" tabindex="0" role="region" aria-label="Validation results preview">
          <table><caption class="sr-only">First eight records matching the selected status</caption><thead><tr><th scope="col">Record ID</th><th scope="col">Input street</th><th scope="col">Parsed address</th><th scope="col">Status</th><th scope="col">Detail</th></tr></thead><tbody id="result-rows"><tr><td colspan="5">Results will appear here after validation.</td></tr></tbody></table>
        </div>
      </section>
    </div>` });
}

export function notFound() {
  return page({ title: 'Page not found | Juan López', description: 'Return to the portfolio of Juan López.', path: '/404.html', noindex: true, body: `
    <section class="section wrap not-found"><h1>Page not found</h1><p>The page may have moved.</p>${link('/', 'Return to the portfolio', 'left')}</section>` });
}

export function schedulingDemo() {
  return page({ title: 'Movement Unlimited Scheduling Demo | Juan López', description: 'Book and cancel fictional sessions in a browser-based scheduling demo.', path: '/demos/movement-unlimited/', stylesheet: 'demo.css', script: 'scheduling-demo.mjs', body: `
    <section class="demo-heading dark" aria-labelledby="demo-title"><div class="wrap">
      ${link('/projects/movement-unlimited/', 'Project case study', 'left', 'back-link')}
      ${kicker('Browser demo / Fictional schedule')}
      <h1 id="demo-title">Movement Unlimited</h1>
      <p>Book a session and see it on the schedule. This independent demo uses fictional participants and keeps your changes in this tab.</p>
    </div></section>
    <div class="wrap demo-shell schedule-demo">
      <section class="demo-panel" aria-labelledby="booking-title">
        <div class="panel-heading"><div><h2 id="booking-title">Book a session</h2><p>Select a participant, a session type and a time.</p></div></div>
        <form class="booking-form" id="booking-form">
          <div><label for="participant">Participant</label><select id="participant" required><option>Alex R.</option><option>Riley M.</option><option>Sam K.</option></select></div>
          <div><label for="session-type">Session type</label><select id="session-type" required><option>Private session</option><option>Semi-private session</option></select></div>
          <div><label for="schedule-day">Day</label><select id="schedule-day" required></select></div>
          <div><label for="schedule-time">Time</label><select id="schedule-time" required></select></div>
          <button type="submit" class="button button-primary" id="book-session" disabled>Book session${icon('right')}</button>
        </form>
        <p id="booking-error" class="demo-error" role="alert" hidden></p>
        <p id="booking-status" class="schedule-status" role="status"></p>
        <noscript><p>Enable JavaScript to use the scheduling demo.</p></noscript>
      </section>
      <section class="demo-panel" aria-labelledby="schedule-title">
        <div class="panel-heading"><div><h2 id="schedule-title">Schedule</h2><p id="schedule-label">Sample week</p></div><button type="button" class="button button-outline" id="reset-schedule" disabled>Reset demo</button></div>
        <ul id="schedule-list" class="schedule-list" aria-label="Sessions for the selected day"></ul>
      </section>
    </div>` });
}
