# Ubersuggest volume check, Nov 29 2026

Search Console only reports queries this site already surfaces for, so it can
never show demand for a phrase no page targets yet. That is why the Reddit
plan needed an outside keyword tool. These are Ubersuggest US figures.

## Every "reddit" variant measures zero

| Keyword | Volume/mo | SEO difficulty |
|---|---|---|
| dumpster rental software reddit | 0 | 27 |
| best dumpster rental software reddit | 0 | 4 |
| dumpster rental software cost reddit | 0 | 4 |
| dumpster rental software for small business reddit | 0 | 4 |
| dumpster rental software vs pen and paper reddit | 0 | 4 |
| do i need dumpster rental software reddit | 0 | 4 |
| how to switch dumpster rental software reddit | 0 | 4 |

**Treat these zeros as close to meaningless.** Ubersuggest and tools like it
derive volume largely from Google Keyword Planner, which is an advertising
product: figures are bucketed, close variants are folded into head terms, and
anything below an advertiser-relevant threshold reports as zero. The bias is
not random. It runs against exactly the kind of query this strategy targets:
long tail, question form, and suffixed with "reddit" or a year, which almost
nobody bids on. A category whose head term is only 260 a month has a tail that
sits entirely under what the tool can see.

So a zero here means "no advertiser demand worth measuring", not "no one
searches this". Difficulty of 4 means ranking is trivial either way, which is
why the cost of being wrong is low.

The positive readings do not inherit this problem in the same way. A keyword
showing 390 a month with a $22.95 cost per click is a keyword advertisers are
actively paying for, which is evidence of commercial value rather than an
artefact. Trust the numbers above zero; discount the zeros.

## Where the volume actually is: competitor names

| Keyword | Volume/mo | Difficulty | CPC | Best position today | Page |
|---|---|---|---|---|---|
| docket dumpster software | 390 | 21 | $22.95 | 27.0 | /vs/docket |
| dumpster rental software | 260 | 11 | $49.63 | 56.2 | / |
| icans dumpster software | 140 | 18 | $20.83 | 41.0 | /vs/icans |
| dumpster software | 140 | 11 | $49.41 | 64.0 | / |
| bin boss dumpster rental software | 90 | 8 | $34.94 | not ranking | - |
| docket dumpster rental software | 70 | 25 | $33.59 | not ranking | - |
| roll off dumpster software | 70 | 22 | $69.20 | 61.9 | / |
| box tracker dumpster software | 70 | 14 | $49.32 | not ranking | - |
| best dumpster rental software | 50 | 20 | $109.09 | not ranking | - |
| docket dumpster software login | 50 | 1 | $10.09 | not ranking | - |
| docket dumpster software cost | 40 | 17 | $29.31 | 61.0 | /vs/docket |
| icans dumpster rental software | 30 | 12 | $54.56 | not ranking | - |
| roll off dispatch software | 30 | 23 | - | 56.4 | /features/dispatch-board |
| drs dumpster software | 10 | 31 | - | not ranking | - |

## What this says

1. **The /vs/ pages target the highest-volume terms on the site and sit on
   page three to seven.** "docket dumpster software" alone is 390 a month,
   more than the generic head term, and /vs/docket ranks 27. Moving the
   existing comparison pages up is worth more than any new page in Batch 1.

2. **Three competitors have real search demand and no page**: Bin Boss
   (90/mo at difficulty 8), Box Tracker (70/mo) and the Docket login and
   pricing variants. A /vs/bin-boss page exists but does not rank for its
   own brand term.

3. **CPC says this traffic is worth money.** "best dumpster rental software"
   carries a $109 cost per click and "roll off dumpster software" $69.
   Nobody bids that on traffic that does not convert.

4. **Search Console settles the Reddit question, not a keyword tool.** The
   export in this folder is measured impressions, not planner estimates, so
   it is ground truth for anything the site already surfaces on. Once the two
   Reddit pages exist, GSC reports whether those searches are real. That is
   what section 5 of the spec is for, and it needs no third-party volume data
   to work. Build first, measure in GSC, then decide about section 7.

5. **The GSC-derived findings in this folder stand regardless.** The 628
   impression dispatch cluster and the 266 impression fleet cluster are
   counted events, not estimates. Nothing in the keyword-tool critique
   touches them.

---

# Reddit cluster, Ubersuggest + Google autocomplete, Nov 29 2026

Run with Search Console set aside, as a clean read on the Reddit pattern.
Autocomplete matters more than volume here: an autocomplete string exists
because people type it, which sidesteps the advertiser-threshold problem.

## Reddit terms that carry measurable volume

| Keyword | Volume/mo | SEO difficulty |
|---|---|---|
| junk removal business reddit | 110 | 30 |
| **starting a dumpster rental business reddit** | **50** | 30 |
| dumpster rental business reddit | 40 | 30 |
| starting a junk removal business reddit | 30 | 30 |
| dumpster rental reddit | 30 | 30 |

## Reddit terms that measure zero

dumpster rental software reddit · best dumpster rental software reddit ·
do i need dumpster rental software reddit ·
how to switch dumpster rental software reddit · roll off dumpster business reddit ·
roll off business reddit · cost of dumpster rental reddit ·
roll off dumpster rental reddit · best dumpster rental reddit ·
affordable dumpster rental reddit · junk removal vs dumpster rental reddit

## Real autocomplete strings with no volume attached

Google completes all of these, so they are typed, whatever the tool reports:

is dumpster rental a good business reddit · are roll off dumpsters profitable
reddit · roll off dumpster cost reddit · reddit roll off dumpster business ·
dumpster company reddit · dumpster rental company reddit · dumpster cleaning
business reddit · dumpster app reddit · how often do dumpsters get emptied
reddit · is junk removal business profitable reddit · junk removal business
profit reddit · junk removal business startup cost reddit · are junk removal
companies profitable reddit · how do junk removal companies make money reddit

## The finding

**The Reddit demand in this market sits on the business side, not the software
side.** Every term with measurable volume is about running or starting a
hauling business. Every software-flavoured Reddit term is zero, and
autocomplete does not complete them either.

That inverts the two pages in the spec:

| Spec page | Target | Volume | Verdict |
|---|---|---|---|
| 4.9 Starting a dumpster rental business (Reddit) | starting a dumpster rental business reddit | **50/mo** | validated |
| 4.8 Dumpster rental software (Reddit) | dumpster rental software reddit | **0** | not validated |

The spec treats 4.8 as the primary page, at about 500 words, and the one
section 7's bridge pages hang off. The data says 4.9 should lead.

Two further notes:

- **Difficulty is 30, not 4, on everything with real volume.** The zero-volume
  terms scored 4 because nothing competes for them. A 30 means real Reddit
  threads hold those results, which is the actual contest.
- **"junk removal business reddit" at 110 a month is the largest term in the
  adjacent space.** Many roll-off haulers also run junk removal, so it is a
  plausible third page, though it is a step away from the product.

---

# The product-specific read, Nov 29 2026

Brief: keywords hyper specific to the SaaS, nothing adjacent.

## Reddit and product specificity do not overlap in this market

| Reddit + product term | Volume |
|---|---|
| dumpster rental software reddit | 0 |
| best dumpster rental software reddit | 0 |
| docket software reddit | 0 |
| servicecore reddit | 0 (but Google autocompletes it) |
| curbwaste reddit | no data |
| hauler hub reviews reddit | autocompletes, no volume |

Where Reddit carries volume in this market it is business-side: starting or
running a hauling company. Where the product carries volume, Reddit is not
attached to it. The one Reddit term that is both product-adjacent and real,
"starting a dumpster rental business reddit" at 50 a month, is top of funnel
rather than purchase intent.

## Where the product-specific demand actually is

Competitor-name and category searches. Someone typing these is shopping this
exact category right now.

| Keyword | Volume/mo | CPC | Difficulty | Position today |
|---|---|---|---|---|
| docket dumpster software | 390 | $22.95 | 21 | 27.0 |
| dumpster rental software | 260 | $49.63 | 11 | 56.2 |
| icans dumpster software | 140 | $20.83 | 18 | 41.0 |
| dumpster software | 140 | $49.41 | 11 | 64.0 |
| bin boss dumpster rental software | 90 | $34.94 | **8** | not ranking |
| roll off dumpster software | 70 | $69.20 | 22 | 61.9 |
| box tracker dumpster software | 70 | $49.32 | 14 | **no page exists** |
| best dumpster rental software | 50 | **$109.09** | 20 | not ranking |
| docket dumpster software login | 50 | $10.09 | **1** | not ranking |
| docket dumpster software cost | 40 | $29.31 | 17 | 61.0 |
| icans dumpster rental software | 30 | $54.56 | 12 | not ranking |

Autocomplete shows the Docket cluster is deeper than the volume table alone:
docket dumpster software reviews · docket dumpster software pricing ·
docket dumpster software cost per month · how much does docket dumpster
software cost · how much is docket dumpster software per month ·
free docket dumpster software cost · docket dumpster software phone number

## Recommendation

Park the Reddit pages. The product-specific traffic is roughly ten times
larger, carries cost-per-click figures between $20 and $109 that prove
commercial value, and the pages to capture it mostly exist already at
positions 27 to 64.

Three concrete gaps:

1. **Box Tracker has no page at all.** 70 a month, difficulty 14.
2. **/vs/bin-boss does not rank for its own brand term.** 90 a month at
   difficulty 8, the easiest real keyword in the set.
3. **"docket dumpster software login" is difficulty 1 at 50 a month.** Those
   searchers are current Docket customers, which makes them switchers.
