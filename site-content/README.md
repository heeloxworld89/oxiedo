# Oxiedo — site content

A plain-text mirror of every live page on **oxiedo.com**. 13 pages, ~26,500 words.

**Read this instead of the codebase.** These files carry the full text of the site with the
markup stripped: every claim, figure and source, in the same hierarchy as the URLs. Nothing here
is summarised or paraphrased.

## The thesis, in one line (since 2026-12-14)

> **We are working to open the black box of neural networks, so ML teams stop paying twice for the same training.**
>
> Always "working to open", never "opening" or "opens": the black box is not open yet (founder's rule, 2026-12-15).

The site was refocused on 2026-12-14 (design: `docs/superpowers/specs/2026-12-14-focus-compute-design.md`).
Before that it presented one product with seven named features across five regulated sectors,
with licensing tiers and an investor page. That breadth read as a research programme or a pitch.
The site now does one job. The argument runs:

1. **Every team that builds with machine learning trains models**, from LLMs to small
   domain-specific builds, and every one of them pays for compute.
2. **A run that breaks is paid for twice.** A standard network cannot say which of its parts
   failed, because every error signal reaches every parameter. The loss curve moves only after
   the damage is done, so the safe remedy is a rerun from the last checkpoint.
3. **ORMAS is how we are working to open the black box.** Bounding each component's learning path lets every component
   report its own health as it trains, so a failure is named by component, at the step it
   happened. That is measured (CIFAR): two destroyed components named two steps later.
4. **The compute saving is the aim, not yet a result.** How far ahead of the loss curve the
   signal fires decides how much is saved, and that lead-time measurement is next, then
   transformer scale. Copy must never state the saving as measured.
5. **Transparency is the advantage nobody else has**, and it points further: the same record is
   what would let a custodian of locked data (hospitals, banks, licensed corpora) allow a model to
   train on it. That is the horizon, and it lives on `/manifesto`, not in the lead.

The home page headline is unchanged: *"AI that can see inside itself, and fix what it finds."*

**Primary reader: the ML lead or ML team that owns a training run.** The budget is compute, not
governance or compliance.

## Rules that are load-bearing

- **One focus.** No feature product names (The Warning Light, The Proofreader, The Diary, The
  Separator, Certified Deletion, The Federated Node, The Update Engine) and no "seven features" or
  "five sectors" in live copy. The wider uses are described on `/manifesto` as directions, in
  prose, never as products.
- **Research honesty stays.** Every result is CIFAR-10/100; transformers are a target, not a
  result; the runs where it loses are published (adversarial −1.0 pp, weight explosion −0.9 pp,
  ResNet-18 92.3% vs 91.6%, and a one-seed rerun where a plain reset beat ORMAS, confounded by
  dropout); lead time over the loss curve is unmeasured; resetting a dead unit is prior art.
- **No company-status disclosure on the site**: nothing about revenue, customers, deployments,
  pilots, headcount, incorporation, the contracting entity's jurisdiction, location or
  relocation, and no investment or fundraising talk. Never replace a removed disclosure with
  anything implying customers, revenue, a team or an incorporated entity. Where an entity must be
  named, the wording is "the contracting entity is named in full in any agreement".
- **The founder is named** wherever it helps: Rokib Al Dhin Raadh, Founder & CEO and inventor of
  ORMAS, sole author of the preprint, DeepMath 2026 poster, Cohere Labs talk, NeurIPS 2026
  reviewer.
- **Register:** institutional third person; "we" is the company; no "you" and no "I"; enterprise
  rather than SaaS; em-dash density near the human norm; British spelling.
- **Figures:** only figures already sourced on the site. The $15M restart cost is labelled as our
  estimate wherever it appears.

## How this is generated

`python3 scripts/build-site-content.py`, run from the project root after `npm run build`. It
extracts from the **built** HTML in `dist/`, not from the source, because long-form content lives
in `src/data/*.ts` and is interpolated at build time.

Everything except this README is generated. Edit the site, rebuild, regenerate; never edit a page
mirror by hand. `/llms-full.txt` is assembled from these files in the order set in
`src/pages/llms-full.txt.ts`.

## Deactivated pages

`/product`, the seven `/product/*` feature pages, `/sectors`, the five `/sectors/*` pages,
`/invest` and `/licensing` are **deactivated, not deleted**. Their sources are underscore-prefixed
(`src/pages/_product.astro`, `_product/`, `_sectors.astro`, `_sectors/`, `_invest.astro`,
`_licensing.astro`), which keeps them out of the router; rename back to restore. Their old URLs
redirect permanently (`vercel.json`). Their last mirrors are kept in `site-content/_inactive/`,
which nothing reads. Retired FAQ entries carry `hidden: true` in `src/data/faq.ts`. `check.sh`
gate 4c fails the build if any live page links to a deactivated route.

## Conventions in these files

| In the file | Was |
|---|---|
| `#### A question?` | An accordion or FAQ item; the text under it is the answer |
| `**LABEL**` | An eyebrow — a small label above a section heading |
| `> text` | A figure caption |
| `- **Term** — value` | A definition list, usually a spec or fact table |
| `→ [/path](/path)` | The destination of a card that was a link |

## The pages

| Page | Words | What is on it |
|---|---:|---|
| [`/`](home.md) | 3,305 | The thesis: a run nobody can see inside is paid for twice. What an ML team gets, what it costs today, the replay, the evidence, the honest boundary. |
| [`/compute`](compute.md) | 2,749 | The long form: where training compute goes, what breaks, current tools, objections, who owns the run, what is not claimed. |
| [`/technology`](technology.md) | 3,516 | The architecture, 383 experiments, the results, where it loses, and what is not established. |
| [`/black-box`](black-box.md) | 2,594 | The replay console: an archived run, damaged mid-training, named two steps later. |
| [`/manifesto`](manifesto.md) | 1,811 | Why the black box, why compute first, how far the work has come, and the horizon beyond compute. |
| [`/faq`](faq.md) | 4,458 | 40 visible questions, ML-team questions first. |
| [`/about`](about.md) | 2,343 | What Oxiedo is, the founder, the origin timeline, principles, hiring. |
| [`/careers`](careers.md) | 978 | Open roles. |
| [`/contact`](contact.md) | 868 | Five routes in: pre-book an evaluation, press, data requests, falsification, anything else. |
| [`/press`](press.md) | 1,322 | Facts, figures, boilerplate and prepared releases. Not linked from the nav. |
| [`/data`](data.md) | 2,292 | Data handling and the privacy notice behind every contact form. |
| [`/insights`](insights.md) | 118 | Empty, deliberately; noindexed until a post exists. |
| [`/404`](404.md) | 115 | Not found. |
