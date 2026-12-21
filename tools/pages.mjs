// The words of sopportal.app. Every claim here was checked against what the
// portal does (its own feature list and code) on 2026-12-21. When the portal
// changes, change the words here and run tools/build.mjs.
//
// The terms of service, privacy notice and sign-up page are in tools/legal.mjs.
// They are only built when "signup" is true in tools/site.json.

import { privacy, signup, terms } from './legal.mjs';

// The plans. The sign-up form (tools/build.mjs), the terms (tools/legal.mjs) and the FAQ below say the same.
const PLANS = [
  { people: 10, price: 179, minutes: 30 },
  { people: 25, price: 249, minutes: 60 },
  { people: 50, price: 319, minutes: 120 },
];

// What search engines read about the product: what it is, who makes it, and the three monthly prices. Nothing here is shown on the page.
const productData = () => JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://sopportal.app/#techsavvy',
      name: 'TechSavvy Consulting, LLC',
      url: 'https://techsavvy.consulting/',
      logo: 'https://sopportal.app/assets/brand/logo-final.png',
      telephone: '+1-918-400-2424',
      address: { '@type': 'PostalAddress', addressLocality: 'Tulsa', addressRegion: 'OK', addressCountry: 'US' },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'SOP Portal',
      url: 'https://sopportal.app/',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web browser',
      description: 'Procedure software for small businesses: keep your SOPs in one place, run them as checklists, and track staff training. Hosted and supported by TechSavvy Consulting.',
      image: 'https://sopportal.app/assets/brand/share.png',
      publisher: { '@id': 'https://sopportal.app/#techsavvy' },
      offers: PLANS.map((p) => ({
        '@type': 'Offer',
        name: `Up to ${p.people} people`,
        price: String(p.price),
        priceCurrency: 'USD',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: String(p.price), priceCurrency: 'USD', unitCode: 'MON', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } },
        url: 'https://sopportal.app/#pricing',
      })),
    },
  ],
}).replace(/</g, '\\u003c');

const home = ({ r, icon, shot, phone, callForm, signupOn }) => `
<section class="hero"><div class="container hero-grid">
<div>
<h1 class="hero-title"><span class="eyebrow">Procedure software for small businesses: SOPs, checklists and training</span><span class="hero-headline">Stop answering the same questions over and over.</span></h1>
<p class="lead">Give your team one place to find instructions, follow checklists, and learn how your business works. See who has read each procedure and completed each checklist.</p>
<div class="button-group"><a class="button" href="${r}demo/">Try the live demo</a><a class="button ghost" href="#request-a-call">Request a call</a></div>
<p class="hero-note">No sign-up. Nothing to install. Explore a sample business right now.</p>
<p class="hero-note hero-price">Plans from $179 a month, with setup and support from TechSavvy. <a class="text-link" href="#pricing">See pricing</a></p>
</div>
<div class="hero-art">
${shot('home', 'The SOP Portal home page: sections down the side, what to do next, and the list of SOPs.', { eager: true })}
${phone('home-phone', 'The same portal on a phone.', { eager: true })}
</div>
</div></section>

<section class="section"><div class="container">
<div class="section-head center"><span class="eyebrow">Why it matters</span><h2>Your business shouldn’t depend on who happens to be working today.</h2><p class="lead">The latest instructions might be in a binder, an old email, a shared folder, or one person’s head. SOP Portal gives your team one place to find the approved procedure and follow it.</p></div>
<div class="grid-3">
<div class="card"><span class="icon">${icon('search')}</span><h3>Fewer repeat questions</h3><p>Managers stop being the search engine for basic instructions. Employees look up the approved procedure themselves, by section or by any word.</p></div>
<div class="card"><span class="icon">${icon('clip')}</span><h3>More consistent work</h3><p>Every procedure runs as a step-by-step checklist. Employees check off each step, add a note if something was different, and the run is saved under their name.</p></div>
<div class="card"><span class="icon">${icon('award')}</span><h3>Clearer training records</h3><p>Employees confirm they read the current version and take a short quiz. One report shows who has read what, their scores, and what is still to do.</p></div>
</div>
<div class="button-group center section-actions"><a class="button" href="${r}demo/">Try the live demo</a><a class="button ghost" href="#pricing">See pricing</a></div>
</div></section>

<section class="section band" id="live-demo"><div class="container band-grid">
<div><span class="eyebrow light">Live demo</span><h2>See how it works in a real workday.</h2><p class="lead band-lead">Open the front-desk opening checklist and check off a few steps. Then see how a manager reviews training and checklist records. It is the real product with a sample company, and nothing you do is saved.</p>
<p class="band-more"><a href="${r}demo/">Or explore the whole demo →</a></p></div>
<div class="doors">
<a class="door" href="${r}demo/staff/sops/FD-01/checklist/"><span class="icon">${icon('clip')}</span><span><b>Try a checklist</b><span>As an employee: open the office, one step at a time.</span></span><span class="go" aria-hidden="true">→</span></a>
<a class="door" href="${r}demo/manager/admin/training/"><span class="icon">${icon('award')}</span><span><b>See the training records</b><span>As a manager: who has read what, quiz scores, checklist runs.</span></span><span class="go" aria-hidden="true">→</span></a>
</div>
</div></section>

<section class="section" id="features"><div class="container">
<div class="section-head center"><span class="eyebrow">Features</span><h2>Built for how small teams really work.</h2></div>

<div class="feature-row">
<div><span class="eyebrow">Find the procedure</span><h3>Every procedure in one place, and they all read the same way.</h3><p>Purpose, what you need before you start, numbered steps, and how you know it worked. Warnings stand out under the step they belong to. Pictures and files stay with the procedure.</p>
<ul class="ticks"><li>Search by any word, or browse by section</li><li>“My SOPs” shows the ones for your job</li><li>Pin the ones you use most</li><li>Print or save any SOP as a PDF</li></ul></div>
${shot('sop', 'An SOP open in the portal, with its checklist, quiz and print buttons.')}
</div>

<div class="feature-row flip">
<div><span class="eyebrow">Checklists where the work happens</span><h3>Follow the steps on a phone, right at the job.</h3><p>The steps of the procedure are the checklist, so there is nothing extra to build. And there is nothing to install: employees open the portal in their phone’s browser, or scan the QR code you print and post where the job is done. The portal keeps the record: who, when, how many steps, and any note they added.</p>
<ul class="ticks"><li>Scan the code at the dock, the counter or the machine</li><li>Notes for “the back door was already locked”</li><li>Every run saved under the person’s name</li></ul>
<a class="text-link only-desk" href="${r}demo/phone/?open=staff/sops/WH-03/checklist/">See it in a phone frame</a></div>
<div class="pair">${phone('checklist-phone', 'A checklist on a phone.')}${phone('sop-phone', 'An SOP on a phone.')}</div>
</div>

<div class="feature-row">
<div><span class="eyebrow">Training records</span><h3>Training that stays next to the procedure.</h3><p>Create a quiz by adding multiple-choice questions to an SOP. Choose which job roles the SOP is for, then review everyone’s scores and read confirmations in one report. Employees see their score right away and are asked again when the SOP changes.</p>
<ul class="ticks"><li>Who has read what, and who has not</li><li>Quiz scores and checklist runs in one report</li><li>Download the report as a spreadsheet</li></ul></div>
${shot('training', 'The training report: who has read each SOP, quiz scores and checklist runs.')}
</div>

<div class="feature-row flip">
<div><span class="eyebrow">Keep procedures up to date</span><h3>Nothing reaches your team until someone approves it.</h3><p>Writers work on a draft while everyone else keeps seeing the approved version. A manager reads what changed, then publishes it or sends it back with a note. Every earlier version is kept and can be brought back.</p>
<ul class="ticks"><li>Employees suggest a change from the SOP itself</li><li>Review dates, so SOPs do not go stale</li><li>Five permission levels, from Viewer to Admin</li></ul></div>
${shot('dashboard', 'The manager’s dashboard: what is waiting for review, requests from employees and reviews that are due.')}
</div>
<div class="button-group center section-actions"><a class="button" href="${r}demo/">Try the live demo</a><a class="button ghost" href="#pricing">See pricing</a></div>
</div></section>

<section class="section section-soft" id="getting-started"><div class="container">
<div class="section-head center"><span class="eyebrow">Set up and supported by TechSavvy</span><h2>You don’t have to figure it out alone.</h2><p class="lead">TechSavvy Consulting is an IT services company in Tulsa, Oklahoma. We set up, host and support your private portal, and you can reach us at <a class="text-link" href="tel:+19184002424">(918) 400-2424</a>.</p></div>

<div class="feature-row">
<div><span class="eyebrow">SOP import</span><h3>Start with the pile you already have.</h3><p>Photos of the checklist on the wall, PDFs, text documents, even scanned handwritten notes: bring documents of any type, all mixed together. SOP import writes the instructions for the AI tool you already use. You give that tool your documents, paste its answer back, and they arrive in the portal as draft SOPs, ready for a manager to check and publish.</p>
<ul class="ticks"><li>Pictures, PDFs, text documents and handwritten notes</li><li>The portal itself sends nothing to any AI service</li><li>Nothing is published until a manager approves it</li><li>Or have us do it for you</li></ul></div>
${shot('import', 'The SOP import page: describe what you have, copy the instructions for your AI tool, paste the answer back.')}
</div>

<ol class="steps">
<li><h3>Gather what you have</h3><p>Binders, documents, checklists on the wall, and the things only one person knows.</p></li>
<li><h3>Bring it in</h3><p>Import it, paste it, type it, or draft new SOPs with AI. If you would rather not, we can do it for you.</p></li>
<li><h3>Review and publish</h3><p>A manager approves each SOP. Add your people, set their jobs, print the QR codes.</p></li>
<li><h3>Use it and improve it</h3><p>Employees run checklists and take quizzes. Their change requests keep the SOPs current.</p></li>
</ol>
<div class="button-group center section-actions"><a class="button" href="#request-a-call">Request a call</a><a class="button ghost" href="#pricing">See pricing</a></div>
</div></section>

<section class="section" id="pricing"><div class="container">
<div class="section-head center one-line"><span class="eyebrow">Pricing</span><h2>Simple monthly pricing. Every feature in every plan.</h2><p class="lead">Pick the plan that fits how many people will sign in. Every plan comes with support and <span class="keep-together">hands-on help.</span></p></div>
<div class="pricing-panel">
<div class="plans-3">
${PLANS.map((p, i) => `<div class="plan plan-${i + 1}">
<div class="plan-head"><span class="plan-icon">${icon('users')}</span><div><span class="plan-kind">Monthly plan</span><h3>Up to ${p.people} people</h3></div></div>
<div class="plan-body">
<p class="price"><span class="amount">$${p.price}</span> <span class="per">a month</span></p>
<p class="plan-help">${icon('clock')}<span><b>${p.minutes} minutes</b> of hands-on help each month</span></p>
<ul class="ticks"><li>${p.people} people can sign in</li><li>Support for questions and technical issues</li><li>Every feature included</li></ul>
<a class="button" href="${signupOn ? `${r}signup/?plan=${p.people}` : '#request-a-call'}">${signupOn ? 'Sign up' : 'Request a call'}</a>
</div></div>`).join('\n')}
</div>
<div class="quote-bar"><span class="quote-icon">${icon('building')}</span><div class="quote-text"><b>More than 50 people?</b><span>We will put together a plan that fits your team.</span></div><a class="button gold" href="#request-a-call">Request a quote <span aria-hidden="true">→</span></a></div>
<div class="pricing-lower">
<div class="price-card"><h3>Every plan includes</h3>
<ul class="tiles"><li><span class="icon">${icon('star')}</span>Every feature</li><li><span class="icon">${icon('shield')}</span>Your own private portal and web address</li><li><span class="icon">${icon('palette')}</span>Your company’s name, logo and colors</li><li><span class="icon">${icon('cloud')}</span>Hosting, updates and backups</li></ul></div>
<div class="price-card"><h3>Good to know</h3>
<ul class="know">
<li><span class="icon">${icon('calendar')}</span><span><b>Six-month minimum,</b> then month to month.</span></li>
<li><span class="icon">${icon('bolt')}</span><span><b>No setup fee to get started.</b> Help adding your SOPs is quoted first.</span></li>
<li><span class="icon">${icon('download')}</span><span><b>Your SOPs stay yours.</b> Download a PDF manual of your published SOPs whenever you like.</span></li>
<li><span class="icon">${icon('clock')}</span><span><b>Hands-on help</b> is us working with you. Unused minutes do not carry over; extra time is $185 an hour.</span></li>
</ul></div>
</div>
<div class="managed-note"><span class="icon">${icon('award')}</span><p><b>Already a TechSavvy managed IT client?</b> SOP Portal may be included in your plan. That may be the case if you are a managed client with ten or more computers on a full Gold or Platinum managed IT plan, though there are exceptions.</p><a class="button ghost" href="#request-a-call">Ask us</a></div>
</div>
<p class="faq-line">Have a question about plans or how it works? <a class="text-link" href="${r}faq/">Read the FAQ</a></p>
</div></section>

<section class="section" id="request-a-call"><span id="book-a-call"></span><div class="container contact-grid">
<div><span class="eyebrow">Request a call</span><h2 class="gap-top">Let’s talk about how your team works.</h2><p class="lead gap-top">Tell us what you’re trying to improve. We’ll email you to arrange a short call, walk through the portal, and talk about setup and pricing.</p>
<ul class="ticks gap-top"><li>No pressure</li><li>A person at TechSavvy Consulting in Tulsa replies</li><li>Or call <a class="text-link" href="tel:+19184002424">(918) 400-2424</a></li></ul></div>
${callForm()}
</div></section>
<script type="application/ld+json">${productData()}</script>
`;

const demo = ({ r, icon, signupOn }) => `
<section class="page-hero"><div class="container">
<span class="demo-label">Sample company · Nothing you do is saved</span>
<h1>Try SOP Portal for yourself.</h1>
<p class="lead">Explore Cedar Ridge Supply Co., a sample business with 18 procedures. No account needed. Choose how you want to see it; you can switch at any time from the strip at the top.</p>
<p class="hero-note" data-demo-back-wrap hidden><a class="text-link" href="https://techsavvy.consulting/custom-software">← Back to TechSavvy Custom Software</a></p>
<div class="door-cards">
<a class="card door-card" href="staff/"><span class="icon">${icon('book')}</span><h3>Explore as staff</h3><p>You are Jo Park at the front desk. Find a procedure, try a checklist, take a quiz, suggest a change.</p><span class="go">Open the staff view →</span></a>
<a class="card door-card" href="manager/"><span class="icon">${icon('users')}</span><h3>Explore as a manager</h3><p>You are Dana Reyes, an Admin. Review drafts, check training records, and see how people and settings are managed.</p><span class="go">Open the manager view →</span></a>
<a class="card door-card only-desk" href="phone/"><span class="icon">${icon('phone')}</span><h3>Preview it on a phone</h3><p>The same portal in a phone frame: section tiles, large buttons and a menu at the bottom.</p><span class="go">Open the phone view →</span></a>
</div>
</div></section>

<section class="section section-soft"><div class="container">
<div class="grid-2">
<div class="card"><h3>Things to try</h3><ul class="ticks gap-top"><li>Search for “delivery” or “password”</li><li>Open “Check the forklift before first use” and run the checklist</li><li>Take its training quiz and see your score</li><li>Show the QR code on an SOP and scan it with your phone</li><li>As a manager, open Training and runs, then Users</li><li>Open Help and follow a walk-through</li></ul></div>
<div class="card"><h3>What the demo does not do</h3><ul class="ticks gap-top"><li>It saves nothing. Buttons that would save show a note instead.</li><li>It has no sign-in page, because there is no account to sign in to.</li><li>Publishing, backups, sending support requests and adding people are switched off.</li><li>Every person, company and SOP in it is fictional.</li></ul></div>
</div>
</div></section>

<section class="cta"><div class="container"><h2>Want to see how this could work for your business?</h2><p>Request a short call and we will walk through it with your kind of work in mind.</p><div class="button-group"><a class="button light" href="${r}#request-a-call">Request a call</a><a class="button ghost-light" href="${r}#pricing">See pricing</a>${signupOn ? `<a class="button ghost-light" href="${r}signup/">Sign up</a>` : ''}</div></div></section>
`;

const phonePage = ({ r }) => `
<div class="container frame-wrap">
<div class="frame"><iframe name="phone" src="../staff/" data-phone-frame title="SOP Portal demo in a phone frame"></iframe></div>
<div class="frame-side">
<span class="demo-label">Sample company · Nothing you do is saved</span>
<h1>SOP Portal on a phone.</h1>
<p>This is the staff view at the size of a phone. Tap around in the frame: section tiles, an SOP, a checklist. The menu sits at the bottom, where a thumb reaches.</p>
<p>On a real phone there is nothing to install. Employees open the portal in their browser, or scan the QR code on an SOP.</p>
<div class="button-group"><a class="button" href="../staff/" target="phone">Staff view</a><a class="button ghost" href="../manager/" target="phone">Manager view</a></div>
<div class="button-group"><a class="button ghost" href="../">All ways to see the demo</a><a class="button ghost" href="${r}#request-a-call">Request a call</a></div>
</div>
</div>
`;

// The questions page. Each group is a panel; each question opens and closes.
const faqGroups = ({ r, signupOn }) => [
  { id: 'getting-started', icon: 'book', title: 'Getting started', items: [
    ['What does SOP stand for?', 'Standard operating procedure: the written steps for doing a job the right way, every time. SOP Portal keeps them in one place your team can search, follow as checklists and be trained on.'],
    ['Can we use the SOPs we already have?', 'Yes. SOP import takes documents of any type, including pictures, PDFs, text documents and scanned handwritten notes, and turns them into drafts with the AI tool you already use. You can also paste or type them in, or have us do it for you.'],
    ['Do employees need to install an app?', 'No. The portal runs in the web browser on a computer, tablet or phone. On a phone it changes shape to fit, with large buttons and a menu at the bottom.'],
    ['Do we have to use AI?', 'No. AI is only an optional helper for drafting and importing SOPs, and you choose the tool. The portal itself sends nothing to any AI service, and a person approves every SOP before it is published.'],
  ] },
  { id: 'using-the-portal', icon: 'users', title: 'Using the portal', items: [
    ['Who can see and change what?', 'There are five levels. Viewers read. Staff also run checklists, take quizzes and suggest changes. Editors write drafts. Managers approve and publish. Admins manage people, settings and backups.'],
    ['Can it look like our company?', 'Yes. The portal carries your company’s name and logo, in your colors. An Admin changes them on one page.'],
    ['Can employees share a computer?', 'Yes. Each person signs in with their own name, on a shared computer or on their own phone, so every checklist and quiz is recorded under the right person.'],
    ['Can employees tell us when a procedure is wrong?', 'Yes. Every SOP has a “Suggest a change” button. The request goes to the people who manage SOPs, and the person who sent it can follow the answer.'],
  ] },
  { id: 'plans-and-billing', icon: 'calendar', title: 'Plans and billing', items: [
    ['What does it cost?', `$179 a month for up to 10 people, $249 for up to 25, and $319 for up to 50. Every plan has every feature, with hosting, updates, backups and support included. For more than 50 people, <a class="text-link" href="${r}#request-a-call">ask us for a quote</a>.`],
    ['Who counts toward the number of people?', 'Everyone who can sign in, managers and Admins included. When someone leaves, switch them off and their place is free for the next person.'],
    ['What if we grow past our plan?', 'The portal tells the Admin when it is nearly full. When it is full, it stops before adding another person and gives one button to ask us for a bigger plan. Nobody already signed up is locked out.'],
    ['Is there a contract?', `There is a six-month minimum. After that it is month to month, and you can cancel with 30 days’ notice through Contact support in your portal. You can give notice during month six and leave when the six months are up. Billing starts on a date we give you once your portal is created.${signupOn ? ` The details are in the <a class="text-link" href="${r}terms/">terms of service</a>.` : ''}`],
    ['Is there a setup fee?', 'Not to get your portal running. There is a setup fee only if you want our help customizing it or adding your SOPs, and we quote it before we start.'],
    ['What is hands-on help?', 'It is us doing work with you, such as adding SOPs, customizing your portal or training your managers. Every plan includes some each month: 30, 60 or 120 minutes. Unused minutes do not carry over. Extra help is $185 an hour, billed in 15-minute increments, and only with your approval.'],
    ['What if we stop using it?', 'Your SOPs are yours. While you subscribe, an Admin can download a PDF manual of your published SOPs and export any single SOP as a PDF. You can also download a spreadsheet of training and checklist records. After a subscription ends, your portal stays available to your Admin for 30 days for those downloads.'],
  ] },
  { id: 'your-information', icon: 'shield', title: 'Your information', items: [
    ['Is our portal backed up?', 'Yes. Backups are part of every plan, and TechSavvy runs them and checks that they succeed. Your portal makes a locked backup of itself every night, and we also back up the server it runs on.'],
    ['What if we need something restored?', 'Contact us and we will restore your portal from a backup. It is free if the cause was our mistake or our hosting. Otherwise it uses your included hands-on minutes first, and we ask before any extra time is billed.'],
    ['Who can see our SOPs?', 'Only the people you give a sign-in to. Every customer has their own private portal, on its own virtual server, with its own web address. TechSavvy keeps a support sign-in so we can maintain your portal and help you.'],
    ['Can we keep patient information in it?', 'No. SOP Portal is for procedures and training records. Patient information, card numbers and Social Security numbers do not belong in it.'],
  ] },
];

const plainText = (s) => s.replace(/<[^>]+>/g, '');

const faq = (h) => {
  const { r, icon } = h;
  const groups = faqGroups(h);
  const panel = (g) => `<div class="fq-group" id="${g.id}">
<div class="fq-head"><span class="icon">${icon(g.icon)}</span><h2>${g.title}</h2><span class="count">${g.items.length} questions</span></div>
${g.items.map(([q, a], i) => `<details class="fq-item"${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
</div>`;
  const data = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: groups.flatMap((g) => g.items).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plainText(a) } })) };
  return `
<section class="page-hero"><div class="container">
<span class="eyebrow">FAQ</span>
<h1>Frequently asked questions</h1>
<p class="lead">Short answers about getting started, plans, and how the portal works. Not here? <a class="text-link" href="${r}#request-a-call">Ask us</a>, or call <a class="text-link" href="tel:+19184002424">(918) 400-2424</a>.</p>
<nav class="fq-jump" aria-label="Question groups">
${groups.map((g) => `<a href="#${g.id}"><span class="icon">${icon(g.icon)}</span>${g.title}</a>`).join('\n')}
</nav>
</div></section>

<section class="section"><div class="container fq-wrap">
<div class="fq-col">
${panel(groups[0])}
${panel(groups[1])}
</div>
<div class="fq-col">
${panel(groups[2])}
${panel(groups[3])}
</div>
</div></section>

<section class="cta"><div class="container"><h2>Still have a question?</h2><p>Request a short call and a person at TechSavvy Consulting in Tulsa will answer it.</p><div class="button-group"><a class="button light" href="${r}#request-a-call">Request a call</a><a class="button ghost-light" href="${r}demo/">Try the live demo</a><a class="button ghost-light" href="${r}#pricing">See pricing</a></div></div></section>
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
`;
};

// For customers who cannot reach Contact support in their own portal. Linked at the foot of the page only.
const support = ({ supportForm }) => `
<section class="page-hero"><div class="container">
<span class="eyebrow">For SOP Portal customers</span>
<h1>Customer support</h1>
<p class="lead">If you can sign in, use <b>Contact support</b> in your portal, next to Help. Use this page when you cannot reach your portal, when it is suspended, or after your subscription has ended.</p>
</div></section>

<section class="section"><div class="container contact-grid">
<div><h2>What happens next</h2>
<ul class="ticks gap-top"><li>A person at TechSavvy reads your request during normal business hours</li><li>For a cancellation or a request for your files, we first check that it is authorized</li><li>We confirm by email</li><li>If you have not heard from us within two business days, call <a class="text-link" href="tel:+19184002424">(918) 400-2424</a></li></ul>
<p class="legal-meta">Please do not send passwords, patient information, or card or Social Security numbers.</p></div>
${supportForm()}
</div></section>
`;

const notFound = () => `
<section class="page-hero"><div class="container">
<span class="eyebrow">Page not found</span>
<h1>That page is not here.</h1>
<p class="lead">It may have moved when the site was rebuilt.</p>
<div class="button-group"><a class="button" href="/">Go to the home page</a><a class="button ghost" href="/demo/">Try the live demo</a></div>
</div></section>
`;

export const pages = [
  { path: '', title: 'Procedure Software for Small Business | SOP Portal', description: 'Procedure software for small businesses: keep your SOPs in one place, run them as checklists, and track staff training. Hosted by TechSavvy. Try the demo.', body: home },
  // (Features and Pricing are parts of the home page.)
  { path: 'demo/', title: 'Live Demo of Procedure and SOP Software | SOP Portal', description: 'Try SOP Portal now with a sample company. Explore as staff, as a manager, or on a phone. No sign-up, and nothing is saved.', body: demo },
  { path: 'faq/', title: 'FAQ: Pricing, Setup and Support | SOP Portal', description: 'Answers to common questions about SOP Portal, the procedure software for small businesses: getting started, plans and billing, and how your information is kept.', body: faq },
  { path: 'support/', title: 'Customer support | SOP Portal', description: 'For SOP Portal customers who cannot reach their portal: cancel, ask about billing, or request your files.', body: support },
  { path: 'demo/phone/', title: 'Phone demo | SOP Portal', description: 'SOP Portal in a phone frame: the staff view at the size of a phone.', body: phonePage, hidden: true },
  { path: 'signup/', title: 'Sign up | SOP Portal', description: 'Sign up for SOP Portal: choose a plan, tell us about your business, and agree to the terms. We set up, host and support your private portal.', body: signup, legal: true },
  { path: 'terms/', title: 'Terms of Service | SOP Portal', description: 'The terms for the SOP Portal hosted service from TechSavvy Consulting, LLC.', body: terms, legal: true },
  { path: 'privacy/', title: 'Privacy Notice | SOP Portal', description: 'What sopportal.app and the SOP Portal hosted service collect, and what TechSavvy Consulting does with it.', body: privacy, legal: true },
  { path: '', file: '404.html', root: true, title: 'Page not found | SOP Portal', description: 'That page is not here.', body: notFound, hidden: true },
];
