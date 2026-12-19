# Progress log

Owner and author: Ahsan Ali. Last updated: 2026-12-11.

## About page rebuilt as the owner page (2026-12-16)
- /about now has: hero with the owner's photo (WebP with JPG fallback, fixed width and height), sections (who, background,
  why, promises, which tools run only in the browser, six visible questions, reach), four inline-SVG brand icons (no outside
  icon server), related links, and ProfilePage (Person), Organization and FAQPage schema. The FAQ text in the schema is
  identical to the visible text (checked by script).
- Photos are the supplied files, copied unchanged to public/images/. Share image for /about: public/og/about.png (1200x630, no face).
- Footer on every page and language: "Built by Ahsan Ali, founder of Toolkitties", icons, and the sentence "For the tools that
  run in the browser, your file stays on your device" in all nine languages. Menu and /apps offline claims were softened to match.
- Checked in a real browser (Chromium): layout shift 0, no console messages, no requests to other hosts, tap targets 44px,
  no horizontal overflow, readable in the default and the neon colour theme.

## Clean-up round (2026-12-11, after Stage 1)
- Payments removed completely: support plans, pricing section, refund page (now redirects to /terms), billing and
  refund wording, FAQ mentions, footer and menu links. Privacy and Terms now say: no accounts, no payments, no forms.
  Note for later: donations may be added again when traffic grows. Nothing about this is public.
- Contact form removed: component, API route, privacy text and the delivery environment variables. The Contact page now
  shows the four profile links (TikTok, Instagram, X, YouTube) with the 1 to 2 day reply note; the footer has the same
  links with rel="noopener noreferrer"; both Person and Organization schema list them as sameAs.
- About page rewritten from the facts supplied by the owner (469 words in the page body).
- Emails: none left in the current files of the repository (checked everywhere except node_modules, .git and .next).
  The Email option in the share bar and an example address in a placeholder were removed. Old commits still carry
  Gmail addresses in their metadata; history has not been rewritten.
- Commit address is now the GitHub no-reply form (ID + username). No co-author lines.
- No GitHub link, Issues link or repository reference on any public page.
- Tool count: the real number is 67 (all working). Every "50+", "60+", "66+" and "67+" was replaced with 67, in all
  languages. A TOOL_COUNT constant exists in lib/site-config.ts.
- Overlapping posts merged: how-to-flip-or-mirror-an-image now redirects (permanent) to how-to-rotate-or-flip-an-image;
  neither had impressions. The kept post is still short and is in the Stage 2 upgrade list.
- robots.txt: old version allowed every crawler and listed seven named crawlers; new version has one rule allowing every
  crawler. Neither version contains a Disallow line.
- Old commit metadata: of 97 commits, 95 were authored with a Gmail address (two different addresses) and 2 with the
  no-reply address. History was not rewritten. New commits use the no-reply address with the numeric id.
- Decision to confirm: /refund had 1 impression in the last 28 days and 0 clicks. It now redirects to /terms because the
  payment system was removed on the owner's instruction. Tell me if it should be handled differently.
- Redirects are permanent and are sent by the host as status 308, which search engines treat like 301.
- ESLint: not added. It reports errors in existing code (hook-order errors in ToolWorkspace.tsx and others) that need
  a refactor, and an installed ESLint would make the production build fail on them.

## Stage 1: ownership and identity (done, 2026-12-11)
- Author: post bylines read "By Ahsan Ali" and link to /about; Article schema author is a Person (Ahsan Ali, url /about);
  the About page carries Person and Organization (founder) schema; the home page Organization names the founder;
  the footer reads "Built by Ahsan Ali".
- New page /how-it-works: how browser-side processing works, every outside service a tool can contact, and how to
  check it in the browser's Network tab. Linked from the footer, About and the privacy policy. In the sitemap.
- Privacy policy and terms: every email reference removed; the third-party list was rewritten from the code and
  the installed libraries' defaults (exchange-rate service, jsDelivr, Hugging Face, PeerJS broker, STUN and relay
  servers, Lemon Squeezy, contact form delivery); the advertising wording is now permanent.
- Ad code removed (component and both page references).
- Fonts are self-hosted (variable Inter and Fraunces from npm packages). No page requests fonts.googleapis.com
  or fonts.gstatic.com; checked in the built HTML and CSS.
- Email addresses: none left in site pages, schema, security.txt, config or docs. The old mailto feedback form was
  replaced by /api/contact plus a form component.
- Contact form: built, then removed in the clean-up round above.
- robots.txt: one rule that allows every crawler (named crawler entries removed; access is unchanged).
- Product names of third-party assistants were removed from public pages, comments and docs.

## Gates run for Stage 1
Build, type check, internal links (620 targets, none broken), titles/meta/canonical/H1 on 259 English pages,
JSON-LD parse and field checks on 619 pages, email scan, product-name scan and font scan of the built HTML,
contact API behaviour (honeypot, timing, validation, origin, injection attempt, rate limit, delivery payload).
There is no lint configuration in the repository, so no lint gate exists.

## Stage 2: triage of posts under 300 words (started 2026-12-11)
- Done: `docs/content-triage.md` lists all 47 posts under 300 words with data and a decision. 23 have search impressions (priority 1), 10 have matching query demand (priority 2), 14 have neither yet (priority 3). No page is proposed for deletion, redirect or noindex.
- Next: upgrade the posts in priority order, one per commit, to 1,500+ words with tested data. Upgrades done so far: none.

## Posts done in this phase
None yet.

## Pending
- Stage 2: upgrade the 47 posts in priority order (first: how-to-write-a-quotation-or-estimate).
- Decision wanted: the two overlapping image posts listed at the end of docs/content-triage.md.
- Needed from the owner: check that the TikTok, Instagram and X profile links open (they could not be fetched automatically); run the Rich Results Test and the DevTools check on /how-it-works.
- Note: the git history still contains the previous commit address; history was not rewritten.
