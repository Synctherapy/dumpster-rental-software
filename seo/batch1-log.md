# Batch 1 log

Cornerstone build from `rollos-cornerstone-spec-v2.md`, sections 3 and 4.
Pages were built on 2026-11-29. They are **not published yet**: Daryl fact-checks
every body first (spec section 0), then the branch deploys.

Fill in "Published" on the day each URL is live, and "Indexing requested" on the
day it is inspected in Google Search Console. A folder cannot be submitted in
GSC, so inspect `/faq` and the `/blog/` URL individually.

## Batch 1 pages

| Page | URL | Built | Published | Indexing requested |
|---|---|---|---|---|
| FAQ hub | `/faq` | 2026-11-29 | | |
| 4.1 Cost | `/faq/how-much-does-dumpster-rental-software-cost` | 2026-11-29 | | |
| 4.2 Best rental software | `/faq/what-is-the-best-dumpster-rental-software` | 2026-11-29 | | |
| 4.3 Best management software | `/faq/what-is-the-best-dumpster-management-software` | 2026-11-29 | | |
| 4.4 Digital waste tracking | `/faq/which-software-providers-offer-digital-waste-tracking-software` | 2026-11-29 | | |
| 4.5 Profitable | `/faq/is-dumpster-rental-profitable` | 2026-11-29 | | |
| 4.6 Roll-off system | `/faq/what-is-a-roll-off-system` | 2026-11-29 | | |
| 4.7 Fleet guide | `/blog/roll-off-fleet-software` | 2026-11-29 | | |

Slugs carry no trailing slash. The spec wrote them with one, but this site runs
Next.js with `trailingSlash` unset (the default), so every existing URL and
canonical is slash-free and `/faq/foo/` redirects to `/faq/foo`. Changing that
would rewrite all 30+ existing URLs.

## Not built

| Page | URL | Why |
|---|---|---|
| 4.8 Reddit resource | `/blog/dumpster-rental-software-reddit` | `seo/reddit-notes.md` has no notes yet. Spec 4.8: draft only from those notes, and if the file is missing or thin, stop and ask Daryl. |
| 4.9 Starting a business (Reddit) | `/blog/starting-a-dumpster-rental-business-reddit` | Same. |

Both are already excluded from the sitemap; add them when the pages exist.

## Phase 0

| Task | Status |
|---|---|
| 1. Plan-tier consistency | Done on `/features`. `/pricing` and `/vs/icans` already stated it correctly; verified, not changed. |
| 2. `/features/tonnage-billing` title | Done. Now leads with "Roll-Off Invoicing and Tonnage Billing". |
| 3. `/vs/dumpster-rental-systems` DRS cost section | **Not done.** Blocked: the page already publishes DRS tier prices that contradict the spec, and dumpsterrentalsystems.com could not be reached to confirm. Needs Daryl. |
| 4. "roll off dumpster software" owner page | Verified, no change needed. `/features` leads with the term; `/pricing` and `/features/online-booking` lead with their own topics. |
| 5. `/about` links | Done. Already linked `/features/dispatch-board` as "roll-off dispatch software"; added `/features` as "roll-off dumpster software" and `/blog/roll-off-fleet-software` as "roll-off fleet software". |
| 6. Profit-margin range (optional) | **Not done.** Both ranges are internally consistent off different cost lines, so reconciling them needs a decision from Daryl. See the report. |

## Phase B / section 6 and 7

Nothing done, per the spec. One link was deliberately held back: section 4.7
lists `/pricing` in the fleet guide's links out, but section 6 says that page
links to `/pricing` only once it has clicks. The link is omitted for now.
