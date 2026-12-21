// The words of sopportal.app. Every claim here was checked against what the
// portal does (its own feature list) on 2026-12-21. When the portal changes,
// change the words here and run tools/build.mjs.

const home = ({ r, icon, shot, phone, callForm }) => `
<section class="hero"><div class="container hero-grid">
<div>
<span class="eyebrow">SOP Portal by TechSavvy Consulting</span>
<h1>“How do we do this?” answered in one place.</h1>
<p class="lead">SOP Portal keeps your company’s procedures in one searchable place that staff use on a computer or a phone. They follow the steps, tick them off and confirm what they have read. You see who has done what.</p>
<div class="button-group"><a class="button" href="${r}demo/">Try the live demo</a><a class="button ghost" href="#book-a-call">Book a call</a></div>
<p class="hero-note">The demo opens straight away. No sign-up, and nothing to install.</p>
</div>
<div class="hero-art">
${shot('home', 'The SOP Portal home page: sections down the side, what to do next, and the list of SOPs.', { eager: true })}
${phone('home-phone', 'The same portal on a phone.', { eager: true })}
</div>
</div></section>

<section class="section"><div class="container">
<div class="section-head center"><span class="eyebrow">What it does</span><h2>Find it. Do it right. Show it was done.</h2></div>
<div class="grid-3">
<div class="card"><span class="icon">${icon('search')}</span><h3>Find the answer in seconds</h3><p>Every approved SOP in one library, grouped by section and searchable by any word. Staff stop asking the person who knows.</p></div>
<div class="card"><span class="icon">${icon('clip')}</span><h3>Do the job the same way every time</h3><p>Any SOP runs as a checklist. Staff tick each step as they go, add a note if something was different, and the run is saved with their name.</p></div>
<div class="card"><span class="icon">${icon('award')}</span><h3>Know who is trained</h3><p>Read confirmations and short quizzes sit on the SOP itself. One page shows who has read what, their scores and what is still to do.</p></div>
</div>
</div></section>

<section class="section section-soft"><div class="container">
<div class="section-head"><span class="eyebrow">The problem it fixes</span><h2>Right now, “how we do it” lives in five places.</h2><p class="lead">A binder, a shared drive, an old PDF, a group chat, and one person’s head. Staff cannot tell which version is current, so they ask. New people learn by interrupting. And nobody can show that a job was done the right way.</p></div>
<div class="grid-4">
<div class="card"><h3>The same questions, every day</h3><p>Managers become the search engine for basic instructions.</p></div>
<div class="card"><h3>Out-of-date copies</h3><p>Three versions of the same procedure, and no way to tell which is right.</p></div>
<div class="card"><h3>Slow starts</h3><p>New staff take weeks to learn what is written down nowhere.</p></div>
<div class="card"><h3>Nothing at the point of work</h3><p>The instructions are at a desk. The job is at the dock, the counter or the van.</p></div>
</div>
</div></section>

<section class="section band"><div class="container band-grid">
<div><span class="eyebrow light">Live demo</span><h2>Click around a real portal.</h2><p class="lead band-lead">The demo is a copy of the real product, set up for a made-up company with 18 SOPs. Search it, run a checklist, take a quiz, then see what a manager sees. Nothing you do is saved.</p></div>
<div class="doors">
<a class="door" href="${r}demo/staff/"><span class="icon">${icon('book')}</span><span><b>See it as staff</b><span>Find an SOP, run a checklist, take a quiz.</span></span><span class="go" aria-hidden="true">→</span></a>
<a class="door" href="${r}demo/manager/"><span class="icon">${icon('users')}</span><span><b>See it as a manager</b><span>Write and publish SOPs, people, training, settings.</span></span><span class="go" aria-hidden="true">→</span></a>
</div>
</div></section>

<section class="section"><div class="container">
<div class="section-head center"><span class="eyebrow">A closer look</span><h2>Built for how small teams really work.</h2></div>

<div class="feature-row">
<div><span class="eyebrow">For staff</span><h3>Every SOP reads the same way.</h3><p>Purpose, what you need before you start, numbered steps, and how you know it worked. Warnings stand out under the step they belong to. Pictures and files sit with the SOP.</p>
<ul class="ticks"><li>Search by any word, or browse by section</li><li>“My SOPs” shows the ones for your job</li><li>Pin the ones you use most</li><li>Print or save any SOP as a PDF</li></ul></div>
${shot('sop', 'An SOP open in the portal, with its checklist, quiz and print buttons.')}
</div>

<div class="feature-row flip">
<div><span class="eyebrow">Checklists</span><h3>Turn any SOP into a checklist, without extra work.</h3><p>The steps of the SOP are the checklist. Staff tick as they go and the portal keeps the record: who, when, how many steps, and any note they added.</p>
<ul class="ticks"><li>Works the same on a phone at the job</li><li>Notes for “the back door was already locked”</li><li>Every run saved under the person’s name</li></ul></div>
<div class="pair">${shot('checklist', 'A checklist run with three of six steps ticked.')}</div>
</div>

<div class="feature-row">
<div><span class="eyebrow">Training</span><h3>Training that stays next to the procedure.</h3><p>Add a few multiple-choice questions to an SOP and it has a quiz. Staff confirm they read the current version, take the quiz and see their score straight away. When the SOP changes, they are asked again.</p>
<ul class="ticks"><li>Who has read what, and who has not</li><li>Quiz scores and checklist runs in one report</li><li>Download the report as a spreadsheet file</li></ul></div>
${shot('training', 'The training report: who has read each SOP, quiz scores and checklist runs.')}
</div>

<div class="feature-row flip">
<div><span class="eyebrow">Keeping SOPs right</span><h3>Nothing reaches staff until someone approves it.</h3><p>Writers work on a draft while staff keep seeing the approved version. A manager reads what changed, then publishes it or sends it back with a note. Every earlier version is kept and can be brought back.</p>
<ul class="ticks"><li>Staff suggest a change from the SOP itself</li><li>Review dates, so SOPs do not go stale</li><li>Five permission levels, from Viewer to Admin</li></ul></div>
${shot('dashboard', 'The manager’s dashboard: what is waiting for review, requests from staff and reviews that are due.')}
</div>

<div class="feature-row">
<div><span class="eyebrow">On a phone</span><h3>The same portal, shaped for a small screen.</h3><p>Nothing to install. Staff sign in with the browser on their phone and get large buttons, section tiles and a menu at the bottom. Every SOP has a QR code to print and stick where the job is done.</p>
<ul class="ticks"><li>Scan the code at the dock, the counter or the machine</li><li>Run the checklist where the work is</li></ul>
<a class="text-link only-desk" href="${r}demo/phone/">See it in a phone frame</a></div>
<div class="pair">${phone('sop-phone', 'An SOP on a phone.')}${phone('checklist-phone', 'A checklist on a phone.')}</div>
</div>

<div class="feature-row flip">
<div><span class="eyebrow">Made yours</span><h3>Your name, your logo, your colours.</h3><p>The portal carries your company’s name and logo, in your colours. Choose one of three looks for everyone, and let each person pick their own if you like.</p>
<a class="text-link" href="${r}demo/staff/">Switch looks in the demo</a></div>
<div class="pair">${shot('look-classic', 'The Classic look.', { cls: 'shot' })}</div>
</div>
</div></section>

<section class="section section-cream"><div class="container">
<div class="section-head"><span class="eyebrow">Looked after for you</span><h2>From the people who already look after business IT.</h2><p class="lead">SOP Portal is made by TechSavvy Consulting, a Tulsa IT company. We set your portal up, host it and support it, so there is no server for you to run.</p></div>
<div class="grid-3">
<div class="card"><span class="icon">${icon('shield')}</span><h3>Your own private portal</h3><p>Each customer gets a portal of their own at their own web address. Your SOPs and records are not mixed with anyone else’s.</p></div>
<div class="card"><span class="icon">${icon('check')}</span><h3>Backups and sign-in safety</h3><p>A locked backup of everything can be made every night. Two-step sign-in is there when you want it, and an activity log shows who did what.</p></div>
<div class="card"><span class="icon">${icon('help')}</span><h3>Help that is easy to follow</h3><p>Built-in help shows each job in a few steps with a picture of the real screen. A “Contact support” button reaches TechSavvy from any page.</p></div>
</div>
</div></section>

<section class="section"><div class="container feature-row">
<div><span class="eyebrow">About AI</span><h3>Use AI to draft SOPs, on your terms.</h3><p>Describe the job in a sentence or two and the portal writes a clear question for the AI tool you already use. Paste the answer back and it becomes drafts, ready for a person to check and approve.</p>
<ul class="ticks"><li>The portal itself sends nothing to any AI service</li><li>Nothing is published until a manager approves it</li><li>You choose the AI tool, or use none at all</li></ul></div>
${shot('editor', 'The list of SOPs a manager works from: drafts, SOPs waiting for review and published ones.')}
</div></section>

<section class="section section-soft"><div class="container">
<div class="section-head center"><span class="eyebrow">Getting started</span><h2>Four steps, and we help with each one.</h2></div>
<ol class="steps">
<li><h3>Gather what you have</h3><p>Binders, documents, checklists on the wall, and the things only one person knows.</p></li>
<li><h3>Get it into the portal</h3><p>Type it, paste it, import it, or draft it with AI. We can do the conversion for you.</p></li>
<li><h3>Review and publish</h3><p>A manager approves each SOP. Add the people, set their jobs, print the QR codes.</p></li>
<li><h3>Use it and improve it</h3><p>Staff run checklists and take quizzes. Their change requests keep the SOPs current.</p></li>
</ol>
</div></section>

<section class="section"><div class="container">
<div class="section-head center"><span class="eyebrow">Plans</span><h2>Priced by the number of people. Every feature in every plan.</h2><p class="lead">You choose a plan by how many people will sign in. Nothing is held back for a bigger plan.</p></div>
<div class="button-group center"><a class="button" href="${r}pricing/">See how plans work</a><a class="button ghost" href="#book-a-call">Ask for a quote</a></div>
</div></section>

<section class="section section-cream"><div class="container">
<div class="section-head center"><span class="eyebrow">Questions people ask</span><h2>Straight answers.</h2></div>
<div class="faq">
<details><summary>Can we use the SOPs we already have?</summary><p>Yes. You can type or paste them in, bring them in with SOP import, or have the portal help you turn your notes into drafts with the AI tool you already use. If you would rather not do it yourself, we can convert them for you.</p></details>
<details><summary>Do staff need to install an app?</summary><p>No. The portal runs in the web browser on a computer, tablet or phone. On a phone it changes shape to fit, with large buttons and a menu at the bottom.</p></details>
<details><summary>Does the portal use AI on our information?</summary><p>No. The portal sends nothing to any AI service. Its SOP generator writes a question for you to paste into an AI tool of your choice, and turns the answer you paste back into drafts. A person always approves before anything is published.</p></details>
<details><summary>Who can see and change what?</summary><p>There are five levels. Viewers read approved SOPs. Staff also run checklists, take quizzes and suggest changes. Editors write drafts. Managers approve and publish. Admins also look after people, settings and backups. You can also set which SOPs belong to which job.</p></details>
<details><summary>What happens when we add more people than our plan covers?</summary><p>The portal tells the Admin when the plan is nearly full. When it is full, it stops before adding another person and gives a one-click way to ask us for a bigger plan. Nobody who already has a sign-in is locked out.</p></details>
<details><summary>Can staff tell us when a procedure is wrong?</summary><p>Yes. Every SOP has a “Suggest a change” button. The request goes to the people who look after SOPs, and the person who sent it can follow the answer.</p></details>
<details><summary>Can it look like part of our business?</summary><p>Yes. Your company name, logo and colours, and a choice of three looks.</p></details>
</div>
</div></section>

<section class="section" id="book-a-call"><div class="container contact-grid">
<div><span class="eyebrow">Book a call</span><h2 class="gap-top">See if it fits, in one short call.</h2><p class="lead gap-top">Tell us a little about your team. We will show you the portal with your kind of work in mind, and give you a price for your number of people.</p>
<ul class="ticks gap-top"><li>No pressure</li><li>We reply as soon as we can</li><li>Or call <a class="text-link" href="tel:+19184002424">(918) 400-2424</a></li></ul></div>
${callForm()}
</div></section>
`;

const features = ({ r, shot }) => `
<section class="page-hero"><div class="container">
<span class="eyebrow">Features</span>
<h1>Everything in the portal, in plain words.</h1>
<p class="lead">Every plan has every feature on this page. The quickest way to judge them is to try them.</p>
<div class="button-group"><a class="button" href="${r}demo/">Try the live demo</a><a class="button ghost" href="${r}#book-a-call">Book a call</a></div>
</div></section>

<section class="section"><div class="container">
<div class="list-cols">
<div class="card list-card"><h3>For everyone who uses it</h3><ul class="ticks">
<li>One library of approved SOPs, grouped by section</li>
<li>Search by any word; the best matches come first</li>
<li>“My SOPs”: the ones that belong to your job</li>
<li>Pin the SOPs you use most</li>
<li>Run any SOP as a checklist, with notes</li>
<li>Confirm you have read the current version</li>
<li>Take a short quiz and see your score at once</li>
<li>“My records”: your checklists, reading, quizzes and requests</li>
<li>Suggest a change from the SOP itself</li>
<li>Print or save an SOP as a PDF</li>
<li>A QR code and link for every SOP</li>
<li>A phone layout with large buttons and a bottom menu</li>
</ul></div>
<div class="card list-card"><h3>For the people who write SOPs</h3><ul class="ticks">
<li>A guided editor: purpose, what you need, steps, how you know it worked</li>
<li>Warning and caution boxes under the step they belong to</li>
<li>Pictures and files attached to an SOP</li>
<li>Drafts that staff never see until they are approved</li>
<li>Send for review; approve and publish, or send back with a note</li>
<li>A view of exactly what changed</li>
<li>Every earlier version kept, and able to be brought back</li>
<li>Review dates, with a list of what is due</li>
<li>A quiz builder on each SOP</li>
<li>Sections you can add, rename and reorder</li>
<li>SOP import, and one file with the whole library to download</li>
<li>An SOP generator that writes the question for your AI tool and turns the answer into drafts</li>
</ul></div>
<div class="card list-card"><h3>For managers and admins</h3><ul class="ticks">
<li>A dashboard of what needs attention today</li>
<li>Change requests from staff, in one inbox</li>
<li>A training report: reading, quiz scores and checklist runs</li>
<li>The training report as a spreadsheet file</li>
<li>People: add, change level, switch off, temporary passwords</li>
<li>Five levels: Viewer, Staff, Editor, Manager, Admin</li>
<li>Job roles, so each person sees the SOPs for their job</li>
<li>Your name, logo and colours, and three looks to choose from</li>
<li>All SOPs as one printable manual</li>
<li>A sample library to try things on, removed with one button</li>
</ul></div>
<div class="card list-card"><h3>Safety and upkeep</h3><ul class="ticks">
<li>Your own private portal, separate from every other customer’s</li>
<li>Set up, hosted and supported by TechSavvy Consulting</li>
<li>A locked backup of everything, made every night once switched on</li>
<li>Restore from a backup, with a safety copy made first</li>
<li>Optional two-step sign-in with an authenticator app</li>
<li>See where you are signed in; sign out everywhere</li>
<li>Each person signed in on up to two devices at once</li>
<li>An activity log of who did what</li>
<li>A health check page that says what needs looking at</li>
<li>Built-in help with a picture for every step</li>
<li>A “Contact support” button on every page</li>
</ul></div>
</div>
</div></section>

<section class="section section-soft"><div class="container">
<div class="section-head center"><span class="eyebrow">Screens</span><h2>What it looks like.</h2><p class="lead">These pictures are taken from the live demo, so they are the real screens.</p></div>
<div class="grid-2">
<figure>${shot('search', 'Search results for the word delivery.')}</figure>
<figure>${shot('quiz', 'A training quiz with two of three questions answered.')}</figure>
<figure>${shot('records', 'My records: the checklists, reading and quizzes one person has done.')}</figure>
<figure>${shot('requests', 'Change requests from staff, waiting for an answer.')}</figure>
<figure>${shot('users', 'The Users page, showing how many places of the plan are used.')}</figure>
<figure>${shot('brand', 'Brand settings: name, logo and colours.')}</figure>
<figure>${shot('help', 'Built-in help: a card for each job.')}</figure>
<figure>${shot('look-tng', 'The TNG look, one of three looks.', { cls: 'shot' })}</figure>
</div>
</div></section>

<section class="cta"><div class="container"><h2>Try each of these yourself.</h2><p>The demo is the real product with a made-up company in it.</p><div class="button-group"><a class="button light" href="${r}demo/">Open the live demo</a></div></div></section>
`;

const pricing = ({ r }) => `
<section class="page-hero"><div class="container">
<span class="eyebrow">Pricing</span>
<h1>Priced by the number of people. Every feature in every plan.</h1>
<p class="lead">You pick a plan by how many people will sign in. There are no feature tiers, so a team of eight gets the same portal as a team of eighty.</p>
</div></section>

<section class="section"><div class="container">
<div class="grid-3">
<div class="card plan best"><span class="tag">Best fit</span><h3>TechSavvy managed IT customers</h3><p class="price">Included for qualifying clients</p>
<ul class="ticks"><li>Your own branded portal</li><li>Every feature</li><li>Set up, hosted and supported by the team that already looks after your IT</li></ul>
<a class="button" href="${r}#book-a-call">Check if you qualify</a></div>
<div class="card plan"><span class="tag">On its own</span><h3>SOP Portal</h3><p class="price">Quoted by the number of people</p>
<ul class="ticks"><li>Your own private portal and web address</li><li>Every feature</li><li>Hosting, backups and support included</li><li>Start small and add people when you need to</li></ul>
<a class="button" href="${r}#book-a-call">Ask for a quote</a></div>
<div class="card plan"><span class="tag">Optional</span><h3>Help getting your SOPs in</h3><p class="price">Quoted for the job</p>
<ul class="ticks"><li>Turning your existing documents into clean SOPs</li><li>Sections, job roles and quiz questions set up</li><li>QR codes planned for where the work is done</li><li>A handover session for your managers</li></ul>
<a class="button ghost" href="${r}#book-a-call">Plan a rollout</a></div>
</div>
</div></section>

<section class="section section-soft"><div class="container">
<div class="section-head"><span class="eyebrow">How plans work</span><h2>Simple rules, and no surprises.</h2></div>
<div class="grid-2">
<div class="card"><h3>Who counts</h3><p>Everyone who can sign in counts as one person, whatever their level. A sign-in you have switched off does not count, so someone who leaves frees their place.</p></div>
<div class="card"><h3>What happens when the plan is full</h3><p>The portal tells your Admin as it fills up. When it is full it stops before adding another person and offers one button to ask us for a bigger plan. Nobody who already has a sign-in is locked out.</p></div>
<div class="card"><h3>Devices</h3><p>Each person can be signed in on two devices at once, such as a computer and a phone. Signing in on a third signs out the oldest.</p></div>
<div class="card"><h3>What is always included</h3><p>Every feature, your own name, logo and colours, hosting, updates, and support from TechSavvy.</p></div>
</div>
</div></section>

<section class="cta"><div class="container"><h2>Tell us how many people, and we will give you a price.</h2><p>Or try the portal first. The demo needs no sign-up.</p><div class="button-group"><a class="button light" href="${r}#book-a-call">Book a call</a><a class="button" href="${r}demo/">Try the live demo</a></div></div></section>
`;

const guide = ({ r, shot, guides }) => `
<section class="page-hero"><div class="container">
<span class="eyebrow">Guide</span>
<h1>Help comes built in, with a picture for every step.</h1>
<p class="lead">Each job in the portal has a short walk-through: three to five steps, each with a picture of the real screen and the button to press ringed in red. People see only the walk-throughs for what their level can do.</p>
</div></section>

<section class="section"><div class="container feature-row">
<div><span class="eyebrow">How it works</span><h3>Pick the job. Follow the pictures.</h3><p>Help opens on “What do you want to do?” with a card for each job and a search box. New people are offered a one-minute tour, and there is a one-page quick start to print.</p>
<a class="text-link" href="${r}demo/staff/help/">Open Help in the demo</a></div>
${shot('walkthrough', 'A walk-through: numbered steps, each with a picture of the screen.')}
</div></section>

<section class="section section-soft"><div class="container">
<div class="section-head"><span class="eyebrow">All ${guides.reduce((n, g) => n + g.guides.length, 0)} walk-throughs</span><h2>Read any of them now.</h2><p class="lead">Each link opens that walk-through inside the live demo.</p></div>
${guides
  .filter((group) => group.guides.length)
  .map((group) => `<div class="guide-group"><h2>${group.title}</h2><p>${group.lead}</p><div class="guide-list">${group.guides.map((g) => `<a class="guide-link" href="${r}demo/manager/help/${g.slug}/"><b>${g.title}</b><span>${g.lead}</span></a>`).join('')}</div></div>`)
  .join('\n')}
</div></section>

<section class="cta"><div class="container"><h2>Still have a question?</h2><p>We are a phone call away, and so is every customer’s support button.</p><div class="button-group"><a class="button light" href="${r}#book-a-call">Book a call</a></div></div></section>
`;

const demo = ({ r, icon }) => `
<section class="page-hero"><div class="container">
<span class="demo-label">Read-only demo · Fictional data</span>
<h1>Try SOP Portal as Cedar Ridge Supply Co.</h1>
<p class="lead">This is a copy of the real portal, set up for a made-up supply company with 18 SOPs. Choose how you want to see it. Nothing you do is saved, and you can switch at any time from the strip at the top.</p>
<p class="hero-note" data-demo-back-wrap hidden><a class="text-link" href="https://techsavvy.consulting/custom-software">← Back to TechSavvy Custom Software</a></p>
</div></section>

<section class="section"><div class="container">
<div class="door-cards">
<a class="card door-card" href="staff/"><span class="icon">${icon('book')}</span><h3>See it as staff</h3><p>You are Jo Park at the front desk. Find an SOP, run a checklist, take a quiz, suggest a change.</p><span class="go">Open the staff view →</span></a>
<a class="card door-card" href="manager/"><span class="icon">${icon('users')}</span><h3>See it as a manager</h3><p>You are Dana Reyes, an Admin. Write and publish SOPs, check training, add people, change the look.</p><span class="go">Open the manager view →</span></a>
<a class="card door-card only-desk" href="phone/"><span class="icon">${icon('phone')}</span><h3>See it on a phone</h3><p>The same portal in a phone frame: section tiles, large buttons and a menu at the bottom.</p><span class="go">Open the phone view →</span></a>
</div>
</div></section>

<section class="section section-soft"><div class="container">
<div class="grid-2">
<div class="card"><h3>Things to try</h3><ul class="ticks gap-top"><li>Search for “delivery” or “password”</li><li>Open “Check the forklift before first use” and run the checklist</li><li>Take its training quiz and see your score</li><li>Show the QR code on an SOP and scan it with your phone</li><li>Change the look to Classic or TNG from the strip at the top</li><li>As a manager, open Training and runs, then Users</li><li>Open Help and follow a walk-through</li></ul></div>
<div class="card"><h3>What the demo does not do</h3><ul class="ticks gap-top"><li>It saves nothing. Buttons that would save show a note instead.</li><li>It has no sign-in page, because there is no account to sign in to.</li><li>Backups, sending support requests and adding people are switched off.</li><li>Every person, company and SOP in it is made up.</li></ul></div>
</div>
</div></section>

<section class="cta"><div class="container"><h2>Want to see it with your own SOPs?</h2><p>Book a short call and we will walk through it with your kind of work in mind.</p><div class="button-group"><a class="button light" href="${r}#book-a-call">Book a call</a></div></div></section>
`;

const phonePage = ({ r }) => `
<div class="container frame-wrap">
<div class="frame"><iframe name="phone" src="../staff/" title="SOP Portal demo in a phone frame"></iframe></div>
<div class="frame-side">
<span class="demo-label">Read-only demo · Fictional data</span>
<h1>SOP Portal on a phone.</h1>
<p>This is the staff view at the size of a phone. Tap around in the frame: section tiles, an SOP, a checklist. The menu sits at the bottom, where a thumb reaches.</p>
<p>On a real phone there is nothing to install. Staff open the portal in their browser, or scan the QR code on an SOP.</p>
<div class="button-group"><a class="button" href="../staff/" target="phone">Staff view</a><a class="button ghost" href="../manager/" target="phone">Manager view</a></div>
<div class="button-group"><a class="button ghost" href="../">All ways to see the demo</a><a class="button ghost" href="${r}#book-a-call">Book a call</a></div>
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
  { path: '', title: 'SOP Portal | Company procedures your staff will use', description: 'SOP Portal keeps your procedures in one searchable place, on a computer or a phone, with checklists, read confirmations, quizzes and training records. Try the live demo.', body: home },
  { path: 'features/', title: 'Features | SOP Portal', description: 'Everything in SOP Portal: a searchable SOP library, checklists, training quizzes and records, review and publishing, QR codes, a phone layout, your branding, backups and built-in help.', body: features },
  { path: 'pricing/', title: 'Pricing | SOP Portal', description: 'SOP Portal is priced by the number of people who sign in. Every feature is in every plan, with hosting and support from TechSavvy Consulting.', body: pricing },
  { path: 'guide/', title: 'Guide | SOP Portal', description: 'SOP Portal’s built-in help: short walk-throughs with a picture of the real screen for every step. Read any of them in the live demo.', body: guide },
  { path: 'demo/', title: 'Live demo | SOP Portal', description: 'Try SOP Portal now as a made-up company. See it as staff, as a manager, or on a phone. No sign-up, and nothing is saved.', body: demo },
  { path: 'demo/phone/', title: 'Phone demo | SOP Portal', description: 'SOP Portal in a phone frame: the staff view at the size of a phone.', body: phonePage, hidden: true },
  { path: '', file: '404.html', root: true, title: 'Page not found | SOP Portal', description: 'That page is not here.', body: notFound, hidden: true },
];
