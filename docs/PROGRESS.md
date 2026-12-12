# Progress log

Owner and author: Ahsan Ali. Last updated: 2026-12-11.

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
- Contact form: shown only when RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL exist in the hosting
  environment (set them, then redeploy). Features: hidden field, minimum fill time, same-origin check, per-visitor and
  global hourly limits, reply address validated, nothing stored, no tracking scripts. Until then the page says the
  form is not available and points to the About and How it works pages.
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
- Needed from the owner: About details, profile links, a realistic response time, and the delivery service for the form.
- Note: the git history still contains the previous commit address; history was not rewritten.
