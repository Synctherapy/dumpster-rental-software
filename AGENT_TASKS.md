# AGENT_TASKS.md — RollOS / affiliate work queue

**How this file works**
- **Owner: Muse.** Muse writes and updates this file on `main` (tasks, POP/GSC data, verification verdicts). Antigravity never edits this file.
- **Antigravity:** read this file, work the top `TODO` item for the RollOS repo, and report implementation notes + status back in the **PR description** (never by editing this file). That keeps us out of merge conflicts.
- **Statuses:** `TODO` → `IN_REVIEW` (PR open, awaiting Muse verification) → `DONE` (verified by Muse) or `NEEDS_FIX` (verified, with notes on what failed).
- Items are worked in ID order unless Daryl re-prioritizes. Each item names where the work happens — not everything lives in this repo.
- Source of truth for the numbers below: POP audit of Dec 20, 2026 (`pop-audit-2026-12-20.md`, Muse's workspace). Scores are PageOptimizer Pro scores unless stated otherwise.

---

## Queue

### T-01 — darylstubbs.com: Bon Charge mask review fix
- **Status:** TODO
- **Where:** darylstubbs.com (edits run in Claude Code, not this repo)
- **Evidence:** POP 29.1; ~3,000 impressions at position 9–11 (GSC Dec 6, 2026). Bon Charge is a paying affiliate program.
- **Work:** Title/H1 keyword-term packing first, then build depth from 1,128 → ~2,190 words per the POP report.
- **Done when:** Edits live; Muse re-checks the live page against the POP report.

### T-02 — darylstubbs.com: CTR one-liners (title/meta only)
- **Status:** TODO
- **Where:** darylstubbs.com (Claude Code)
- **Evidence:** rouge-nano-review — 438 impressions, 0 clicks, pos 7.3. bon-charge-review — 339 impressions, 1 click, pos 7.2.
- **Work:** Rewrite title + meta description on both pages. No content changes.
- **Done when:** New titles/meta live; Muse verifies on the live pages.

### T-03 — darylstubbs.com: title/H1 one-line fixes (5 pages)
- **Status:** TODO
- **Where:** darylstubbs.com (Claude Code)
- **Pages:** best-hydrogen-water-bottles (singular keyword), best-hydrogen-inhalation-machines, best-red-light-therapy-panels, bon-charge-sauna-blanket-review (POP 77.6 — closest to done), platinumled-discount-code (term packing).
- **Done when:** Fixes live; Muse verifies.

### T-04 — darylstubbs.com: best-red-light-therapy-mask build-out
- **Status:** TODO
- **Where:** darylstubbs.com (Claude Code)
- **Evidence:** Highest commercial demand on the site — 3,600/mo volume, $3.75 CPC, avg position ~19.
- **Work:** Add the FAQ section and build depth toward ~3,768 words per the POP report.
- **Done when:** Live; Muse verifies structure + depth.

### T-05 — darylstubbs.com: homepage H1 + term weave
- **Status:** TODO
- **Where:** darylstubbs.com (Claude Code)
- **Evidence:** POP 12.7; current H1 is "Field notes on what works."
- **Work:** Keyword-led H1 and term weave per the POP report.
- **Done when:** Live; Muse verifies.

### T-06 — darylstubbs.com: retry the 2 failed POP runs
- **Status:** TODO — BLOCKED on a POP session (see Blockers)
- **Pages:** kala-vs-mito, kala-vs-omnilux (runs failed Dec 6, 2026; never retried).
- **Done when:** Both reports scored and added to the darylstubbs POP workbook.

### T-07 — darylstubbs.com: settle the FAQPage schema question
- **Status:** TODO
- **Evidence:** An earlier flag claimed FAQPage schema was broken on 74 pages. Muse's Dec 20, 2026 live check sampled 3 pages — all had structurally valid FAQPage JSON-LD. The claim is unverified.
- **Work:** Fresh crawl of the site's FAQPage blocks first. Fix only what the crawl actually flags — do not book a 74-page schema fix on the old claim.
- **Done when:** Crawl results recorded; any real defects listed with page URLs.

### T-08 — Kala: publish the finished build
- **Status:** TODO — BLOCKED (see Blockers)
- **Where:** kalaredlighttherapyreviews.ca (separate hosting — not this repo)
- **State:** 9 pages built and checker-PASS in Muse's workspace (`~/workspace/kala-site/pages/`); nothing published — live site still serves the old versions.
- **Work, in order:** (1) reconcile 2 price flags (mask $449 vs $439; hat verdict showing Mini pricing), (2) refresh price tables against the live store, (3) Fable audits if the Anthropic cap is raised, (4) deploy the 9 pages — discount-code page first (bottom-funnel, code DARYLSTUBBS; its rewrite scored 93 locally vs 52.53 for the live version), (5) POP re-runs after publish.
- **Done when:** Pages live; Muse verifies live + re-runs POP.

### T-09 — RollOS: verify Wave 0.5 (POP re-runs)
- **Status:** TODO — BLOCKED on POP sign-in in Daryl's Chrome (see Blockers)
- **Where:** This repo (already merged via PR #7) + POP
- **Evidence:** PR #7's title claims 96–100%, but the last real POP scores are servicecore 63.8, how-to-price 41.3, FAQ-best 62.8. The claim is unverified.
- **Work:** Re-run POP reports 2020223 / 2020232 / 2020227; gate is 90%+ on all three before any Wave 1 (/vs/ pages) work.
- **Done when:** Real re-run scores recorded here by Muse.

### T-10 — RollOS: merge decision on the 5 built branches
- **Status:** TODO
- **Where:** This repo — branches `seo/homepage-pop-fix`, pricing, margins, vs-docket, how-to-start (built, never merged; no open PRs as of Dec 20, 2026)
- **Work:** POP + fidelity pass on each branch first (audit pending), then merge decisions. **Includes the margins Figure 1 fix:** the live margins page still shows the wrong "33% ($150)" figure; the branch corrects it to **$92** ($450 − $185 − $173). Do not merge any branch as-is without the pass.
- **Done when:** Each branch has a recorded verdict (merge / fix-first / drop) and merged branches are live-verified by Muse.

### T-11 — RollOS: round-2 depth pass on the PR #2–#5 pages
- **Status:** TODO
- **Where:** This repo — /features/dispatch-board, /features, /features/online-booking, /templates/dumpster-invoice
- **Evidence:** Live-verified Dec 20, 2026 at POP 31.0–67.8 — merged, but not near 100.
- **Work:** Depth/term pass per the Dec 6 POP workbook (one sheet per page).
- **Done when:** Re-run scores recorded; pages at or near their achievable ceiling (flag any honesty-capped ceiling rather than stuffing).

### T-12 — RollOS: FAQ template fix + batch-2 pages
- **Status:** TODO
- **Where:** This repo
- **Work:** (1) FAQ template renders headings as H4 — POP counts H2/H3 = 0; one template fix lifts all 6 FAQ pages. (2) Then work the 25 scored-but-never-edited batch-2 pages, money terms first: /vs hub and /vs/* pages sit at 15.9–34.3.
- **Done when:** Template fix merged and verified on a live FAQ page; batch-2 pages edited in priority order with scores recorded.

### T-13 — Parasite: build the Viome review
- **Status:** TODO
- **Where:** Parasite platforms (Substack / LinkedIn / YouTube) — not this repo
- **Evidence:** "viome review" 6,600/mo, $103.39 CPC; SERP is parasite-winnable (Reddit #2, YouTube #8). Research: `affiliate-parasite-keywords-2026-12-04.md`.
- **Work:** Fresh POP run per brief, then build the review. Build order after Viome: Seed → Pendulum → Ritual → Transparent Labs. Current state: zero parasite pages built for any of the five brands.
- **Done when:** Viome review published; Muse verifies it live.

### T-14 — darylstubbs.com: hub keyword decisions
- **Status:** TODO (lowest urgency)
- **Where:** darylstubbs.com — /blog, /tools, /products, /about, /stack
- **Work:** Pick real target keywords for each hub, re-run POP, edit last.
- **Done when:** Targets chosen and recorded; POP re-runs complete.

---

## Blockers

| Blocker | Holds up | Unblocks when |
|---|---|---|
| POP sign-in (Cloudflare Turnstile blocks Muse's cloud browser) | T-06, T-09, T-10 fidelity pass | Daryl signs into POP in his own Chrome |
| Anthropic workspace cap (~$30.8 spent / $30 cap) | T-08 Fable audits; T-10 branch audits | Daryl raises the limit (~$45 suggested) |
| Kala hosting/GitHub access | T-08 publishing | Daryl's hosting step or a repo to push to |
| Daryl's go-ahead | Merges (T-10), edit batches | His word |

*Queue created Dec 20, 2026 by Muse from the Dec 20 POP audit. Muse updates statuses here as verification completes.*
