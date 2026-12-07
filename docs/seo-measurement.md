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
