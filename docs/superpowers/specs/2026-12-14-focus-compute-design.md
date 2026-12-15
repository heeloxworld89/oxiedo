# Refocus: open the black box, save training compute

Date: 2026-12-14 · Branch: `claude/sweet-hypatia-4h7al9`

## Intent

The site currently presents Oxiedo as a broad programme: one product with seven named features,
five regulated sectors, a licensing model, and an investor page. It reads like a research
programme or a venture pitch, not a startup with one job.

The founder's direction (2026-12-14):

- **One focus.** Oxiedo is opening the black box of neural networks. The first, commercial
  consequence is that **ML teams stop paying for the same training twice**: a run that breaks is
  diagnosed by component instead of rewound and rerun. That is the thesis.
- **Primary audience: ML leads and ML teams**, small or large. Every company is training
  models now (LLMs included), every one of them pays for compute, and every one wants to spend
  less of it. This is infrastructure for needing less compute.
- **Transparency is the advantage nobody else has.** Because the network can account for itself,
  a second payoff follows later: regulated data becomes usable. That is the horizon, not the
  lead.
- **Honest about stage of research.** The black box is *not* fully open yet; we are working on
  it, and this is how far we have come. Research candour stays: CIFAR scale only, transformer
  scale not yet measured, the runs where it loses, what is not established.
- **Company-status candour goes.** No revenue, no customers, no deployment, not incorporated,
  solo/team-of-one framing, location/relocation, investor and fundraising talk. The founder
  stays, fully named.
- **Nothing is deleted.** Product, sector, invest and licensing pages are *deactivated*: kept in
  the codebase, restorable, but not built, not linked, not in search, not in AI-crawler files.
- **A manifesto** carries the broader picture: what we focus on now, and why the wider vision
  (regulated data, the other sectors, the other jobs the architecture can do) still matters.

Most of the copy is good. The work is packaging: cut the breadth, re-order around the compute
thesis, and reuse the strongest existing lines rather than invent new ones.

## Goals

1. A visitor who is an ML lead understands within one screen: what is broken in training today
   (you cannot see inside a run, so failures cost a rerun), what ORMAS does about it, what is
   measured, and what is not yet.
2. Live site has no feature-product names, sector pages, licensing tiers, or investment talk in
   the interface, sitemap, structured data, `llms.txt` or `llms-full.txt`.
3. No live page discloses company status (revenue, customers, deployments, incorporation,
   headcount, location/relocation).
4. Research honesty is preserved and made consistent across pages.
5. Every deactivated URL redirects permanently to the nearest live page.
6. The full `npm run verify` suite passes.

## Non-goals

- Deleting source files or data. (`features.ts`, `sectors.ts`, `markets.ts` stay.)
- Redesigning the visual system, the replay console or the tour.
- New research claims. No new figure enters the site unless it is already sourced on it.

## Anti-goals (a failure even if the build is green)

- **Claiming the compute saving is measured.** It is not. The measured fact is: a destroyed
  component is named two steps after the damage (CIFAR). How far ahead of the loss curve the
  signal fires, which is what decides how much compute is saved, is the *next* measurement.
  Copy must state the saving as the goal and the mechanism, never as a result.
- **Lying by replacement.** Removing "no customers" is allowed; implying customers, pilots,
  revenue, a team, or an incorporated entity is not.
- **Hiding research limits** to make the compute story look stronger.
- Product names (The Warning Light, The Diary, …) or "seven features / five sectors" surviving
  anywhere in the live interface.
- Copy that drifts from the house register: institutional third person, "we" is the company, no
  "you" and no "I", em-dash density near the human norm, enterprise rather than SaaS tone.

## Approaches considered

| Approach | Trade-off | Verdict |
|---|---|---|
| **A. Deactivate by underscore rename + redirects + rewrite live pages** | Astro ignores `_`-prefixed files/dirs; relative imports unchanged; `astro check` still type-checks them; restore = rename back. | **Chosen.** |
| B. Move retired pages to a non-routed folder | Changes directory depth; every `../` import must be rewritten twice. | Rejected. |
| C. Keep pages live but `noindex` + unlinked | Still reachable, still in crawler memory, contradicts "won't come up". | Rejected. |
| D. Astro `redirects` in config | Static output writes meta-refresh HTML pages that fail `check-schema`. | Rejected; use `vercel.json`. |

## Information architecture (live after the change)

| Route | Status | Role |
|---|---|---|
| `/` | Rewritten | The compute thesis, the evidence, the replay, the honest boundary |
| `/compute` | **New** | Long form: where training compute goes and how a component-level signal changes it. Rebuilt from the AI Training market content (`markets.ts` `ai-training`) |
| `/technology` | Reframed | The research: architecture, results, where it loses, what is not established |
| `/black-box` | Light edit | The replay console (unchanged), the two-questions framing |
| `/manifesto` | **New** | Focus now (compute), why the black box matters, the wider horizon (regulated data, other sectors, other jobs), principles |
| `/faq` | Trimmed | ML-team questions first; retired entries hidden by a flag, not deleted |
| `/about` | Edited | Founder, origin, principles; status lines removed |
| `/careers`, `/contact`, `/press`, `/data`, `/insights`, `/404` | Edited | Status and investment lines removed; links repointed |
| `/product`, `/product/*`, `/sectors`, `/sectors/*`, `/invest`, `/licensing` | **Deactivated** | Underscore-renamed; redirected |

**Nav:** Technology · Open the Black Box (marked) · Compute · Manifesto · FAQ · Company ▾ (About,
Careers) · CTA "Contact". (`/data` leaves the primary bar; it stays in the footer legal bar as the
privacy notice. `/press` stays reachable from the footer only as today.)

**Footer columns:** ORMAS (Technology, Open the Black Box, Where compute goes, FAQ, Insights) ·
Company (Manifesto, About, Careers, Contact). The "RAISING NOW" band is removed. The entity line
becomes "Oxiedo · The contracting entity is named in full in any agreement". Footer thesis is
rewritten to the compute lead.

**Redirects** (`vercel.json`, permanent; specific before general):

| From | To |
|---|---|
| `/sectors/ai-training`, `/product/warning-light` | `/compute` |
| `/product`, `/product/:path*` | `/technology` |
| `/sectors`, `/sectors/:path*` | `/manifesto` |
| `/licensing` | `/faq` |
| `/invest` | `/about` |

## Page-by-page map

### Home `/` (`src/pages/index.astro`, `HeroVisual.astro`, `HeroModel.astro`)

| Current section | Action |
|---|---|
| Hero headline "AI that can see inside itself, and fix what it finds." | **Keep** (the founder's hook line). Eyebrow becomes about opening the black box. |
| Hero proof figures (+70.3, 94.6%, 383) | Keep. |
| Hero lede / problem / answer | Reword to the compute thesis: a run breaks where nobody can see, so the fix is a rerun; ORMAS names the broken part. "That record unlocks the world's most valuable data" goes. |
| Hero "Five sectors…" question list and the four cost figures ($15M, 419, 3% EU AI Act, 92% medical) | Replace with compute figures only, all already sourced on the AI Training page ($15M, 419, 20+ loss spikes, 129.3 MWh). |
| HeroModel 3D unit (seven feature chips + six capability chips) | Remove the seven feature chips and their panels; keep the unit and the capability chips. Hero checks must still pass. |
| "What replaces it" (Keep the run / No mystery / Proof, built in / It can change) | Reword to ML-team terms. |
| Hero trust strip (five sector links) | Replace with a non-sector strip (e.g. what is measured · what is next) or remove; update `test-guide-browser.mjs` accordingly. |
| THE PRODUCT + seven-feature table | Replace with "What an ML team gets": the per-component health signal, the record, read-only mode, one line around the training loop, unchanged inference cost. No feature names. |
| SEE IT (replay) | Keep. |
| THE FRONTIER (quotes) | Keep. It is exactly the black-box story. |
| THE EVIDENCE + Cohere talk + "frontier run fails at 60 percent" | Keep; move the 60-percent vignette up next to the compute figures. |
| WHAT LOCKED DATA COSTS (five-sector ledger) | Replace with "What a run you cannot see inside costs": sourced compute figures, link to `/compute`. Drop the unsourced $16,000–$24,000. |
| THE COMPARISON | Keep the frame; replace the deletion and auditor rows with compute rows (rollback scope, time-to-diagnosis). Keep "What is being compared". |
| THE CATEGORY (model-risk vendors) | Remove from home; the idea moves to the manifesto. |
| FIVE MARKETS · ONE PRODUCT | Replace with a short "Beyond compute" band: transparency is the advantage; regulated data is the horizon. Links to `/manifesto`. |
| WHY NOW (EU AI Act, SR 26-2, GDPR) | Move to the manifesto. |
| PRE-BOOKING | Keep, reworded for ML teams: evaluation starts read-only, on the team's own infrastructure. |
| New: the honest boundary | One compact block near the evidence: measured today (named two steps after damage, CIFAR) / next measurement (lead time over the loss curve, then transformer scale). |

### `/compute` (new; `src/pages/compute.astro`, data from `markets.ts` `ai-training`)

Reuses the AI Training market content almost entirely: the question, what it costs (with the five
sources), what breaks, what is used today, what ORMAS does, the four objections, who buys,
making the case, what can be shown, what we do not claim. Changes:

- No "sector" framing, no "3 of the seven features", no feature names.
- "Not a fit: runs under ~$10,000" is removed (it contradicts "every team"); the frontier-lab
  and experiment-tracker lines stay.
- "No customer references. An unusual amount of everything else." becomes "What an evaluation
  can see before any contract." and "Nobody has deployed this…" is dropped.
- "$16,000–$24,000" (unsourced) is dropped.
- "The licence is priced against that" stays as an idea but without the unsourced figure.
- Claims that read as measured lead time ("rolls back hundreds of steps instead of thousands")
  are stated as the aim, with the lead-time measurement named as next.

### `/manifesto` (new; `src/pages/manifesto.astro`)

Written in house register, about 1,200–1,800 words, assembled from existing lines where
possible:

1. **The black box.** Why a standard network cannot say which part failed (global backprop;
   from Technology and Black Box).
2. **What we are working on now, and why first.** Opening it for the people who pay for
   training; the compute cost is on someone's invoice already. Two questions (what did the model
   do to itself / what does it know): we have made progress on the first; the second is open.
3. **How far we have come.** Measured results, one paragraph, with the boundary stated.
4. **Why it matters beyond compute.** Transparency is the advantage nobody else has. The
   locked-data thesis: medicine, finance, safety-critical systems, data owned by someone else
   (from Technology "What it unlocks"). The regulatory clocks (from home "Why now"). The other
   jobs a network that accounts for itself can do, described as directions in prose, not as
   named products.
5. **What we hold ourselves to.** Publish the mechanism; watch before touching; state the limit
   before it is found (from About "How we operate").

### `/technology`

- Banner title "Transparency is the mechanism. Unlocking data is the point." → compute-first
  equivalent (e.g. "Transparency is the mechanism. Not paying twice for training is the first
  use.").
- Intro "One line covers what this technology is for…" reframed to compute; regulated data
  becomes a sentence, not the purpose.
- "WHAT IT UNLOCKS" (four bodies of data) → shortened to one paragraph pointing to
  `/manifesto`.
- "Gates four of the seven features" and similar feature references reworded.
- **Move two research disclosures from `/invest` here** so they survive its deactivation: the
  one-seed rerun where a plain reset reached 83.3% against ORMAS 78.5% (confounded by dropout;
  the claim is the detector and the record, not repair), and that resetting a dead unit is prior
  art (ReDo, Continual Backprop). **Open item:** `/invest` also reports a *negative* pilot on
  separating mislabelled data (AUROC ≈ 0.51) while `/technology` says the separation study has
  not been run. Founder to confirm which is true before either is stated.
- "See what is built on it" → `/compute`.

### `/black-box`

Replay untouched. "no deployment exists" removed from the boundary text (keep the research
boundary). "What that record is for" stays, with the ML engineer reader first.

### `/faq` (`src/data/faq.ts`, `src/pages/faq.astro`)

- Add an optional `hidden?: boolean` to entries; hidden entries are filtered out of the page,
  search index and FAQPage JSON-LD. Retired entries are hidden, not deleted.
- Lead with compute: `one-sentence` and `unlock-regulated-data` reframed (the latter moves down
  and becomes "beyond compute").
- Hide: `funding`, `no-customers` (or re-ask as "Why engage now?"), feature- and sector-specific
  entries (`seven-applications`, five-sectors, FDA PCCP, model-risk, licence-tier entries that
  depend on `/licensing`). Target 30–40 visible.
- Status edits per the audit (`not-established`, `peer-review`, `gdpr-position`, `soc2`,
  `who-are-you`, `how-much-exists`, `contact`).
- ~~Align overhead with `/black-box`: 1.35× graph, 2.16× CNN; read-only path not separately
  benchmarked.~~ SUPERSEDED 2026-12-15 (founder's call, #17): the overhead is engineering
  work in progress, not a standing property, so the figures are removed from the site
  entirely. Do not reintroduce them.
- Repoint every `link` that targets a deactivated route.
- Count in the banner ("60 questions") updated from data, not hand-typed.

### `/about`

Keep founder, origin, accountability, principles, hiring. Remove: "quietly and without much
happening", UK-registered contracting, "None of it was a customer…", "No custodian has yet
released data…", "the pre-seed is raising", investment conversations, Delaware, Dhaka,
relocation, the "Based" fact row, "Pre-deployment" stage label, "a legal person behind it".
Principle 06 "One product, not a portfolio" reframed as the focus.

### `/contact`, `functions/contact.ts`, `src/scripts/form.ts`, `GetInTouch.astro`

Remove the investment intent everywhere (form, server allow-list, required fields, reply-to,
client messages, component variant). Pre-book becomes "Pre-book an evaluation", with the
obligation question replaced by a compute one (what is being trained, on what hardware, and what
a failed run costs today). Server `REQUIRED_FIELDS` updated in lockstep. Counts ("Six ways in")
corrected. "Read by the founder" → "read by a person". The dataset-partnership line reworded.

### `/press`, `/careers`, `/data`, `/insights`, `/404`, `public/LICENCE.txt`

Apply the status audit: drop the Funding, Customers and Entity rows from press facts (or reword
Entity to "named in full in any agreement"), PR-002 note, the boilerplate's pre-seed sentence,
"No deployment exists", careers Stage and Location rows, insights "team of one" paragraph.
Repoint `/sectors` and `/product` links to `/compute`, `/manifesto`, `/technology`.
**`/data` is a privacy notice and must still identify the controller:** reword the entity row to
"the Oxiedo contracting entity, named in full in any agreement", drop the Delaware and US-presence
clauses, keep the UK GDPR rows that are legal facts. Flagged for the founder's legal review.

### Machine-readable

- `Base.astro`: ORMAS Service `url` → `/technology`, offer `url` → `/contact`; remove
  `/product` and `/sectors` page types; default description and organisation description lead
  with compute; add "Training compute efficiency" to `knowsAbout`; `/manifesto` in `ORG_PAGES`.
- `sitemap.xml.ts`, `lastmod.json`, `build-lastmod.py`: drop retired routes, add `/compute` and
  `/manifesto` (and `/press`, which is already indexable but missing).
- `llms.txt.ts`: drop the features and sectors sections and the Invest/Funding/Customers/Entity
  lines and "based in Dhaka"; add compute and manifesto; lead with the new thesis.
- `llms-full.txt.ts`: `ORDER` drops product, licensing, invest; adds compute, manifesto.
- `site-content/`: regenerate; move mirrors of deactivated pages into `site-content/_inactive/`
  so `llms-full` cannot pick them up. Update `site-content/README.md` with the new thesis and
  vocabulary rules (internal facts may stay there, marked as not for the site).
- `check.sh`: add a gate that fails if `href="/product`, `/sectors`, `/invest` or `/licensing`
  appears in `dist/`.

## Execution

Parallel agents, each in its own git worktree, with disjoint file ownership so merges are clean:

| Agent | Owns |
|---|---|
| 1 · Plumbing | Underscore renames, `vercel.json`, `Nav`, `Footer`, `Base.astro`, sitemap, lastmod (json + py), `llms*.ts`, `404`, `insights`, `check.sh`, test adjustments |
| 2 · Home | `index.astro`, `HeroVisual.astro`, `HeroModel.astro`, home rules in `components.css` |
| 3 · New pages | `compute.astro`, `manifesto.astro`, `markets.ts`, their own CSS files |
| 4 · Research pages | `technology.astro`, `black-box.astro`, `faq.ts`, `faq.astro` |
| 5 · Company pages | `about`, `careers`, `press`, `data`, `contact.astro`, `form.ts`, `functions/contact.ts`, `GetInTouch.astro`, `LICENCE.txt` |

Then integration: merge, full `npm run verify`, regenerate `site-content/`, a final copy review
against the anti-goals (grep for feature names, sector framing, status phrases, unmeasured
compute claims), commit and push.

## Decisions taken as the builder's call (founder may override)

- `/compute` as a dedicated page, and the nav label "Compute".
- Hero headline kept verbatim.
- `/data` leaves the primary nav (stays in footer).
- The redirect destinations above.
- The two invest-only research disclosures move to `/technology`.

## Open items for the founder

1. The separation pilot: negative result (on `/invest`) vs "not yet run" (on `/technology`).
2. Legal review of the `/data` controller wording once Delaware/UK specifics are removed.
