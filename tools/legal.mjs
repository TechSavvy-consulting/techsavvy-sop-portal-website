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
<li>Six-month minimum, then month to month. The six months come to $1,074, $1,494 or $1,914 by plan, before taxes and any extras you approve</li>
<li>Cancel with 30 days’ notice through Contact support in your portal. You can give notice during month six and leave when the six months are up</li>
<li>Support is included. Hands-on help is 30, 60 or 120 minutes a month, by plan; unused minutes do not carry over</li>
<li>Help customizing your portal or adding your SOPs is quoted separately, before we start</li>
<li>Hosting on your own virtual server, updates and backups are included</li>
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
<p class="legal-meta">Effective date: ${termsVersion}. These Terms are an agreement between TechSavvy Consulting, LLC (“TechSavvy,” “we,” or “us”) and the business that signs up for SOP Portal (“Customer” or “you”).</p>
${draftFlag(termsVersion)}
</div></section>

<section class="section"><div class="container legal">

<h2>1. The service</h2>
<p>SOP Portal is hosted software for keeping your business’s standard operating procedures, checklists, and training records. TechSavvy sets up, hosts, updates, and supports your private portal (the “Service”). These Terms and the plan and pricing shown on your sign-up and our confirmation of it (your “Order”) form the whole agreement for the Service.</p>
<p>We host each customer’s portal on a separate Linux virtual server used only for that customer. The physical hardware underneath may be shared. TechSavvy manages the server and the portal, including updates, backups, and support. We may change hosting providers as long as we keep separate virtual servers and comparable safeguards. We will tell you in advance about a material change to your hosting.</p>

<h2>2. Signing up</h2>
<p>Someone authorized to act for your business accepts these Terms by checking the agreement box on the sign-up page or by signing an Order. That person confirms they have authority to bind your business. The agreement begins when we confirm your sign-up by email. We may decline a sign-up before confirming it. Our confirmation will include a copy of your Order and these Terms, and we keep a record of who accepted, when, and which version.</p>
<p>The person who signs up is your “Order contact” unless you give us someone else. An employee using the portal does not accept these Terms for your business.</p>

<h2>3. Plans and people</h2>
<p>Your plan sets the number of people who can sign in. Every enabled sign-in counts, including managers and Admins. Each person must use their own sign-in and keep it private. You may disable a person’s sign-in and give their place to someone else. To increase your limit, ask us to move you to a larger plan. The new price applies from the date of the change.</p>

<h2>4. Term, renewal, and cancellation</h2>
<p>After we create your portal, we will tell you in writing when billing begins (the “Start Date”). Your subscription starts on that date, and nothing is billed before then. The initial term is six months. After that, it continues month to month until either party cancels.</p>
<p>You may cancel by giving us at least 30 days’ notice. You can give notice during the initial term so that your subscription ends when the six months are complete, or at any time after that. Your subscription ends 30 days after we receive your notice, on a later date you choose, or at the end of the initial term, whichever is latest. We prorate the last month’s fee to the end date.</p>
<p>Send your notice through Contact support in your portal. If you cannot reach your portal, use the <a class="text-link" href="${r}support/">Customer support page</a> on sopportal.app. We may check with your Order contact that the request is authorized, and we will confirm your cancellation and end date by email. If you have not heard from us within two business days, call (918) 400-2424.</p>
<p>If you end the subscription before the initial term is complete, the remaining fees for that term are due. We may end a month-to-month subscription with 30 days’ written notice.</p>

<h2>5. Fees and payment</h2>
<p>Your Order shows your monthly subscription fee. We invoice monthly in advance starting on the Start Date. Payment is due within 15 days of the invoice date. You are responsible for applicable taxes in addition to our fees. Overdue amounts accrue interest at 1.5% per month or the maximum rate allowed by law, whichever is lower.</p>
<p>We may change the monthly fee with at least 45 days’ written notice, so you have time to cancel before the change. No change takes effect during your initial term.</p>

<h2>6. Support and hands-on help</h2>
<p><b>Support</b> is included in every plan and does not use your hands-on minutes. It covers questions about the Service, finding and fixing problems in the Service, and help putting your company’s name, logo, and colors on your portal. Support is available through Contact support in your portal and by phone during TechSavvy’s normal business hours.</p>
<p><b>Hands-on help</b> is work we do for you or with you during your subscription, such as adding or converting a few SOPs, making changes to your portal, or training your managers. The plan for up to 10 people includes 30 minutes per month, the plan for up to 25 people includes 60 minutes per month, and the plan for up to 50 people includes 120 minutes per month. Included minutes expire at the end of each month and have no cash value.</p>
<p>Extra hands-on help costs $185 per hour, billed in 15-minute increments. We will tell you before work exceeds your included time and obtain your approval before performing billable work.</p>

<h2>7. Setup</h2>
<p>Basic setup is included: your portal, its web address, and the first Admin sign-in. A larger project, such as customizing your portal or loading your existing SOPs when you start, has a separate setup fee. We will quote it in writing and obtain your approval before starting. Once we perform the setup work, the fees for that work are nonrefundable.</p>

<h2>8. Your content</h2>
<p>As between you and TechSavvy, you retain ownership of the content you and your authorized users submit or generate in the portal, including SOPs, files, names, records, and results (“Your Content”). It includes information about your employees: their names, work email addresses, sign-in activity, and reading, quiz, and checklist records. We handle that information on your behalf.</p>
<p>We use Your Content only to provide, secure, and support the Service. We limit access to TechSavvy staff and service providers who need it for that work and who must protect it. We may also share it when the law requires. We do not sell Your Content. We maintain a support sign-in to your portal and use it only to provide the Service, troubleshoot an issue, or assist at your request.</p>
<p>You are responsible for having the rights to use Your Content. A manager you choose must review and approve every SOP before it is published, including SOPs that TechSavvy or an AI tool helped draft, convert, or import. You are responsible for the accuracy, safety, and lawful use of your procedures and for obtaining any legal, safety, medical, or compliance advice your business needs.</p>

<h2>9. Information that does not belong in the portal</h2>
<p>The Service is for procedures and training records. Do not put patient information or other protected health information, payment card or bank account numbers, Social Security numbers, or passwords in your portal. This includes uploaded files, documents you import or give us to import, and support requests. The Service is not offered for storing or handling protected health information.</p>
<p>If you learn that prohibited information is in your portal, tell us promptly. If we discover it, we may ask you to remove it or remove it ourselves, subject to applicable law.</p>

<h2>10. AI tools</h2>
<p>The portal itself does not send Your Content to an AI provider. Its SOP generator and import tools prepare instructions that you can choose to use with an AI tool you select. You are responsible for the information you give that tool and how you use its output under your agreement with its provider.</p>
<p>If TechSavvy wants to use an AI tool on your documents while doing setup or hands-on work for you, we will name the tool and get your written approval first.</p>

<h2>11. Acceptable use</h2>
<p>Use the Service lawfully and only for your own business. You may not resell the Service, bypass its security controls, interfere with other customers, or copy or reverse-engineer the software. You are responsible for your authorized users’ activity and for keeping sign-ins private.</p>

<h2>12. Downloads, backups, and leaving</h2>
<p><b>Your downloads.</b> During your subscription, an Admin can download:</p>
<ul>
<li>a PDF manual of your published SOPs, and any single SOP as a PDF. A PDF lists an SOP’s pictures and attached files by name; you open and save the files themselves from the SOP in your portal;</li>
<li>an SOP library file with every section and SOP, including drafts, which another SOP Portal can import. It does not include pictures, attached files, people, or records; and</li>
<li>a spreadsheet of read confirmations, quiz results, and checklist runs.</li>
</ul>
<p>Earlier versions of an SOP can be read in the portal and are kept in its backups. They are not in the downloads above.</p>
<p><b>Backups.</b> Backups are part of the Service. TechSavvy runs them and checks that they succeed. Your portal makes a locked backup of itself each night, and we also back up the server it runs on. A locked backup contains your people, SOPs, records, settings, pictures, and uploaded files. It is a recovery file that only an SOP Portal can open, with its backup key. TechSavvy keeps the key. Your Admin can download a locked backup and can ask us for a copy of its key; keep the two in separate, secure places.</p>
<p><b>Restoring.</b> If you need your portal restored, contact us and we will restore it from the most recent suitable backup available. Changes made after that backup may be lost. If the restore is needed because of our mistake or a failure of our server or hosting, it is free and uses none of your minutes. Any other restore uses your included hands-on minutes first. Time beyond them is billed at the rate in Section 6, and only after you approve it.</p>
<p><b>Leaving.</b> For 30 days after your subscription ends, we will keep your portal available so your Admin can download the items above. We may turn off other people’s sign-ins during that time. If your Admin cannot sign in, ask us within the 30 days through the <a class="text-link" href="${r}support/">Customer support page</a>, and once we confirm the request is authorized we will send those downloads to your Order contact by a secure method, unless the law prevents it.</p>
<p>After the 30 days we may delete your portal. We will delete the backup copies we hold within 30 days after we delete the portal. We may keep information longer only where the law requires it, and we keep our own business records, such as Orders and invoices.</p>

<h2>13. Availability and changes</h2>
<p>We will use commercially reasonable efforts to keep the Service available and will try to schedule maintenance outside normal business hours. We do not guarantee uninterrupted or error-free service. We may update and improve the Service and will give notice before removing a main feature.</p>

<h2>14. Ownership</h2>
<p>TechSavvy owns SOP Portal, including its software, design, documentation, and name. While your subscription is active and paid, you may use the Service for your business, subject to these Terms. The downloads described in Section 12 remain available for the period stated there. You retain ownership of Your Content. We may use feedback or ideas you give us while keeping Your Content and confidential information protected under these Terms.</p>

<h2>15. Confidentiality</h2>
<p>Each party will protect the other’s nonpublic business information and use it only for this agreement. This obligation excludes information that is public, already known to the receiving party, independently developed, or required by law to be disclosed.</p>

<h2>16. Security incidents</h2>
<p>We use access controls, encrypted connections, and other reasonable safeguards to protect the Service. If we confirm that Your Content was accessed or disclosed without authorization, or was lost, we will notify your Order contact and your Admin without undue delay. We will tell you what we know at that time, send updates as we learn more, and help you understand what happened.</p>

<h2>17. Suspension and ending for cause</h2>
<p>If an invoice is more than 15 days past due, we may email you notice and suspend your portal if it is not paid within 10 days after that notice. If your use breaks these Terms in another way, we will give you notice and a reasonable chance to fix it before suspending. We may suspend right away only when needed to address an urgent security risk or a legal requirement, and we will tell you as soon as we can.</p>
<p>A suspended portal cannot be opened, including its Contact support. During a suspension, reach us through the <a class="text-link" href="${r}support/">Customer support page</a> or by phone. We will restore access when the issue is resolved.</p>
<p>Either party may end this agreement if the other materially breaches it and fails to fix the breach within 30 days after written notice. Fees owed through the end date remain due. If you are the party in breach, that includes the rest of the initial term. If we are, it does not, and we will refund any fees you paid for time after the end date.</p>

<h2>18. Warranty and disclaimer</h2>
<p>TechSavvy will provide the Service carefully and professionally, consistent with generally accepted industry practices.</p>
<p class="caps">EXCEPT FOR THIS COMMITMENT, THE SERVICE IS PROVIDED “AS IS.” TO THE EXTENT PERMITTED BY LAW, TECHSAVVY DISCLAIMS ALL OTHER EXPRESS OR IMPLIED WARRANTIES, INCLUDING MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.</p>

<h2>19. Limitation of liability</h2>
<p class="caps">TO THE FULLEST EXTENT PERMITTED BY LAW, TECHSAVVY’S TOTAL LIABILITY ARISING FROM THIS AGREEMENT OR THE SERVICE WILL NOT EXCEED THE GREATER OF (A) THE FEES YOU PAID FOR THE SERVICE IN THE 12 MONTHS BEFORE THE CLAIM AROSE AND (B) $2,500. NEITHER PARTY IS LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES, INCLUDING LOST PROFITS, LOST REVENUE, OR LOST DATA.</p>
<p>These limits do not remove our duty to restore your portal from an available backup as described in Section 12. They also do not apply to your obligation to pay fees or to liability that cannot be limited under applicable law, including liability for fraud, willful injury, gross negligence, or violation of law.</p>

<h2>20. Indemnification</h2>
<p>To the extent allowed by law, you will defend and indemnify TechSavvy against third-party claims arising from Your Content, your procedures, or your use of the Service in violation of these Terms, except to the extent caused by TechSavvy’s fraud, gross negligence, or willful misconduct.</p>

<h2>21. Changes to these Terms</h2>
<p>We will email your Order contact and your Admin at least 30 days before a material change to these Terms takes effect. If you disagree with a change, you may cancel before it takes effect. In that case, the remaining fees for any part of the initial term are waived. Continuing your subscription after the change takes effect means you accept the updated Terms.</p>

<h2>22. Events outside our control</h2>
<p>Neither party is responsible for delays or failures due to events outside its reasonable control, including severe weather, power or internet outages, illness, or third-party service failures. Fees already owed remain payable.</p>

<h2>23. TechSavvy managed IT clients</h2>
<p>If your TechSavvy managed IT agreement includes SOP Portal, that agreement sets your fees and term while the Service is included. If SOP Portal stops being included, we will not move you to a paid SOP Portal plan unless you choose one in writing.</p>

<h2>24. General</h2>
<p>If documents conflict, a signed managed IT agreement controls the fees and term of an included portal, then your Order controls, and then these Terms. A separate data-protection agreement signed by both parties controls on the subject it covers.</p>
<p>TechSavvy acts as an independent contractor and may use subcontractors and service providers bound by confidentiality obligations. You may assign this agreement only with TechSavvy’s written consent.</p>
<p>Send notices to TechSavvy through Contact support in your portal or, if you cannot reach it, through the <a class="text-link" href="${r}support/">Customer support page</a>. A notice to us counts on the day we receive it. We send notices to your Order contact by email. Tell us if that contact changes.</p>
<p>Oklahoma law governs this agreement. Venue is in the state or federal courts serving Tulsa County, Oklahoma. In an action to enforce this agreement, the prevailing party may recover reasonable attorney fees and costs. If any part is unenforceable, the rest stays in effect. Electronic signatures, checked boxes, and electronic records have the same effect as signed originals.</p>

<p class="legal-meta">TechSavvy Consulting, LLC · Tulsa, Oklahoma · <a class="text-link" href="tel:+19184002424">(918) 400-2424</a> · <a class="text-link" href="https://techsavvy.consulting/" target="_blank" rel="noopener">techsavvy.consulting</a> · <a class="text-link" href="${r}privacy/">Privacy Notice</a></p>
</div></section>
`;

export const privacy = ({ r, termsVersion }) => `
<section class="page-hero"><div class="container">
<span class="eyebrow">SOP Portal</span>
<h1>Privacy Notice</h1>
<p class="legal-meta">Effective date: ${termsVersion}. From TechSavvy Consulting, LLC, Tulsa, Oklahoma.</p>
${draftFlag(termsVersion)}
</div></section>

<section class="section"><div class="container legal">

<h2>The short version</h2>
<p>This website has no advertising trackers, no analytics and no cookies. We collect what you type into our forms, and we use it to reply to you and to set up your service. We do not sell personal information.</p>

<h2>This website (sopportal.app)</h2>
<ul>
<li><b>Forms.</b> When you request a call, sign up or use the Customer support page, we receive what you enter, such as your name, work email, business name, phone number, plan and message. A sign-up also records the version of the terms you agreed to. The forms are delivered to us by Formspree, a form-delivery service, which processes them on our behalf.</li>
<li><b>Hosting.</b> The website’s pages are served by GitHub Pages. Like any web host, it may record technical details such as your IP address in its logs for security.</li>
<li><b>The live demo.</b> The demo is a sample company with fictional people. Nothing you do in it is sent to us or saved. It keeps a few settings, such as the look you chose, in your own browser until you close the tab.</li>
</ul>

<h2>The hosted service (a customer’s portal)</h2>
<p>Each customer’s portal holds that customer’s own information: its procedures and files, the names and work emails of its people, and their sign-in, checklist, reading and quiz records. That information belongs to the customer. TechSavvy hosts it and handles it only to provide and support the service, as the Terms of Service describe.</p>
<ul>
<li>Each customer’s portal runs on its own virtual server, hosted with DigitalOcean. TechSavvy operates and supports it.</li>
<li>The portal uses one cookie, to keep a person signed in. It is not used for tracking.</li>
<li>Passwords are stored in a scrambled (hashed) form that cannot be read back.</li>
<li>The portal itself sends nothing to any AI service.</li>
<li>When someone sends a support request from a portal, it is delivered to TechSavvy by Formspree.</li>
</ul>
<p>If you use a portal through your employer and have a question about your information in it, please ask your employer first. They decide what is kept there.</p>

<h2>How we use and share information</h2>
<p>We use the information above to answer you, provide and support the service, send invoices, and keep the service secure. We share it only with service providers that help us do those things (such as form delivery, hosting and network delivery), under confidentiality obligations, or where the law requires it. We do not sell personal information and do not use it for advertising.</p>

<h2>How long we keep it</h2>
<p>We keep requests and sign-ups for as long as we need them to work with you and to keep business records. A customer’s portal is kept for the life of the subscription and for 30 days afterward so its Admin can download the SOP manual and a backup, as the Terms of Service describe. After that we may delete the portal, and we delete the backup copies we hold within 30 days after that, unless the law requires us to keep something longer.</p>

<h2>Security</h2>
<p>We use encrypted connections, access controls and other reasonable safeguards. No system is perfectly secure. If we confirm that a customer’s information was accessed or disclosed without authorization, or was lost, we will tell that customer without undue delay and send updates as we learn more.</p>

<h2>Your choices</h2>
<p>You can ask us what we hold from your form request, or ask us to correct or delete it, by calling <a class="text-link" href="tel:+19184002424">(918) 400-2424</a> or contacting us through <a class="text-link" href="https://techsavvy.consulting/" target="_blank" rel="noopener">techsavvy.consulting</a>.</p>

<h2>Children</h2>
<p>This website and the service are for businesses. They are not directed to children.</p>

<h2>Changes</h2>
<p>If we change this notice, we will post the new version here with its date.</p>

<p class="legal-meta">See also the <a class="text-link" href="${r}terms/">Terms of Service</a>.</p>
</div></section>
`;
