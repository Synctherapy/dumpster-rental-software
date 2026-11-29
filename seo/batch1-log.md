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
| 4.4 Container tracking | `/faq/what-is-roll-off-dumpster-tracking-software` | 2026-11-29 | | |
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
| 3. `/vs/dumpster-rental-systems` DRS cost section | **Resolved against the vendor's own pricing page.** The spec was wrong: DRS does publish pricing. Tier names and figures corrected site-wide to Launch $79.95, Standard $195.95 (up to 20 cans), Pro $279.95. The unverified $299 website-build price was removed. |
| 4. "roll off dumpster software" owner page | Verified, no change needed. `/features` leads with the term; `/pricing` and `/features/online-booking` lead with their own topics. |
| 5. `/about` links | Done. Already linked `/features/dispatch-board` as "roll-off dispatch software"; added `/features` as "roll-off dumpster software" and `/blog/roll-off-fleet-software` as "roll-off fleet software". |
| 6. Profit-margin range (optional) | **Done.** Both now read $255 to $275 from one cost basis: tipping $110 to $130 on 2 tons, plus $65 fuel and driver time. Driver time sits above the gross line, which is the common convention for per-haul figures. Net figures untouched. |

## Changes made after the first GSC review (Nov 29)

Driven by the site's own Search Console export, not by the spec.

- **4.4 re-slugged.** Was `/faq/which-software-providers-offer-digital-waste-tracking-software`.
  "digital waste tracking" draws **zero** impressions sitewide; "roll off dumpster
  tracking software" draws 24 at position 75. Only the body's opening noun phrase
  changed; the rest of the approved text is untouched. No redirect was added
  because the old URL never went live on production.
- **Fleet guide H1 now matches its title tag**, per Kyle Roof's testing that Google
  favours the two being the same. It is the one new page with real demand behind it
  (266 impressions for "roll off fleet software" variants).
- **Unsourced competitor figures removed from `/features`.** "$500 to $1,500
  mandatory" setup and "$299 to $700+/mo" traced to a competitor's comparison page,
  not to Docket or ServiceCore, neither of which publishes pricing.

## Phase B / section 6 and 7

Nothing done, per the spec. One link was deliberately held back: section 4.7
lists `/pricing` in the fleet guide's links out, but section 6 says that page
links to `/pricing` only once it has clicks. The link is omitted for now.
