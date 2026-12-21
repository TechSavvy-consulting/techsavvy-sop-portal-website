// The words of sopportal.app. Every claim here was checked against what the
// portal does (its own feature list and code) on 2026-12-21. When the portal
// changes, change the words here and run tools/build.mjs.
//
// The terms of service, privacy notice and sign-up page are in tools/legal.mjs.
// They are only built when "signup" is true in tools/site.json.

import { privacy, signup, terms } from './legal.mjs';

const home = ({ r, icon, shot, phone, callForm, signupOn }) => `
<section class="hero"><div class="container hero-grid">
<div>
<span class="eyebrow">Standard operating procedure (SOP) software for small businesses</span>
<h1>Stop answering the same questions over and over.</h1>
<p class="lead">Give your team one place to find instructions, follow checklists, and learn how your business works. See who has read each procedure and completed each checklist.</p>
<p class="hero-def"><b>SOP</b> stands for <b>standard operating procedure</b>: the written steps for doing a job the right way, every time.</p>
<div class="button-group"><a class="button" href="${r}demo/">Try the live demo</a><a class="button ghost" href="#request-a-call">Request a call</a></div>
<p class="hero-note">No sign-up. Nothing to install. Explore a sample business right now.</p>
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
<a class="text-link only-desk" href="${r}demo/phone/">See it in a phone frame</a></div>
<div class="pair">${phone('checklist-phone', 'A checklist on a phone.')}${phone('sop-phone', 'An SOP on a phone.')}</div>
</div>

<div class="feature-row">
<div><span class="eyebrow">Training records</span><h3>Training that stays next to the procedure.</h3><p>Add a few multiple-choice questions to an SOP and it has a quiz. Employees confirm they read the current version, take the quiz and see their score right away. When the SOP changes, they are asked again.</p>
<ul class="ticks"><li>Who has read what, and who has not</li><li>Quiz scores and checklist runs in one report</li><li>Download the report as a spreadsheet</li></ul></div>
${shot('training', 'The training report: who has read each SOP, quiz scores and checklist runs.')}
</div>

<div class="feature-row flip">
<div><span class="eyebrow">Keep procedures up to date</span><h3>Nothing reaches your team until someone approves it.</h3><p>Writers work on a draft while everyone else keeps seeing the approved version. A manager reads what changed, then publishes it or sends it back with a note. Every earlier version is kept and can be brought back.</p>
<ul class="ticks"><li>Employees suggest a change from the SOP itself</li><li>Review dates, so SOPs do not go stale</li><li>Five permission levels, from Viewer to Admin</li></ul></div>
${shot('dashboard', 'The manager’s dashboard: what is waiting for review, requests from employees and reviews that are due.')}
</div>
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
</div></section>

<section class="section" id="pricing"><div class="container">
<div class="section-head center"><span class="eyebrow">Pricing</span><h2>Simple monthly pricing. Every feature in every plan.</h2><p class="lead">Pick the plan that fits how many people will sign in. Both come with support and hands-on help.</p></div>
<div class="plans-2">
<div class="card plan"><span class="tag">Monthly</span><h3>Up to 10 people</h3><p class="price"><span class="amount">$179</span> a month</p>
<ul class="ticks"><li>10 people can sign in</li><li>Support for questions and technical issues</li><li>30 minutes of hands-on help each month</li></ul>
<a class="button" href="${signupOn ? `${r}signup/?plan=10` : '#request-a-call'}">${signupOn ? 'Sign up' : 'Request a call'}</a></div>
<div class="card plan"><span class="tag">Monthly</span><h3>Up to 25 people</h3><p class="price"><span class="amount">$249</span> a month</p>
<ul class="ticks"><li>25 people can sign in</li><li>Support for questions and technical issues</li><li>60 minutes of hands-on help each month</li></ul>
<a class="button" href="${signupOn ? `${r}signup/?plan=25` : '#request-a-call'}">${signupOn ? 'Sign up' : 'Request a call'}</a></div>
</div>
<div class="card includes"><h3>Every plan includes</h3>
<ul class="ticks"><li>Every feature</li><li>Your own private portal and web address</li><li>Your company’s name, logo and colors</li><li>Hosting, updates and backups</li></ul></div>
<p class="quote-line"><b>More than 25 people?</b> <a class="text-link" href="#request-a-call">Request a quote</a></p>
<div class="facts">
<div><h3>Six-month minimum</h3><p>After the first six months it is month to month, and you can cancel with 30 days’ notice.</p></div>
<div><h3>Setup</h3><p>Your portal comes ready to use. If you want our help customizing it or adding your SOPs, there is a setup fee, quoted before we start.</p></div>
<div><h3>Hands-on help</h3><p>That is us doing work with you, such as adding SOPs or training your managers. Unused minutes do not carry over. Extra help is $185 an hour, billed in 15-minute increments.</p></div>
<div><h3>Your SOPs stay yours</h3><p>Download all of your SOPs as one PDF, or a full backup of your portal, whenever you like.</p></div>
</div>
<p class="managed-note"><b>Already a TechSavvy managed IT client?</b> SOP Portal may be included in your plan. That is generally the case for clients with ten or more computers on a full Gold or Platinum managed IT plan, though there are exceptions. <a class="text-link" href="#request-a-call">Ask us</a></p>
</div></section>

<section class="section section-cream" id="questions"><div class="container">
<div class="section-head center"><span class="eyebrow">Questions people ask</span><h2>Frequently asked questions</h2></div>
<div class="qa-grid">
<div class="card qa"><h3>Can we use the SOPs we already have?</h3><p>Yes. SOP import takes documents of any type, including pictures, PDFs, text documents and scanned handwritten notes, and turns them into drafts with the AI tool you already use. You can also paste or type them in, or have us do it for you.</p></div>
<div class="card qa"><h3>Do employees need to install an app?</h3><p>No. The portal runs in the web browser on a computer, tablet or phone. On a phone it changes shape to fit, with large buttons and a menu at the bottom.</p></div>
<div class="card qa"><h3>Do we have to use AI?</h3><p>No. AI is only an optional helper for drafting and importing SOPs, and you choose the tool. The portal itself sends nothing to any AI service, and a person approves every SOP before it is published.</p></div>
<div class="card qa"><h3>Who counts toward the number of people?</h3><p>Everyone who can sign in, managers and Admins included. When someone leaves, switch them off and their place is free for the next person.</p></div>
<div class="card qa"><h3>What if we grow past our plan?</h3><p>The portal tells the Admin when it is nearly full. When it is full, it stops before adding another person and gives one button to ask us for a bigger plan. Nobody already signed up is locked out.</p></div>
<div class="card qa"><h3>Is there a contract?</h3><p>There is a six-month minimum. After that it is month to month, and you can cancel with 30 days’ notice by email or through Contact support in your portal. Billing starts on a date we give you once your portal is created.${signupOn ? ` The details are in the <a class="text-link" href="${r}terms/">terms of service</a>.` : ''}</p></div>
<div class="card qa"><h3>Is there a setup fee?</h3><p>Not to get your portal running. There is a setup fee only if you want our help customizing it or adding your SOPs, and we quote it before we start.</p></div>
<div class="card qa"><h3>What if we stop using it?</h3><p>Your SOPs are yours. An Admin can download all of them as one PDF, and a full backup of the portal, at any time.</p></div>
<div class="card qa"><h3>Who can see and change what?</h3><p>There are five levels. Viewers read. Staff also run checklists, take quizzes and suggest changes. Editors write drafts. Managers approve and publish. Admins manage people, settings and backups.</p></div>
<div class="card qa"><h3>Can it look like our company?</h3><p>Yes. The portal carries your company’s name and logo, in your colors. An Admin changes them on one page.</p></div>
<div class="card qa"><h3>Can employees share a computer?</h3><p>Yes. Each person signs in with their own name, on a shared computer or on their own phone, so every checklist and quiz is recorded under the right person.</p></div>
<div class="card qa"><h3>Can employees tell us when a procedure is wrong?</h3><p>Yes. Every SOP has a “Suggest a change” button. The request goes to the people who manage SOPs, and the person who sent it can follow the answer.</p></div>
</div>
</div></section>

<section class="section" id="request-a-call"><span id="book-a-call"></span><div class="container contact-grid">
<div><span class="eyebrow">Request a call</span><h2 class="gap-top">Let’s talk about how your team works.</h2><p class="lead gap-top">Tell us what you’re trying to improve. We’ll email you to arrange a short call, walk through the portal, and talk about setup and pricing.</p>
<ul class="ticks gap-top"><li>No pressure</li><li>A person at TechSavvy Consulting in Tulsa replies</li><li>Or call <a class="text-link" href="tel:+19184002424">(918) 400-2424</a></li></ul></div>
${callForm()}
</div></section>
`;

const demo = ({ r, icon }) => `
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

<section class="cta"><div class="container"><h2>Want to see how this could work for your business?</h2><p>Request a short call and we will walk through it with your kind of work in mind.</p><div class="button-group"><a class="button light" href="${r}#request-a-call">Request a call</a></div></div></section>
`;

const phonePage = ({ r }) => `
<div class="container frame-wrap">
<div class="frame"><iframe name="phone" src="../staff/" title="SOP Portal demo in a phone frame"></iframe></div>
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

const notFound = () => `
<section class="page-hero"><div class="container">
<span class="eyebrow">Page not found</span>
<h1>That page is not here.</h1>
<p class="lead">It may have moved when the site was rebuilt.</p>
<div class="button-group"><a class="button" href="/">Go to the home page</a><a class="button ghost" href="/demo/">Try the live demo</a></div>
</div></section>
`;

export const pages = [
  { path: '', title: 'SOP Software for Small Businesses | SOP Portal', description: 'Organize your company’s standard operating procedures (SOPs), turn them into step-by-step checklists, and track employee training. Hosted and supported by TechSavvy Consulting. Try the live demo.', body: home },
  // (Features and Pricing are parts of the home page.)
  { path: 'demo/', title: 'Live demo | SOP Portal', description: 'Try SOP Portal now with a sample company. Explore as staff, as a manager, or on a phone. No sign-up, and nothing is saved.', body: demo },
  { path: 'demo/phone/', title: 'Phone demo | SOP Portal', description: 'SOP Portal in a phone frame: the staff view at the size of a phone.', body: phonePage, hidden: true },
  { path: 'signup/', title: 'Sign up | SOP Portal', description: 'Sign up for SOP Portal: choose a plan, tell us about your business, and agree to the terms. We set up, host and support your private portal.', body: signup, legal: true },
  { path: 'terms/', title: 'Terms of Service | SOP Portal', description: 'The terms for the SOP Portal hosted service from TechSavvy Consulting, LLC.', body: terms, legal: true },
  { path: 'privacy/', title: 'Privacy Notice | SOP Portal', description: 'What sopportal.app and the SOP Portal hosted service collect, and what TechSavvy Consulting does with it.', body: privacy, legal: true },
  { path: '', file: '404.html', root: true, title: 'Page not found | SOP Portal', description: 'That page is not here.', body: notFound, hidden: true },
];
