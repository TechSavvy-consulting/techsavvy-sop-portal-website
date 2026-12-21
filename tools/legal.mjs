// The sign-up page, the terms of service and the privacy notice of sopportal.app.
//
// These are built only when "signup" is true in tools/site.json. The wording of
// the terms follows TechSavvy's own agreements (plain numbered sections,
// Oklahoma law). Drafted on 2026-12-21 and put into effect that day on Kyle's
// decisions. While "termsVersion" in tools/site.json starts with "Draft", each
// of these pages says so at the top.
//
// When the terms change: change the words here, change "termsVersion" in
// tools/site.json (the sign-up form records it), and keep a dated copy.

const draftFlag = (v) => (/^draft/i.test(v) ? '<span class="draft-flag">Draft for review. Not yet in effect.</span>' : '');

export const signup = ({ r, signupForm, termsVersion }) => `
<section class="page-hero"><div class="container">
<span class="eyebrow">Sign up</span>
<h1>Sign up for SOP Portal.</h1>
<p class="lead">Choose your plan and tell us about your business. We set up your private portal, host it and support it. No card is taken on this page.</p>
${draftFlag(termsVersion)}
</div></section>

<section class="section"><div class="container signup-grid">
<div>
<h2>What happens next</h2>
<ol class="steps">
<li><h3>Send this form</h3><p>It tells us your plan and who to talk to.</p></li>
<li><h3>We confirm by email</h3><p>We email you a copy of your order and the terms.</p></li>
<li><h3>We create your portal</h3><p>Your own private portal, with its web address and your first Admin sign-in.</p></li>
<li><h3>We give you your billing start date</h3><p>Once your portal is created, we email you the date your billing starts. Nothing is billed before that date.</p></li>
</ol>
<div class="deal"><h2>The deal, in plain words</h2>
<ul class="ticks">
<li>$179 a month for up to 10 people, $249 for up to 25, or $319 for up to 50</li>
<li>Six-month minimum, then month to month</li>
<li>After the minimum, cancel with 30 days’ notice, by email or through Contact support in your portal</li>
<li>Support is included. Hands-on help is 30, 60 or 120 minutes a month, by plan; unused minutes do not carry over</li>
<li>Help customizing your portal or adding your SOPs is quoted separately, before we start</li>
<li>Hosting, updates and backups are included</li>
<li>Your SOPs stay yours. While you subscribe, download a PDF manual of your published SOPs whenever you like</li>
<li>The portal is for procedures and training records. Patient information does not belong in it</li>
</ul></div>
<p class="legal-meta">Questions first? <a class="text-link" href="${r}#request-a-call">Request a call</a> or call <a class="text-link" href="tel:+19184002424">(918) 400-2424</a>.</p>
</div>
${signupForm()}
</div></section>
`;

export const terms = ({ r, termsVersion }) => `
<section class="page-hero"><div class="container">
<span class="eyebrow">SOP Portal</span>
<h1>Terms of Service</h1>
<p class="legal-meta">Version: ${termsVersion}. Between TechSavvy Consulting, LLC (“TechSavvy,” “we”) and the business that signs up (“Customer,” “you”).</p>
${draftFlag(termsVersion)}
</div></section>

<section class="section"><div class="container legal">

<h2>1. The service</h2>
<p>SOP Portal is hosted software for keeping a business’s standard operating procedures, checklists and training records. TechSavvy sets up a private portal for you, hosts it, keeps it updated and supports it (the “Service”). These terms, together with the plan and prices shown on your sign-up or order confirmation (your “Order”), are the whole agreement for the Service.</p>

<h2>2. Signing up</h2>
<p>You agree to these terms when you check the box on the sign-up page, sign an Order, or start using the Service. The person who does so confirms that they are authorized to sign for the business. We may decline a sign-up before we confirm it. We will email you a copy of your Order and these terms.</p>

<h2>3. Plans and people</h2>
<p>Your plan sets how many people can sign in to your portal. Everyone who can sign in counts, including managers and Admins. Each person has their own sign-in and may not share it. When a person leaves, you can switch them off and give their place to someone else. If you need more people than your plan covers, ask us to move you to a larger plan; the new price applies from the date of the change.</p>

<h2>4. Term, renewal and cancellation</h2>
<p>After you sign up, we create your portal and then tell you in writing the date your billing starts (the “Start Date”). Your subscription starts on that date, and nothing is billed before it. It runs for a minimum of six months. After that it continues month to month until either of us cancels.</p>
<p>After the six-month minimum, you may cancel at any time by giving us at least 30 days’ notice before the date you want the Service to end. You can give that notice by email or by sending a request through the Contact support option in your portal. We will confirm your cancellation by email. If you cancel during the six-month minimum, the fees for the rest of the minimum remain due. We may end a month-to-month subscription with 30 days’ written notice.</p>

<h2>5. Fees and payment</h2>
<p>The monthly fee for your plan is shown on your Order. We invoice monthly in advance, beginning on your Start Date, and payment is due within 15 days of the invoice. Fees do not include any applicable taxes, which you will pay. Unpaid balances after the due date accrue interest at 1.5% per month or the highest rate allowed by law, whichever is less.</p>
<p>We may change the monthly fee by giving you at least 30 days’ written notice. A change will not take effect during your six-month minimum.</p>

<h2>6. Support and hands-on help</h2>
<p>Every plan includes support: answering questions about using the portal and fixing anything in the Service that is not working. Support is provided by email and phone during TechSavvy’s normal business hours.</p>
<p>Every plan also includes hands-on help each month: 30 minutes on the plan for up to 10 people, 60 minutes on the plan for up to 25 people, and 120 minutes on the plan for up to 50 people. Hands-on help is TechSavvy doing work with you or for you, such as adding or converting SOPs, customizing your portal, or training your managers. Unused minutes do not carry over to the next month and have no cash value.</p>
<p>Hands-on help beyond the included minutes is billed at $185 per hour in 15-minute increments. We will tell you before work goes beyond your included minutes, and we will not do billable work without your approval.</p>

<h2>7. Setup</h2>
<p>Setting up your portal, its web address and your first Admin sign-in is included. If you want TechSavvy to customize your portal or add your SOPs for you, there is a setup fee. We will quote it in writing, and you approve it before we start. Setup fees are for work done and are not refundable once the work has been performed.</p>

<h2>8. Your content</h2>
<p>You own everything you and your people put into your portal: your SOPs, files, names, records and results (“Your Content”). We use Your Content only to provide the Service and to support you. We do not sell it or share it with anyone else, except service providers that help us host and deliver the Service under confidentiality obligations, or where the law requires it.</p>
<p>You are responsible for Your Content: that it is accurate, that you have the right to use it, and that your procedures are safe and lawful for your business. TechSavvy does not review your procedures and does not give legal, safety, medical or compliance advice.</p>
<p>TechSavvy keeps a support sign-in to your portal so we can maintain it and help you. We open Your Content only to provide the Service, to fix a problem, or when you ask us to.</p>

<h2>9. Information that does not belong in the portal</h2>
<p>The Service is built for procedures and training records. No patient information belongs in it. The Service is not designed for patient or other protected health information, payment card or bank account numbers, Social Security numbers, or passwords, and you agree not to put them in your portal. TechSavvy is not your “business associate” under HIPAA unless we have both signed a separate written agreement that says so. If we find information of this kind, we may ask you to remove it or remove it ourselves.</p>

<h2>10. AI tools</h2>
<p>The portal itself does not send Your Content to any AI service. Its SOP generator and SOP import write instructions that you may choose to paste into an AI tool of your own. What you give that tool, and what it gives back, are your responsibility under your agreement with its provider. Check every draft before you publish it.</p>

<h2>11. Acceptable use</h2>
<p>You will use the Service only for your own business and only for lawful purposes. You will not resell it, try to break or get around its security, interfere with other customers, or copy or reverse-engineer the software. You are responsible for what your people do in your portal and for keeping sign-ins private.</p>

<h2>12. Your SOP manual, backups and leaving</h2>
<p><b>Your SOP manual.</b> During your subscription, your Admin can download a PDF manual of your current published SOPs and export any single SOP as a PDF. The manual holds the published version of each approved SOP. Drafts, archived SOPs and earlier versions are not in it. A PDF lists an SOP’s pictures and attached files by name; the files themselves stay in the portal.</p>
<p><b>Backups.</b> Backups are included in every plan. Once backups are turned on for your portal, it makes a locked backup every night, and your Admin can download any backup on the list. A backup is a recovery file for restoring an SOP Portal, not a document to read. It holds your portal’s people, SOPs, records and settings, and the pictures and files that were added. A backup key is required to open it. The key is shown once, when backups are turned on or a new key is made; keep it securely and separately from the backups. If you keep your own downloaded copy of a backup, store it in a separate, secure place. TechSavvy also backs up the server your portal runs on, and if something goes wrong we will use the backups available to restore your portal. No backup system is perfect, so we cannot promise that every piece of information can be recovered.</p>
<p><b>Leaving.</b> When your subscription ends, we will keep your portal available to your Admin for 30 days so that you can download your SOP manual, your SOPs and a backup. If you want help getting your copy during those 30 days, ask us through support. After the 30 days we may delete your portal and its backups.</p>

<h2>13. Availability and changes</h2>
<p>We will use commercially reasonable efforts to keep the Service available and will try to schedule maintenance outside normal business hours. We do not promise that the Service will be uninterrupted or error-free. We may update and improve the Service from time to time; we will not remove a main feature without notice.</p>

<h2>14. Ownership</h2>
<p>TechSavvy owns SOP Portal, including its software, design, documentation and name. While your subscription is active and paid, you have the right to use the Service for your business. You own Your Content. If you send us ideas or feedback, we may use them freely, but never Your Content or your confidential information.</p>

<h2>15. Confidentiality</h2>
<p>Each of us will keep the other’s non-public business information confidential and use it only for the purposes of this agreement. This does not cover information that is public, already known, or independently developed, or that the law requires to be disclosed.</p>

<h2>16. Security incidents</h2>
<p>We protect the Service with access controls, encrypted connections and other reasonable safeguards. If we learn that someone has gained unauthorized access to Your Content, we will tell you without undue delay and help you understand what happened.</p>

<h2>17. Suspension and ending for cause</h2>
<p>If an invoice is more than 15 days past due, or your use puts the Service or others at risk, we may suspend your portal after emailing you notice. We will restore it when the problem is fixed. Either of us may end this agreement if the other materially breaks it and does not fix the problem within 30 days of written notice. Fees owed up to the end date, including the rest of the six-month minimum if you are the one in breach, remain due.</p>

<h2>18. Warranty and disclaimer</h2>
<p>TechSavvy will provide the Service carefully and professionally, consistent with generally accepted industry practices.</p>
<p class="caps">OTHER THAN THIS COMMITMENT, THE SERVICE IS PROVIDED “AS IS,” AND TECHSAVVY MAKES NO OTHER WARRANTIES, EXPRESS OR IMPLIED, INCLUDING ANY IMPLIED WARRANTY OF MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE, TO THE EXTENT PERMITTED BY LAW.</p>

<h2>19. Limitation of liability</h2>
<p class="caps">TO THE FULLEST EXTENT PERMITTED BY LAW, TECHSAVVY’S TOTAL LIABILITY ARISING FROM THIS AGREEMENT OR THE SERVICE WILL NOT EXCEED THE FEES YOU PAID FOR THE SERVICE IN THE 12 MONTHS BEFORE THE CLAIM AROSE, AND NEITHER PARTY IS LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES, INCLUDING LOST PROFITS, LOST REVENUE, OR LOST DATA.</p>
<p>These limits do not apply to liability that cannot be limited under applicable law, including liability for fraud, willful injury, gross negligence, or violation of law, or to your obligation to pay fees.</p>

<h2>20. Indemnification</h2>
<p>To the extent permitted by law, you will defend and indemnify TechSavvy against third-party claims arising from Your Content, your procedures, or your use of the Service in violation of these terms, except to the extent caused by TechSavvy’s fraud, gross negligence, or willful misconduct.</p>

<h2>21. Changes to these terms</h2>
<p>We may update these terms. We will email your Admin at least 30 days before a material change takes effect. If you do not agree to a change, you may cancel before it takes effect, and the fees for any remaining part of the six-month minimum will not be owed. Continuing to use the Service after the change takes effect means you accept it.</p>

<h2>22. Events outside our control</h2>
<p>Neither party is responsible for delays or failures caused by events beyond its reasonable control, such as severe weather, power or internet outages, illness, or failures of third-party services, other than the obligation to pay fees already owed.</p>

<h2>23. TechSavvy managed IT clients</h2>
<p>If SOP Portal is included in your TechSavvy managed IT agreement, that agreement sets your fees and term for as long as it includes SOP Portal. These terms govern everything else about your use of the Service.</p>

<h2>24. General</h2>
<p>TechSavvy is an independent contractor and may use subcontractors and service providers bound by confidentiality obligations. You may not assign this agreement without TechSavvy’s written consent. Notices may be given by email: to you at the addresses on your Order, and to TechSavvy at the address shown on your Order confirmation and invoices. This agreement is governed by the laws of the State of Oklahoma, with venue in the state or federal courts for Tulsa County. In any action to enforce this agreement, the prevailing party may recover its reasonable attorney fees and costs. If any part is unenforceable, the rest remains in effect. Electronic signatures, checked boxes and electronic records are as valid as signed originals.</p>

<p class="legal-meta">TechSavvy Consulting, LLC · Tulsa, Oklahoma · <a class="text-link" href="tel:+19184002424">(918) 400-2424</a> · <a class="text-link" href="https://techsavvy.consulting/" target="_blank" rel="noopener">techsavvy.consulting</a> · See also the <a class="text-link" href="${r}privacy/">Privacy Notice</a>.</p>
</div></section>
`;

export const privacy = ({ r, termsVersion }) => `
<section class="page-hero"><div class="container">
<span class="eyebrow">SOP Portal</span>
<h1>Privacy Notice</h1>
<p class="legal-meta">Version: ${termsVersion}. From TechSavvy Consulting, LLC, Tulsa, Oklahoma.</p>
${draftFlag(termsVersion)}
</div></section>

<section class="section"><div class="container legal">

<h2>The short version</h2>
<p>This website has no advertising trackers, no analytics and no cookies. We collect what you type into our forms, and we use it to reply to you and to set up your service. We do not sell personal information.</p>

<h2>This website (sopportal.app)</h2>
<ul>
<li><b>Forms.</b> When you request a call or sign up, we receive what you enter: your name, work email, business name, phone number, plan and message. The forms are delivered to us by Formspree, a form-delivery service, which processes them on our behalf.</li>
<li><b>Hosting.</b> The website’s pages are served by GitHub Pages. Like any web host, it may record technical details such as your IP address in its logs for security.</li>
<li><b>The live demo.</b> The demo is a sample company with fictional people. Nothing you do in it is sent to us or saved. It keeps a few settings, such as the look you chose, in your own browser until you close the tab.</li>
</ul>

<h2>The hosted service (a customer’s portal)</h2>
<p>Each customer’s portal holds that customer’s own information: its procedures and files, the names and work emails of its people, and their sign-in, checklist, reading and quiz records. That information belongs to the customer. TechSavvy hosts it and handles it only to provide and support the service, as the Terms of Service describe.</p>
<ul>
<li>The portal uses one cookie, to keep a person signed in. It is not used for tracking.</li>
<li>Passwords are stored in a scrambled (hashed) form that cannot be read back.</li>
<li>The portal itself sends nothing to any AI service.</li>
<li>When someone sends a support request from a portal, it is delivered to TechSavvy by Formspree.</li>
</ul>
<p>If you use a portal through your employer and have a question about your information in it, please ask your employer first. They decide what is kept there.</p>

<h2>How we use and share information</h2>
<p>We use the information above to answer you, provide and support the service, send invoices, and keep the service secure. We share it only with service providers that help us do those things (such as form delivery, hosting and network delivery), under confidentiality obligations, or where the law requires it. We do not sell personal information and do not use it for advertising.</p>

<h2>How long we keep it</h2>
<p>We keep requests and sign-ups for as long as we need them to work with you and to keep business records. A customer’s portal is kept for the life of the subscription and for 30 days afterward so its Admin can download the SOP manual and a backup, as the Terms of Service describe. After that the portal and its backups may be deleted.</p>

<h2>Security</h2>
<p>We use encrypted connections, access controls and other reasonable safeguards. No system is perfectly secure. If we learn of unauthorized access to a customer’s information, we will tell that customer without undue delay.</p>

<h2>Your choices</h2>
<p>You can ask us what we hold from your form request, or ask us to correct or delete it, by calling <a class="text-link" href="tel:+19184002424">(918) 400-2424</a> or contacting us through <a class="text-link" href="https://techsavvy.consulting/" target="_blank" rel="noopener">techsavvy.consulting</a>.</p>

<h2>Children</h2>
<p>This website and the service are for businesses. They are not directed to children.</p>

<h2>Changes</h2>
<p>If we change this notice, we will post the new version here with its date.</p>

<p class="legal-meta">See also the <a class="text-link" href="${r}terms/">Terms of Service</a>.</p>
</div></section>
`;
