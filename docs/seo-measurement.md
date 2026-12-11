# Monthly SEO measurement

Run once a month (next: 2026-12-20). Compare against `docs/seo-baseline-2026-11-22.md` and
`SEO-PERFORMANCE-REPORT.md` (2026-11-20 snapshot).

## The pull (Supermetrics, Google Search Console)
- `ds_id`: GW
- `ds_accounts`: `["sc-domain:toolkitties.com"]`
- `fields`: `page, clicks, impressions, ctr, position`
- `settings`: `{"report_type": "STANDARD"}`
- `date_range_type`: `last_28_days`
- Second pull with `page, query, impressions, position` for query-level changes. The `filters`
  parameter is `filters` (not `filter`); without it the pull is capped by `max_rows`.

## What to record each month
| Month | Pages with impressions | Total clicks | Position: /blog/how-to-merge-pdf-files | /blog/how-to-reduce-pdf-file-size | /word-counter | /split-pdf |
|---|---|---|---|---|---|---|
| 2026-11 (baseline) | 117 | ~46 | 73.7 | 61.1 | 68.5 | 53.7 |

Position: lower is better. A move from 60 to 30 over a month counts as progress even with few clicks.

## Changes shipped in this plan (for attribution)
- 2026-11-22: tool-page JavaScript lazy-loading; the four blog posts rewritten around real queries;
  related-guides links on tool pages; word-counter, VAT, URL-decode wording; invoice page claim fixed.
- Off-site drafts are in `docs/off-site/`; record the date each one is actually submitted here.

## Page weight (JavaScript referenced by each page's HTML)

Measured on a local production build by reading the script tags in the HTML and summing the chunk
files they point to. "gzip" is my own gzip -6 estimate, not Vercel's number, so compare the two rows
below with each other, not with PageSpeed. Re-measure after any change to shared components.

| Page | Before (commit 2cac5c7) raw / gzip | After Stage 2 raw / gzip | pdf-lib chunk loaded |
|---|---|---|---|
| /word-counter, /merge-pdf, /invoice-generator, /proposal-generator | 1,024 kB / ~363 kB (11 scripts) | 609 kB / ~192 kB (10 scripts) | before: yes, after: no |
| /blog/how-to-merge-pdf-files | 515 kB / ~162 kB | 515 kB / ~162 kB | no |
| / | 539 kB / ~171 kB | 539 kB / ~171 kB | no |
| /de/pdf-zusammenfuegen | 594 kB / ~187 kB | 594 kB / ~187 kB | no |

Cause fixed on 2026-12-04: `lib/tool-processors/proposal.ts` imported pdf-lib at the top, and the
proposal component is bundled into the shared tool-page chunk, so pdf-lib (425 kB parsed) loaded on
every tool page. It is now imported inside `buildProposalPdf`.

Not measured (needs real-user or Lighthouse data): LCP, INP, CLS. Add PageSpeed Insights mobile
results here when available.

## Stage 3 content changes (2026-12-09): what to re-check

Changed: question-style H2s with a 40 to 60 word answer first, in six posts (reduce PDF, merge PDF,
resize photo, compress for email, write an invoice, are online PDF tools safe); two new posts
(`resize-photo-for-passport-photo-upload`, `invoice-vs-quotation-vs-proposal`); a "Who is behind
Toolkitties" section on /about.

Baseline from the Search Console export of 12 Sep to 1 Dec 2026 (impressions / average position):

| Query | Before |
|---|---|
| how to reduce pdf file size | 144 / 56.5 |
| reduce pdf size manually | 89 / 26.2 |
| is pdf online safe? | 76 / 57.8 |
| how to write an invoice | 37 / 63.8 |
| compress pdf for email | 26 / 86 |

How to check on 20 Dec and again in January: Search Console, Performance, Queries, filter by each query
above and compare position and impressions with this table. Use the same date length (28 days) both
times. Expect little movement before January: these pages sit on pages 5 to 9 of the results.

The two new posts have no Search Console history. Passport photo figures were read from official
government pages in December 2026 and must be re-read before they are reused; they are listed in the
table inside the post.

## Title test protocol (Stage 5)

A title test is only worth running on a page that already ranks near the top of page 1 or 2 and gets
enough impressions, because title wording changes clicks only when people can see the result.

Rules of thumb (my estimate, not a Google rule): position 20 or better, and at least 500 impressions
in 28 days for the page.

How to run one:
1. Pick one page and change only its title (`seoTitle`). Change nothing else on that page.
2. Write down 28 days of impressions, clicks, CTR and position before the change.
3. Leave it for at least 28 days, then compare the same four numbers for the same length of time.
4. Only compare CTR if the average position moved by less than 2 places. If it moved more, the
   result says nothing about the title.
5. Keep the winner. Test the next page only after this one is finished.

Status on 2026-12-09: no page qualifies. From the 12 Sep to 1 Dec export, the only pages at position
25 or better with 40 or more impressions were `/apps/android` (551 impressions, position 20.7, mostly
off-topic queries such as "android app online"), `/unit-converter` (184, position 19.4), the home page
(137, position 2.3, brand searches) and the old `/about-us/` URL (47, position 5.9). None has 500
impressions on a topic that a title could change.

Re-check on 20 Dec and in January. The first candidate would be `/blog/how-to-reduce-pdf-file-size`
(current title: "How to Reduce PDF File Size (Free, in Your Browser)") if it reaches position 20 or better;
a question-style variant to test against it would be "How Do I Reduce a PDF's File Size? Free, No Upload".

## Search Console export of 2026-12-11 (last 28 days = 11 Nov to 8 Dec 2026)

This is the baseline for the Stage 3 and Stage 4 changes: those went live on 9 Dec, and the export
ends on 8 Dec, so it contains no days after them. Stage 1 and Stage 2 went live on about 4 to 5 Dec,
so only the last 3 to 4 days of the export can have been touched by them.

| Window | Clicks | Impressions | Average position (weighted by impressions) |
|---|---|---|---|
| 14 Oct to 10 Nov (from the 12 Sep to 1 Dec export) | 44 | 5,042 | 69.9 |
| 11 Nov to 8 Dec (this export) | 16 | 8,184 | 45.6 |

The two exports agree on the 21 days they share (11 Nov to 1 Dec: 10 clicks, 6,714 impressions, position
45.6 in both), so the files are consistent. Average position was already 40.2 in the week of 18 to 24 Nov,
before the audit changes, so the improvement cannot be credited to them.

Ten of the 16 clicks went to the home page (27 impressions, position 11.1), which is mostly people
searching for the brand name. Page 1 positions are rare: the pages with the most impressions are still
at position 38 to 67.

Not in this export, so not comparable: "is pdf online safe?", "how to write an invoice", "compress pdf
for email" and "how to combine pdf files" (the export stops at 1,000 queries). The three new posts and the
guide hubs have no impressions yet.

Next check: export the last 28 days again on 8 Jan 2027 (it will then contain 30 days after the changes).
