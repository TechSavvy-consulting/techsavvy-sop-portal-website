# sopportal.app

The website for SOP Portal by TechSavvy Consulting, and the live demo at `/demo/`.

It is plain files served by GitHub Pages from the `main` branch. Nothing is loaded from anywhere else: no outside fonts, scripts or trackers. The "Request a call" and "Sign up" forms are delivered by Formspree.

## What is here

| Folder or file | What it is |
|---|---|
| `index.html`, `404.html` | The one main page (features, pricing and the call form are parts of it) and the not-found page. **Written by `tools/build.mjs`; do not edit them by hand.** |
| `tools/pages.mjs` | The words on every page. Change the words here. |
| `tools/legal.mjs` | The sign-up page, the Terms of Service and the Privacy Notice. |
| `tools/site.json` | Settings: where the forms are sent, whether the sign-up, terms and privacy pages are built (`signup`), and the version of the terms the sign-up form records (`termsVersion`). |
| `tools/build.mjs` | Writes the pages with the shared header and footer. |
| `assets/site.css`, `assets/site.js` | The look (it follows techsavvy.consulting) and the small script (menu button, the forms). |
| `assets/shots/` | Pictures of the portal, taken from the demo by the portal project's `dev/site-pictures.ts`. |
| `demo/index.html`, `demo/phone/` | The demo's front door and the phone frame. Pages of this site. |
| `demo/staff/`, `demo/manager/`, `demo/assets/`, `demo/demo*.js`, `demo/demo.css` | The demo itself: a frozen copy of the real portal with a sample company, made by the portal project's `dev/demo-copy.ts`. **Never edit these by hand.** |

## Changing the words

1. Edit `tools/pages.mjs`.
2. Run `node tools/build.mjs`.
3. Look at it: serve this folder on your own computer and open it in a browser.
4. Commit, and push to `main` when it should go live.

Every claim on the site was checked against what the portal really does. Keep it that way: if the portal changes, change the words.

## Refreshing the demo and the pictures

When the portal changes, in the portal project:

    node dev/demo-copy.ts <a folder for the copy>
    node dev/site-pictures.ts <that folder> <a folder for the pictures>

The first must end with "Checked: nothing of this computer is in them". Then here:

    node tools/build.mjs --demo <the copy folder> --shots <the pictures folder>

## The terms, the privacy notice and the sign-up page

They are in `tools/legal.mjs` and are built only while `"signup": true` is in `tools/site.json`. With `false`, those three pages are removed and the pricing buttons say "Request a call" instead of "Sign up".

The sign-up form records the version of the terms the person agreed to (`termsVersion`). While that value starts with "Draft", the three pages say "Draft for review" at the top. When the terms change: change the words, change `termsVersion`, and keep a dated copy of the old ones. The terms are a legal document: have an attorney read a change before it goes live.

## The old site

The site as it was before the December 2026 rebuild is kept under the tag `old-site-2026-12-21`. To see it: `git checkout old-site-2026-12-21`. To put it back, make `main` point at that tag again.

## Rules

- Everything in the demo is fictional. No real company, person or SOP ever goes into it.
- No prices are published unless Kyle gives them.
- Publishing is Kyle's call each time.
