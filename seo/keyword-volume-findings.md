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
