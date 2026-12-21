// Builds sopportal.app: plain pages written into this folder, ready for GitHub Pages.
//
//   node tools/build.mjs [--demo <demo copy folder>] [--shots <pictures folder>]
//
// --demo   copies in a fresh demo copy (made by the portal project's dev/demo-copy.ts)
// --shots  copies in fresh pictures of the portal (made by its dev/site-pictures.ts)
// Without them, the demo and pictures already here are kept and only the pages are rewritten.
//
// The words on the pages are in tools/pages.mjs. Nothing is fetched from anywhere.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from './pages.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://sopportal.app';
const args = process.argv.slice(2);
const opt = (name) => {
  const at = args.indexOf(name);
  return at >= 0 ? resolve(args[at + 1]) : '';
};

const demoFrom = opt('--demo');
if (demoFrom) {
  if (!existsSync(join(demoFrom, 'demo-copy.json'))) throw new Error(`${demoFrom} is not a demo copy.`);
  // Only the parts the demo tool makes are replaced. The demo's front door and phone frame are pages of this site.
  for (const name of ['staff', 'manager', 'assets', 'demo.js', 'demo.css', 'demo-data.js', 'demo-copy.json', 'guides.json']) {
    rmSync(join(ROOT, 'demo', name), { recursive: true, force: true });
    cpSync(join(demoFrom, name), join(ROOT, 'demo', name), { recursive: true });
  }
  console.log('demo copy brought in');
}
const shotsFrom = opt('--shots');
if (shotsFrom) {
  rmSync(join(ROOT, 'assets', 'shots'), { recursive: true, force: true });
  mkdirSync(join(ROOT, 'assets', 'shots'), { recursive: true });
  for (const f of readdirSync(shotsFrom)) if (/\.(webp|json)$/.test(f)) cpSync(join(shotsFrom, f), join(ROOT, 'assets', 'shots', f));
  console.log('pictures brought in');
}

const sizes = JSON.parse(readFileSync(join(ROOT, 'assets', 'shots', 'sizes.json'), 'utf8'));
const guides = JSON.parse(readFileSync(join(ROOT, 'demo', 'guides.json'), 'utf8'));
const { formAction, signup: signupOn = false, termsVersion = '' } = JSON.parse(readFileSync(join(ROOT, 'tools', 'site.json'), 'utf8'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  clip: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M8.2 13.9 7 22l5-3 5 3-1.2-8.1"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="10" r="1"/><path d="M12 21a3 3 0 0 1 0-6h2a3 3 0 0 0 3-3"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1Z"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  download: '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M5 21h14"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M20 20v.01M17 20v.01M20 17v.01"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] ?? ICONS.check}</svg>`;

/** Everything a page's words can use. r is the way back to the top folder from that page. */
function helpers(r) {
  const shot = (name, alt, { cls = 'shot browser', eager = false } = {}) => {
    const size = sizes[name];
    if (!size) throw new Error(`No picture called ${name}`);
    return `<span class="${cls}"><img src="${r}assets/shots/${name}.webp" width="${size.w}" height="${size.h}" alt="${esc(alt)}"${eager ? '' : ' loading="lazy"'} decoding="async"></span>`;
  };
  const phone = (name, alt, opts = {}) => shot(name, alt, { cls: 'phone', ...opts });
  const callForm = () => `<form class="contact-form" action="${esc(formAction)}" method="post" data-send-form data-thanks="Thank you. Your request is on its way, and we will email you to arrange a call.">
<input type="hidden" name="_subject" value="SOP Portal call request">
<input type="hidden" name="source" value="sopportal.app">
<label class="hp" aria-hidden="true">Leave this empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label>
<div class="two">
<label>Your name<input type="text" name="name" autocomplete="name" required></label>
<label>Work email<input type="email" name="email" autocomplete="email" required></label>
</div>
<div class="two">
<label>Company<input type="text" name="company" autocomplete="organization" required></label>
<label>How many people would sign in?<select name="teamSize" required><option value="">Choose one</option><option>Up to 10</option><option>11 to 25</option><option>26 to 50</option><option>51 to 100</option><option>More than 100</option><option>Not sure yet</option></select></label>
</div>
<label><span>What would you like to improve first? <span class="optional">(optional)</span></span><textarea name="message" rows="5" placeholder="For example: training new employees, the opening and closing routine, getting old SOPs out of binders"></textarea></label>
<button class="button" type="submit">Request my call</button>
<p class="form-status" data-form-status aria-live="polite" hidden></p>
<p class="form-note">This goes to TechSavvy Consulting through Formspree, the service that delivers our website forms. We use it only to reply to you.</p>
</form>`;
  // For customers who cannot reach Contact support in their own portal (the terms name this page).
  const supportForm = () => `<form class="contact-form" action="${esc(formAction)}" method="post" data-send-form data-thanks="Thank you. Your request is on its way, and we will confirm by email. If you have not heard from us within two business days, call (918) 400-2424.">
<input type="hidden" name="_subject" value="SOP Portal customer support">
<input type="hidden" name="source" value="sopportal.app/support">
<label class="hp" aria-hidden="true">Leave this empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label>
<label>What do you need?<select name="topic" required><option value="">Choose one</option><option>Cancel our subscription</option><option>We cannot reach our portal</option><option>Our portal is suspended</option><option>Billing question</option><option>Get our files after leaving</option><option>Another notice or question</option></select></label>
<div class="two">
<label>Business name<input type="text" name="company" autocomplete="organization" required></label>
<label><span>Portal web address <span class="optional">(if you know it)</span></span><input type="text" name="portal" autocomplete="off"></label>
</div>
<div class="two">
<label>Your name<input type="text" name="name" autocomplete="name" required></label>
<label>Work email<input type="email" name="email" autocomplete="email" required></label>
</div>
<label><span>Phone <span class="optional">(optional)</span></span><input type="tel" name="phone" autocomplete="tel"></label>
<label>Details<textarea name="message" rows="5" required placeholder="For a cancellation, include the date you want the service to end"></textarea></label>
<button class="button" type="submit">Send request</button>
<p class="form-status" data-form-status aria-live="polite" hidden></p>
<p class="form-note">This goes to TechSavvy Consulting through Formspree, the service that delivers our website forms.</p>
</form>`;
  // The sign-up form. It records which version of the terms the person agreed to.
  const signupForm = () => `<form class="contact-form signup-form" action="${esc(formAction)}" method="post" data-send-form data-thanks="Thank you. Your sign-up is on its way. We will email you to confirm your order, and again with your billing start date once your portal is created.">
<input type="hidden" name="_subject" value="SOP Portal sign-up">
<input type="hidden" name="source" value="sopportal.app/signup">
<input type="hidden" name="termsVersion" value="${esc(termsVersion)}">
<label class="hp" aria-hidden="true">Leave this empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label>
<label>Plan<select name="plan" required data-plan><option value="">Choose one</option><option value="Up to 10 people, $179 a month">Up to 10 people, $179 a month</option><option value="Up to 25 people, $249 a month">Up to 25 people, $249 a month</option><option value="Up to 50 people, $319 a month">Up to 50 people, $319 a month</option></select></label>
<div class="two">
<label>Business legal name<input type="text" name="company" autocomplete="organization" required></label>
<label>Business phone<input type="tel" name="phone" autocomplete="tel" required></label>
</div>
<div class="two">
<label>Your name<input type="text" name="name" autocomplete="name" required></label>
<label>Your title<input type="text" name="title" autocomplete="organization-title" required></label>
</div>
<div class="two">
<label>Work email<input type="email" name="email" autocomplete="email" required></label>
<label><span>Billing email <span class="optional">(if different)</span></span><input type="email" name="billingEmail" autocomplete="off"></label>
</div>
<label>Do you want our help adding your SOPs?<select name="setupHelp" required><option value="">Choose one</option><option>No, we will add them ourselves</option><option>Yes, send us a quote for setup help</option><option>Not sure yet</option></select></label>
<label><span>Anything we should know? <span class="optional">(optional)</span></span><textarea name="message" rows="4"></textarea></label>
<label class="agree"><input type="checkbox" name="agreed" value="I agree to the SOP Portal Terms of Service, effective ${esc(termsVersion)}" required><span>I have read and agree to the <a class="text-link" href="${r}terms/" target="_blank" rel="noopener">SOP Portal Terms of Service</a> and the <a class="text-link" href="${r}privacy/" target="_blank" rel="noopener">Privacy Notice</a>, and I am authorized to sign up for this business.</span></label>
<button class="button" type="submit">Sign up</button>
<p class="form-status" data-form-status aria-live="polite" hidden></p>
<p class="form-note">No card is taken on this page. This goes to TechSavvy Consulting through Formspree, the service that delivers our website forms. We will email you a copy of your order.</p>
</form>`;
  return { r, esc, icon, shot, phone, callForm, supportForm, signupForm, signupOn, termsVersion, guides };
}

function layout(page, body, r) {
  const url = `${SITE}/${page.path}`;
  // Features and Pricing are places on the home page. The demo and the FAQ have pages of their own.
  const nav = [
    ['#features', 'Features'],
    ['demo/', 'Live demo'],
    ['#pricing', 'Pricing'],
    ['faq/', 'FAQ'],
  ];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#14324d">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SOP Portal by TechSavvy Consulting">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/brand/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="SOP Portal: procedure software for small businesses, by TechSavvy Consulting">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/brand/icon.png">
<link rel="stylesheet" href="${r}assets/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
<div class="utility-bar"><div class="container utility-inner"><span class="utility-note">SOP Portal is made and supported by TechSavvy Consulting in Tulsa.</span><span><a href="tel:+19184002424">(918) 400-2424</a> &nbsp;·&nbsp; <a href="https://techsavvy.consulting/" target="_blank" rel="noopener">techsavvy.consulting</a></span></div></div>
<header class="site-header"><div class="container header-inner">
<div class="brand"><a class="brand-logo" href="https://techsavvy.consulting/" target="_blank" rel="noopener"><img src="${r}assets/brand/logo-final.png" width="132" height="44" alt="TechSavvy Consulting: go to techsavvy.consulting"></a><a class="brand-name" href="${r}">SOP Portal</a></div>
<a class="header-call" href="${r}#request-a-call">Request a call</a>
<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site_nav">Menu</button>
<nav class="site-nav" id="site_nav" aria-label="Main">
<a href="${page.path === '' && !page.file ? '#top' : r}">Home</a>
${nav.map(([href, label]) => `<a href="${r}${href}"${page.path === href ? ' aria-current="page"' : ''}>${label}</a>`).join('\n')}
<a class="button" href="${r}#request-a-call">Request a call</a>
</nav>
</div></header>
<main id="main">
${body}
</main>
<footer class="site-footer"><div class="container">
<div class="footer-grid">
<div class="footer-brand"><a href="https://techsavvy.consulting/" target="_blank" rel="noopener"><img src="${r}assets/brand/logo-final.png" width="170" height="57" alt="TechSavvy Consulting: go to techsavvy.consulting"></a><p>SOP Portal keeps how your business does things in one place your staff will use. Made, hosted and supported by TechSavvy Consulting.</p></div>
<div><h2>SOP Portal</h2><ul><li><a href="${r}#features">Features</a></li><li><a href="${r}#pricing">Pricing</a></li><li><a href="${r}faq/">FAQ</a></li>${signupOn ? `<li><a href="${r}signup/">Sign up</a></li>` : ''}</ul></div>
<div><h2>Try it</h2><ul><li><a href="${r}demo/">Live demo</a></li><li><a href="${r}demo/staff/">Explore as staff</a></li><li><a href="${r}demo/manager/">Explore as a manager</a></li><li><a href="${r}demo/phone/">Explore mobile</a></li></ul></div>
<div><h2>Talk to us</h2><ul><li><a href="${r}#request-a-call">Request a call</a></li><li><a href="${r}support/">Customer support</a></li><li><a href="tel:+19184002424">(918) 400-2424</a></li><li><a href="https://techsavvy.consulting/" target="_blank" rel="noopener">techsavvy.consulting</a></li></ul></div>
</div>
<div class="footer-base">© 2026 TechSavvy Consulting, LLC. The demo uses a sample company and fictional people.${signupOn ? ` &nbsp;·&nbsp; <a href="${r}terms/">Terms of Service</a> &nbsp;·&nbsp; <a href="${r}privacy/">Privacy Notice</a>` : ''}</div>
</div></footer>
<script src="${r}assets/site.js" defer></script>
</body>
</html>
`;
}

// Pages the site used to have. Their folders are taken away so no old copy stays live.
for (const old of ['features', 'pricing', 'guide']) rmSync(join(ROOT, old), { recursive: true, force: true });

// The sign-up page, the terms and the privacy notice go out together, and only when tools/site.json says so.
const live = pages.filter((p) => signupOn || !p.legal);
if (!signupOn) for (const p of pages) if (p.legal) rmSync(join(ROOT, p.path), { recursive: true, force: true });

let written = 0;
for (const page of live) {
  const depth = page.path.split('/').filter(Boolean).length;
  // The not-found page is shown for an address at any depth, so its links start from the top.
  const r = page.root ? '/' : depth ? '../'.repeat(depth) : './';
  const file = join(ROOT, page.path, page.file ?? 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(page, page.body(helpers(r)), r));
  written++;
}

// Pictures no page shows are taken away, so nothing unused is left on the public site.
const shown = new Set();
for (const page of live) for (const m of readFileSync(join(ROOT, page.path, page.file ?? 'index.html'), 'utf8').matchAll(/assets\/shots\/([a-z0-9-]+\.webp)/g)) shown.add(m[1]);
for (const name of readdirSync(join(ROOT, 'assets', 'shots'))) if (name.endsWith('.webp') && !shown.has(name)) rmSync(join(ROOT, 'assets', 'shots', name));

const listed = live.filter((p) => !p.hidden);
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `<url><loc>${SITE}/${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
// The demo's own pages carry a "do not list" tag. Search engines may look at them so they can read that tag.
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`${written} pages written`);
