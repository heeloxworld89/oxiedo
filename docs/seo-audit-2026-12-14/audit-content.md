# Content and search-intent audit: ML leads and ML teams

Lane: content, search intent, internal linking, Insights, FAQ. Read-only review of `/home/user/oxiedo` (sources plus `dist/` and `site-content/` mirrors), 14 Dec 2026.

Conventions: P0 = broken or harmful, P1 = high value, P2 = nice to have. "Mechanism" explains why a fix affects ranking or retrieval. Anything speculative is labelled as such. All proposed copy is in house style (third person, "we" = the company, no "you", British spelling) and makes no new claims. Every figure in it already appears on the site.

---

## 0. Summary of the most important findings

| ID | P | One line |
|---|---|---|
| C-01 | P1 | The "one line around the training loop" claim conflicts with the FAQ ("defining the network under the ORMAS architecture") and with the unrun wrapper-viability measurement. This is an honesty and consistency risk on 5 surfaces. |
| C-02 | P1 | The /compute buyer section renders an invented persona line as a `<blockquote>` with `<cite>`, so answer engines can lift it as a testimonial. |
| C-03 | P1 | /black-box has no `<h1>`, and its title ("The black box is not a law of nature") matches no query. |
| C-04 | P1 | Cannibalisation: /, /manifesto, /about and /black-box all target "black box of neural networks". /about and /manifesto share an identical H1, and the /technology meta repeats the /compute H1. |
| C-05 | P1 | Two FAQ answers are technically inaccurate in ways an ML lead will notice (the SHAP/LIME/IG "second, simpler model" wording, and "every established tool inspects a model that has already finished training"). |
| C-06 | P1 | The FAQ has no transformer/LLM entry, no loss-spike entry and no ReDo entry. These are the three questions the target audience asks first, and the answers already exist elsewhere on the site. |
| C-07 | P1 | Off-thesis regulatory content on /black-box ("four different people", the "WHY THE TIMING MATTERS" dates) duplicates the manifesto and dilutes the page's ML-team intent. |
| C-08 | P1 | Insights is empty. Post infrastructure would ship every post with the sitewide default meta description, no Article schema, no sitemap entry and a legacy "The Market" category. |
| C-09 | P1 | Internal linking: no live page links to /faq in its body, apart from /insights and /data. Six identical "Read the page →" anchors on /, and /technology has only one section id. |
| C-10 | P2 | Undefined jargon on first use: bounded chain, gradient surgery vs PCGrad, ISS, ReDo, "pp", five telemetry layers. |

---

## 1. Intent map (ML leads and ML teams)

Winnability is judged for a new domain with few referring links. "Head" means generic, high-volume queries with entrenched results (forums, Stack Overflow, W&B/Neptune blogs, cloud vendors, arXiv, news). The site should not chase these. "Long tail" and "definitional" queries are realistic, as are terms the site coins itself ("per-component health signal", "bounded gradient chain").

### Cluster A: failure diagnosis (problem-aware engineer)

| # | Query | Intent | Should rank | Winnable? | Note |
|---|---|---|---|---|---|
| 1 | training run diverged | Troubleshooting | **gap** (Insight T1) | No (head; forums and docs) | Target the long-tail variants below instead. |
| 2 | loss spike debugging / why does loss spike during training | Troubleshooting | **gap** (Insight T1), then /compute#failures | Long-tail only | Honesty: ORMAS evidence is corruption-driven. Optimiser-driven transfer is open (`src/data/markets.ts:176`). Explain the problem; do not claim to detect spikes. |
| 3 | loss spikes LLM pre-training causes | Research | /compute (cites PaLM and ZClip) | Partly | Sourced material is already on the page. |
| 4 | dead neurons detection during training / dormant neurons | Troubleshooting | **gap** (Insight T3, FAQ `vs-redo`) | Yes, long tail | /technology names ReDo only in a limits bullet. |
| 5 | find which layer broke neural network training | Diagnosis | /black-box | Yes | The replay is the best answer on the site, but the page has no H1 (C-03). |
| 6 | silent degradation training run | Diagnosis | /compute#failures | Yes | Covered in "What breaks 04". |
| 7 | rollback to checkpoint vs fix / rerun from checkpoint cost | Evaluation | /compute#failures (02), /black-box objection | Yes | Two pages answer it. Make /compute canonical (C-04). |

### Cluster B: cost of failed training (budget owner)

| # | Query | Intent | Should rank | Winnable? | Note |
|---|---|---|---|---|---|
| 8 | wasted GPU hours failed training runs | Problem sizing | /compute#evidence | Moderate | Strong sourced table. Insight T2 adds the method. |
| 9 | Llama 3 training interruptions 419 | Fact lookup | Tom's Hardware/DCD will rank; /compute secondary | No (news) | Being cited is the realistic goal (answer engines). |
| 10 | cost of a failed LLM training run | Problem sizing | /compute, then Insight T2 | Long tail | The $15M must stay labelled "our estimate". |
| 11 | reduce training compute cost | Solution | none | **No, and should not target** | Head term owned by cloud vendors. The saving is not measured, so ranking here would invite an overclaim. |

### Cluster C: training observability and monitoring

| # | Query | Intent | Should rank | Winnable? | Note |
|---|---|---|---|---|---|
| 12 | neural network training observability | Category | /compute | Hard | Vendors dominate. The "resolution" framing on /compute is the differentiator. |
| 13 | per-layer gradient monitoring | Technique | /technology (L2 component conflict) | Long tail | Only one line on the page. FAQ `three-signals` (hidden) would help (§5). |
| 14 | per-component health signal neural network | Coined | /technology | **Yes, own it** | Phrase is used on /, /compute and /technology. Put it in the /technology title or meta (C-04). |
| 15 | Weights & Biases alternative for debugging training | Comparison | /faq#vs-observability | Long tail | The answer correctly says ORMAS does not replace trackers. Keep that framing. |
| 16 | lead time over loss curve / early warning training divergence | Research | /compute (boundary block) | Long tail | Insight T4. |

### Cluster D: interpretability (research-aware lead)

| # | Query | Intent | Should rank | Winnable? | Note |
|---|---|---|---|---|---|
| 17 | interpretability during training | Concept | /black-box ("two questions") | Moderate | Needs an H1 and a query-bearing title. |
| 18 | structural transparency vs interpretability | Coined | /black-box | Yes | "Structural transparency, not semantic interpretability" is at /black-box boundary. |
| 19 | mechanistic interpretability limitations | Concept | none | No (academic head) | /technology "Where the field stands" is a fair summary but will not outrank surveys. |
| 20 | SHAP vs training-time attribution | Comparison | /faq#not-interpretability | Long tail | Fix accuracy first (C-05). |
| 21 | deep supervision vs local loss | Technical objection | /black-box objection, then FAQ (gap) | Long tail | Copy exists. Add it to the FAQ (§5). |

### Cluster E: research and definitional

| # | Query | Intent | Should rank | Winnable? | Note |
|---|---|---|---|---|---|
| 22 | self-repairing neural networks | Concept | /technology | Yes, competing with the Zenodo record | Acceptable for both to rank. |
| 23 | input-to-state stability neural network training | Research | /technology#deepmath, then Insight T5 | Long tail | Currently a single line on /technology (C-10). The Cohere talk title is the exact query. |
| 24 | ORMAS neural network / ORMAS Oxiedo | Navigational | /, /technology | Must win | Disambiguation helps (FAQ `the-name`, §5). |
| 25 | Rokib Al Dhin Raadh | Navigational | /about | Must win | Already titled for it. |

Deliberately not targeted: "catastrophic forgetting without replay" (94.6% result). It is a real result but secondary to the compute thesis, and academic pages own it. Leave it on /technology and do not build a page for it.

---

## 2. Per-page review

### 2.1 Scaffold check (what it is / who it is for / how it works / limits / next step)

| Page | What | Who for | How | Limits | Next step | Verdict |
|---|---|---|---|---|---|---|
| / | Yes (hero answer) | Yes ("ML teams") | Partial ("bounded learning path", no explanation) | Yes (trust strip, "Where the research stands") | Yes (pre-book) | Complete but long. The "how" relies on the 3D unit. |
| /compute | Yes | Yes ("The person who owns the training run") | Yes (mechanism 01–04) | Yes (`#limits`) | Yes (pre-book) | Best-scaffolded page. |
| /technology | Yes | Implicit only ("Written for a reader who works in this field") | Yes | Yes (two sections) | **Weak.** The closing CTA uses the `other` variant, whose copy is regulatory-flavoured (C-11). | Missing an explicit "who for" line. |
| /black-box | Yes (stripe) | Off-target: 3 of the 4 named readers are validator, reviewer and counsel (C-07) | Yes | Yes | Three CTAs; pre-book is last | Missing H1 (C-03). |

### 2.2 Findings

**C-01 · P1 · "One line around the training loop" is not reconciled with how integration actually works**
- Evidence:
  - `src/pages/index.astro:52` and `src/pages/compute.astro:50`: "One line around the training loop. A context manager or callback, never a required base class."
  - Same phrase in `src/data/prebook.ts:24` (rendered on /, /about, /black-box and /contact) and `src/data/markets.ts:210`.
  - In contrast, `src/data/faq.ts:173-177` says "A training architecture … ORMAS determines how the network is structured", and `faq.ts:369-373` says "Defining the network under the ORMAS architecture".
  - `faq.ts:341-346` says it cannot be applied retroactively.
  - `technology.astro:49` lists "Wrapper viability: whether a model we did not train retains enough component independence for the attachment to work" as **not yet run**.
- Why it matters: answer engines quote the shortest, most concrete line, so "one line around the training loop" will be what they repeat. An ML lead reads it as "wraps any existing model", which the evidence does not support. This is an honesty-rule exposure (it implies an unmeasured capability), and it creates contradictory passages that reduce retrieval confidence.
- Fix (founder to confirm the technical truth before shipping). Scope the line everywhere it appears. Proposed copy for the card body:
  > "For a network defined under the ORMAS architecture, the training loop is wrapped in one line: a context manager or callback, never a required base class. Attaching it to a network that was not built that way is the wrapper-viability measurement, not yet run."

  Proposed copy for the short form in `prebook.ts:24`:
  > "ORMAS is training infrastructure for ML teams: a network defined under its architecture, one line around the training loop, a health signal from every component at every step …"
- Owner files: `src/data/prebook.ts`, `src/pages/index.astro` (card array near line 52), `src/pages/compute.astro:50`, `src/data/markets.ts:210`.

**C-02 · P1 · Invented persona line rendered as a citable quotation**
- Evidence: `src/pages/compute.astro:271-274` renders `<blockquote class="mk-quote"><p>{m.buyer.quote}</p><cite>{m.buyer.title}</cite></blockquote>`. The data is `src/data/markets.ts:171`: "We lost four days and we still do not know what happened at step forty thousand."
- Why it matters: `<blockquote>`/`<cite>` is the HTML contract for a quotation from a source, and extractive answer engines treat it as one. Nobody said this; it is a persona line. That conflicts with the honesty rules and the brief's "no customer statements". It also uses "we" for someone other than the company, which breaks the house definition of "we".
- Fix: replace the blockquote with a plain labelled line that is clearly a description:
  ```astro
  <p class="mk-trigger-line"><span class="mk-label">The question that starts it</span> A run lost days of compute, and nobody can say what happened at step 40,000.</p>
  ```
  Alternatively, delete the quote. The `Trigger` row above it already carries the meaning.
- Owner files: `src/pages/compute.astro` (buyer section), `src/data/markets.ts` (ai-training `buyer.quote`).

**C-03 · P1 · /black-box: no H1, and a title that matches no query**
- Evidence: `dist/black-box/index.html` contains 0 `<h1>`. The first headings are h2 "Watch the black box open." (tour) and "What was done to the network, and how to check it." The title is "The black box is not a law of nature — Oxiedo" (`src/pages/black-box.astro:170`).
- Why it matters: the title and H1 are the strongest on-page relevance signals for a page's primary topic. This is the site's best answer to "which layer broke" and "interpretability during training" (queries 5, 17, 18), yet neither element names training, a layer or a failure. Answer engines that chunk by heading get a page whose top-level topic is undefined.
- Fix:
  - Title (`black-box.astro:170`): `Replay: a neural network names the layer that broke mid-training` (65 characters including the suffix).
  - Meta: keep the current one. It is on-intent.
  - H1: promote the orientation stripe's lead (`src/components/ReplayDemo.astro:120`) to the page H1 in app mode, as `<h1 class="rp-orient-title">Two neural networks, the same data, the same damage.</h1>`. Keep "The black box is not a law of nature" as the og/social line if it is wanted. Check that the tour gate does not render a competing H1.
- Owner files: `src/pages/black-box.astro`, `src/components/ReplayDemo.astro`.

**C-04 · P1 · Keyword cannibalisation between /, /technology, /black-box, /compute (and /manifesto, /about)**
- Evidence:
  - "Black box of neural networks": the / title "open the black box …", the / eyebrow "OPENING THE BLACK BOX OF NEURAL NETWORKS", the /manifesto title and H1 "We are opening the black box of neural networks.", the /about H1 with the **identical** string (`about.astro:198`, `manifesto.astro:95`), and the /black-box title "The black box is …".
  - "Training runs fail where nobody can see": the /compute H1 "Training runs that fail where nobody can see." (`compute.astro:75`), the /compute title, and the /technology meta, which opens "Training runs fail where nobody can see, and the fix is a rerun." (`technology.astro:233`).
  - The cost table (419, $15M, 20+, 129.3 MWh plus the method) is reproduced in full on / and /compute, sentence-identical (duplicate-sentence scan of `site-content/home.md` vs `compute.md`).
- Why it matters: when several URLs on one host target the same phrasing, search engines pick one and filter the rest from that result. That makes it harder for the intended page to rank, because signals are split across URLs. For LLM retrieval, identical passages on several URLs waste chunk slots and dilute which URL gets cited.
- Fix (assign one primary intent per URL):
  | URL | Primary intent | Title (proposed) | Meta (proposed) |
  |---|---|---|---|
  | / | Brand: ORMAS, training infrastructure | keep | keep |
  | /compute | Cost and diagnosis of failed training runs | `Failed training runs: what they cost and why nobody can say where` | keep |
  | /technology | Architecture and evidence: per-component attribution | `ORMAS architecture: per-component attribution during training` | "How bounding each node's gradient chain to four operations lets a network name the component that failed. 383 CIFAR experiments, the runs where it loses, and what is not established." (≈185 characters; trim "CIFAR" if needed) |
  | /black-box | Replay: which layer broke | see C-03 | keep |
  | /manifesto | Thesis: opening the black box | keep | keep |
  | /about | Founder | keep title; change the H1 to "Founded by Rokib Al Dhin Raadh to open the black box of neural networks." | keep |

  On /, shorten the cost table to the four tiles (already present above it) plus one line, "The figures, their sources and how the $15M estimate is built are on [where training compute goes](/compute)". /compute then holds the canonical sourced table.
- Owner files: `src/pages/index.astro` (cost section ≈ lines 325–400), `src/pages/technology.astro:232-233`, `src/pages/compute.astro:71`, `src/pages/about.astro:198`, `src/pages/black-box.astro:170`.

**C-05 · P1 · Inaccurate category claims an ML lead will catch** (detailed in §5, FAQ rows `not-interpretability` and `why-engage-now`)
- Evidence: `faq.ts:156`: "Every one of those methods … build a second, simpler model of the first". This is true of LIME and KernelSHAP, but not of integrated gradients or attention maps, which the question itself names. `faq.ts:669`: "every established tool inspects a model that has already finished training". That contradicts `faq.ts:166` and /compute, both of which say experiment trackers record the run as it trains.
- Why it matters: FAQPage text is quoted verbatim by answer engines (it is in the JSON-LD, `faq.astro:50-60`). A falsifiable error in the first answers read undermines the candour positioning.
- Fix: see §5.3 for the replacement copy. Owner: `src/data/faq.ts`.

**C-07 · P1 · Regulatory audience on the ML-team replay page**
- Evidence: /black-box "The same record answers four different people" (`black-box.astro:296-320`). Three of the four are validator, reviewer and counsel. The "WHY THE TIMING MATTERS" section (`black-box.astro:392`, dates array at `:156`) covers SR 26-2, the EU AI Act and EHDS. Its last two sentences are verbatim on /manifesto ("An architecture cannot be retrofitted …").
- Why it matters: the brief puts regulated data as secondary and later. On the page most likely to be shared with ML engineers, a section of legislative dates shifts the page's topical focus toward compliance queries, which a new site cannot win and which are not the audience. It is also duplicated, so /manifesto already covers it.
- Fix: delete the "WHY THE TIMING MATTERS" section from /black-box (the manifesto's "The clocks" keeps it). Reorder "four different people" so the engineer comes first and stays the only expanded entry. Collapse the other three into one sentence:
  > "The same record is what a validator, a change-control reviewer or a data owner's counsel would ask for later; [the manifesto](/manifesto#mf-h-beyond) sets out that horizon."
- Owner files: `src/pages/black-box.astro`.

**C-11 · P1 · /technology ends on the wrong call to action**
- Evidence: `technology.astro:649` uses `<GetInTouch variant="other" heading="Evaluating the mechanism?">`. The `other` copy (`src/components/GetInTouch.astro:39-41`) reads "Describe what has to be visible inside the models … What is being trained and what has to be proven about it". The shared intro (`:57`) includes "a dataset nobody can vouch for". The primary button at `technology.astro:644` reads "Request the technical briefing" and links to bare `/contact`.
- Why it matters: this is conversion and intent alignment, not a ranking factor. An ML lead who reads the evidence page lands on regulated-data framing and a generic contact link.
- Fix: use `variant="book"` (copy: "Bring one specific training failure. That is the whole first conversation.") and point the primary button at `/contact?intent=pre-book#pre-book`. In `GetInTouch.astro:57`, replace "a dataset nobody can vouch for" with "a spike nobody could explain afterwards".
- Owner files: `src/pages/technology.astro`, `src/components/GetInTouch.astro`.

**C-12 · P2 · The headline leads with repair; the evidence page says the claim is the detector**
- Evidence: the home CTA "Watch it heal itself" (`index.astro:260`), the subhead "Then it repairs itself", and the /black-box meta "then repairs it". In contrast, /technology "WHERE IT LOSES": "The claim is the detector and the record, not the repair". FAQ `where-it-loses`: "The claim is the detector and the record, not the reset."
- Why it matters: this is a consistency issue rather than a falsehood (the +70.3 pp recovery is measured). Answer engines that combine passages may present repair as the core claim. The H1 is the founder's hook, so it stays.
- Fix: change only the CTA to "Watch it name what broke", and keep the H1. Owner: `src/pages/index.astro:260`.

**C-13 · P2 · Duplicated long passages across pages**
- Evidence (sentence-level duplicate scan over `site-content/*.md`, 23 shared sentences over 70 characters):
  - "Neural networks fail opaquely …" plus three following sentences appear verbatim in `technology.astro:309` and `manifesto.astro:130`.
  - "A training run is the most expensive thing most AI organisations own …" appears on /, /compute and /manifesto.
  - The read-only overhead paragraph is verbatim on /black-box and in FAQ `overhead`.
- Why it matters: this is a mild retrieval-dilution issue. There is no duplicate-content penalty for short shared passages, so this is not a ranking problem as such.
- Fix: keep the long form on /technology. On /manifesto, cut it to two sentences ending "… a construction problem", with a link to [/technology](/technology#architecture).
- Owner files: `src/pages/manifesto.astro`.

**C-14 · P2 · Stale and investor-register lines on /technology**
- Evidence: `technology.astro:271`: "Presented 30 October 2026 · Public after the conference". On 14 Dec 2026 that phrasing is stale, and either a link or "not yet public" is due (founder to confirm which). `technology.astro:588`: "It is the credential, and it is deliberately not the moat." "Moat" is investor vocabulary on an ML-team page.
- Fix: replace with "Presented 30 October 2026", plus the paper link once public. Replace the moat sentence with "The release is how the results are checked; what is held is described below."
- Owner files: `src/pages/technology.astro`.

**C-10 · P2 · Jargon undefined on first use**

| Term | First use (page, file) | Proposed first-use gloss |
|---|---|---|
| bounded chain | /, `src/components/HeroModel.astro:192` ("the bounded chain makes possible") | "the bounded chain (each node's own four-step learning path)" |
| pp | /technology hero stat "+70.3 pp" | "+70.3 percentage points (pp)" in the stat label |
| Input-to-State Stability | /technology architecture para | Reuse the home line: "a repair that is not a gradient step is treated as a bounded disturbance, and input-to-state stability says how much of it training can absorb and still settle" |
| PCGrad vs "gradient surgery" | /technology says PCGrad; /compute objection 02, FAQ `overhead` and /black-box say "gradient surgery" | On /technology: "resolved by PCGrad projection (gradient surgery)". Then the cost answers link the same term. |
| ReDo, Continual Backprop | /technology "What is not established" | "ReDo (ICML 2023), which resets dormant neurons" |
| five layers of telemetry | FAQ `read-only` (`faq.ts:364`) | Link to /technology#architecture, or re-surface `three-signals` (§5) |
| ablation arms | FAQ `kill-suite` (`faq.ts:305`) | "ablation arms (the same network with one mechanism removed)" |
| lead time | / trust strip "Next · lead time over the loss curve" | Acceptable. Defined on /compute; link there instead of /technology. |

Owner files: `HeroModel.astro`, `technology.astro`, `faq.ts`, `index.astro` (trust strip).

---

## 3. Insights

### 3.1 What exists

- **No posts.** `src/content/insights/` does not exist. `src/content.config.ts` defines the collection (`title`, `teaser`, `category` ∈ {The Mechanism, The Market, The Evidence, The Company}, `date`, `readTime`). The comment refers to nine post briefs in `design/06_INSIGHTS.md`, but **that file is not in the repo**, so the briefs cannot be reviewed.
- `/insights` is `noindex` while empty (`src/pages/insights/index.astro`, `indexable={posts.length > 0}`) and excluded from the sitemap (`sitemap.xml.ts:50-51`). It links to /technology, /compute and /faq. This is handled well (see §7).
- On-thesis? Nothing exists to judge. The empty-state copy is on-thesis.

### 3.2 C-08 · P1 · Post infrastructure would ship posts with weak search signals

- Evidence:
  - `src/layouts/Post.astro` passes only `title` to `Page`, with no `description`, so every post would get the sitewide default description (`Base.astro:50-52`). That means duplicate meta across posts and the home default. The `teaser` field exists in the schema and is unused for meta.
  - There is no `BlogPosting`/`Article` JSON-LD (date, author → founder entity) and no `trail` (breadcrumb).
  - `sitemap.xml.ts` lists `/insights` only, never `/insights/[slug]`. The lastmod lookup is keyed by path and would be undefined for posts.
  - The `category` enum keeps "The Market" (the sector vocabulary) and "The Company" (status-disclosure risk).
- Why it matters: posts are the site's only route to the long-tail and definitional queries in §1. Without a unique description, Article dating or sitemap entries, those pages are harder to discover and less likely to be quoted with attribution.
- Fix, to land with or before the first post:
  - `Post.astro`: accept `description` and pass `post.data.teaser`.
  - Emit `{'@type':'BlogPosting', headline, datePublished, author:{'@id':'https://oxiedo.com/about#founder'}, about:{'@id':'https://oxiedo.com/#ormas'}}` via the `schema` prop.
  - Pass `trail=[Home, Insights, title]`.
  - Sitemap: map posts to `/insights/${id}` with `lastmod = post.data.date`.
  - `content.config.ts`: change the enum to `['The Mechanism', 'The Evidence', 'Training cost']`.
  - Add each post to `llms.txt`.
- Owner files: `src/layouts/Post.astro`, `src/pages/insights/[slug].astro`, `src/content.config.ts`, `src/pages/sitemap.xml.ts`, `src/pages/llms.txt.ts`. Coordinate with the technical/schema auditor.

### 3.3 Proposed articles (evidence already on the site; no new claims)

Each is scoped so that every figure comes from /compute, /technology, /black-box or the preprint. None claims a measured saving.

**T1. "Why a loss curve cannot name the layer that failed"** (category: The Mechanism)
- Primary query: *why loss spikes are hard to debug*. Secondary: *loss spike debugging*, *find which layer broke training*.
- Angle: definitional. The aggregate signal is structurally unable to localise, which is not a tooling gap. It explains the problem honestly before mentioning ORMAS.
- Outline:
  1. What a loss curve is: an aggregate over every parameter, so it moves only after the average shifts (/compute "What breaks 01").
  2. Why gradient-norm charts and checkpoints report the same thing at the same time.
  3. Why spikes are hard to reproduce: the optimiser-state and batch hypothesis, with ZClip and PaLM sourced from /compute.
  4. The architectural reason: global backpropagation reaches every parameter, so no component is separable (/technology).
  5. What a bounded per-node chain changes, and the measured case: two components named two steps after the damage on CIFAR.
  6. Limits, stated: the evidence is corruption-driven, optimiser-driven transfer is open, and transformers are not demonstrated.
  7. Next: link to /black-box replay and /compute.

**T2. "What a failed training run costs: the published figures, and how the $15M estimate is built"** (category: Training cost)
- Primary query: *cost of failed LLM training run*. Secondary: *wasted GPU hours failed training runs*, *Llama 3 training interruptions*.
- Angle: a transparent worked estimate. Quotable for answer engines because the method is stated.
- Outline:
  1. Llama 3 405B: 419 interruptions in 54 days on 16,384 H100s, with 148 attributed to GPUs and 72 to HBM3 (sources as on /compute).
  2. The estimate, step by step: 30-minute checkpointing gives about 4,096 GPU-hours repeated per interruption, which across 419 interruptions is about 1.7M GPU-hours, priced below on-demand H100 rates, giving about $15M. Labelled "our estimate", and the run completed.
  3. PaLM 540B: 20+ spikes, each a rewind, with the mitigation of restarting about 100 steps before and skipping 200–500 batches.
  4. The 65B run: 129.3 MWh and thirty extra days.
  5. Crash versus silent degradation: which cost a monitor can address and which it cannot (/compute objection 04).
  6. What is not claimed: how much of this a component-level signal recovers depends on lead time, which is unmeasured.

**T3. "Dead units mid-training: detection, reset, and what a one-seed rerun showed"** (category: The Evidence)
- Primary query: *dead neurons detection during training*. Secondary: *ReDo dormant neurons*, *dying ReLU mid-training*.
- Angle: candid comparison with prior art. The reset is not new, and the article says where ORMAS lost.
- Outline:
  1. The failure: a layer or stage goes dead mid-run.
  2. Prior art: ReDo (ICML 2023) and Continual Backprop (Nature 2024), both with open code.
  3. The ORMAS result: +70.3 pp, 80.3% ± 1.6% vs a 10.0% baseline, and full-hierarchy collapse at 70.8% ± 2.2% (/technology).
  4. The one-seed rerun: plain reset 83.3%, ORMAS 78.5%, ReDo 77.5%. Confounded by dropout; a five-seed matched rerun has not been run.
  5. Therefore the claim is the detector and the record (component, step, diagnosis, magnitude), not the reset.
  6. ResNet-18: an uninstrumented network recovers slightly better (92.3% vs 91.6%) but says nothing about the damage.
- Risk note for the founder: ReDo itself scores dormant neurons. The article must state the distinction exactly as the preprint does and invent no new comparison.

**T4. "Lead time: the one measurement that decides the compute saving"** (category: The Mechanism)
- Primary query: *early warning training divergence*. Secondary: *lead time over loss curve*.
- Angle: a measurement design published before the result. It states the design, not the prediction, unless the founder chooses to publish the written prediction.
- Outline:
  1. Definition, quoted from /technology "Monitoring lead time".
  2. Why lead time and not detection is what converts to compute (rollback sized by harmful steps rather than checkpoint interval).
  3. Cost: 8.4 GPU-hours, not yet run.
  4. The other three measurements and their costs (archive analysis on 67 records at zero GPU, wrapper viability at about 1 GPU-day, the separation study at about 20 GPU-hours).
  5. What a negative result would mean: it narrows the programme rather than ending it.
  6. Commit to publishing the result, including if negative, in Insights.

**T5. "When the update is not a gradient: input-to-state stability for self-repairing training"** (category: The Mechanism)
- Primary query: *input-to-state stability neural network training*. Secondary: *self-repairing neural networks*.
- Angle: a plain-language companion to the Cohere Labs talk and the DeepMath poster.
- Outline:
  1. The problem: corrections that are not gradient steps could destabilise training.
  2. Treating a repair as a bounded disturbance, and what ISS guarantees (home Cohere section).
  3. Mean-centring and per-component ceilings (/technology).
  4. The testable prediction and what was observed: corrections fell from 4.2 to 0.05 per epoch, consistent with the bound (abstract).
  5. Limits: local strong convexity is an assumption, and the results are at CIFAR scale.
  6. Links: the YouTube talk, the preprint DOI and /technology#deepmath.

Publish order: T2, then T1, T3, T5. T4 is best published just before the lead-time run, which gives it a natural follow-up post.

---

## 4. Internal linking plan

Current in-body link matrix (from `dist/`, `<main>` only):
- /technology receives 15 links from /, but only 2 from /black-box and 2 from /compute.
- /faq receives **no** body links from /, /technology, /black-box, /compute or /manifesto.
- /black-box has no link to /compute.
- /technology has only one section id (`#deepmath`), so deep links cannot target "where it loses" or "not established".
- The six HeroModel panels all use the anchor "Read the page →" to /technology (`HeroModel.astro:315`).

Prerequisite (P1): add section ids on /technology: `#architecture` (≈ line 372), `#results` (≈ 430), `#programme` (≈ 528), `#measurements` (≈ 557), `#where-it-loses` (≈ 598), `#not-established` (≈ 618). FAQ answers already have ids (`faq.astro`, `<details id={f.id}>`), and the hash opens them (`faq.astro:252-262`), so deep links to FAQ answers work today.

| From | To | Anchor text (house style) | Where |
|---|---|---|---|
| / HeroModel DETECT | /technology#architecture | How a component reports its own health | `HeroModel.astro` panel `href`/label |
| / HeroModel REPAIR | /technology#results | The recovery result and its conditions | same |
| / HeroModel ISOLATE, SUPPRESS | /technology#programme | What the next result has to show | same |
| / HeroModel ACCOUNT, PROTECT | /technology#architecture | The record and the read-only mode | same |
| / trust strip "Next · lead time" | /compute#cp-boundary-title | (keep text) | `index.astro` trust list; currently /technology |
| / evidence block | /technology#where-it-loses | every run where it loses | `index.astro` evidence paragraph |
| / "WHAT AN ML TEAM GETS" 05 (overhead) | /faq#overhead | what the instrumentation costs in compute | `index.astro` card 05 |
| /compute objections 03 (transformer) | /faq#transformers (new, §5) | where transformer scale stands | `markets.ts` objection 03 |
| /compute "What breaks 02" | /black-box | a destroyed component named two steps later | `markets.ts` failures |
| /compute limits | /technology#not-established | what is not established | `compute.astro` limits section |
| /compute footer | /faq | The questions an ML team asks first | `compute.astro` bottom CTA row |
| /technology "WHERE IT LOSES" | /black-box?scenario=adversarial | replay the run where it loses | `technology.astro` ≈ 600 (slug verified: `ReplayDemo.astro:77`, read via `?scenario=` at `:1470`) |
| /technology de-risk 02 | /compute#cp-boundary-title | what lead time decides | `technology.astro` measurements array (line 48) |
| /technology "What is not established" | /faq#compute-saving | how much compute it saves, and why that is unmeasured | `technology.astro` ≈ 630 |
| /black-box objection "What does the instrumentation cost" | /faq#overhead | (inline) the full overhead answer | `black-box.astro` objections |
| /black-box "THREE WAYS ON" | /compute | what a failed run costs | add before the pre-book card |
| /manifesto II | /compute#evidence | the figures large runs publish about themselves | `manifesto.astro` ≈ 171 |
| /manifesto I | /technology#architecture | the bounded chain, in full | replaces the duplicated paragraph (C-13) |
| /faq `compute-saving` link | /compute#cp-boundary-title | What is measured, and what is next | `faq.ts:106` (currently /technology) |
| /faq `where-it-loses` | /technology#where-it-loses | The runs where it loses | add `link` at `faq.ts:262` |
| /faq `not-established` | /technology#not-established | (change href only) | `faq.ts:280` |
| /about founder | /technology#deepmath | the DeepMath 2026 poster | `about.astro` |
| Insights posts (future) | /compute, /technology#…, /black-box | descriptive, per §3.3 outlines | post bodies |

Avoid: more links from / to /technology (15 is already plenty), and adding /manifesto links on /compute (it would pull the ML page toward the horizon).

---

## 5. FAQ (`src/data/faq.ts`)

### 5.1 Are the visible entries the right ones?

There are 40 visible entries: product 9, evidence 8, deploy 7, data 6, commercial 5, company 5.
- Good: `one-sentence`, `compute-saving`, `what-is-ormas`, `vs-observability`, `overhead`, `read-only`, `where-it-loses`, `not-established`, `benchmarks`, `existing-models`, `frameworks`. These are the questions an ML lead asks, and they are answered candidly.
- Missing for this audience (the answers already exist on other pages): transformers/LLMs, loss spikes, the eight diagnoses, ReDo/prior art, deep supervision. See §5.4.
- Over-weighted for this audience: the data and commercial blocks (11 entries) carry procurement and GDPR detail (`gdpr-position`, `soc2`, `what-you-receive` with Article 28). They are not wrong, but they sit ahead of nothing the ML lead needs. Category order is already "what, evidence, running, data …", which is fine. No change to visibility is proposed.
- The page heading "40 questions, answered without hedging." and the meta's "the uncomfortable ones, answered without hedging" are self-praise and mildly hype in register. P2: use "40 questions an ML team asks about ORMAS." instead.

### 5.2 Self-containment problems in visible answers

| id (line) | Problem | Fix |
|---|---|---|
| `benchmarks` (`:249`) | Ends "Closing that gap is what a dataset partnership is for, and the careers page sets out what one involves." This is a non sequitur for an ML lead and points at regulated data. | Replace with: "The next measurements are lead time over the loss curve, then transformer scale, each with its prediction written down before it runs." |
| `not-established` (`:276`) | Lists "frontier scale, regulated dataset, production" but **omits transformers**, the most-asked limit. | Change the first sentence to: "Four things … behaviour on transformer architectures, at frontier scale, on any regulated dataset, and in production over time." |
| `evidence-base` (`:236`), `how-much-exists` (`:640`), `free-scope` | "released in full on publication" and "follows the release", while the preprint has been published since 1 Aug 2026. Readers and LLMs will conflate the paper with the code release. | Use one defined term everywhere: "the research release (the code and full experimental archive; the preprint is already public)". |
| `existing-models` (`:346`) | "a trained checkpoint can be examined and reported on" is undefined, and it sits uneasily with the unrun wrapper-viability measurement. | Founder to confirm. Otherwise: "What applies to an existing model is a scoped assessment of a checkpoint, agreed per evaluation; attaching the health signal to a network not built under ORMAS is the wrapper-viability measurement, not yet run." |
| `second-model` (`:207`) | "the question an auditor eventually asks, which is what validates the validator". Auditor framing, and not self-contained. | "This matters to an engineer for a plain reason: a diagnosis produced by a second model can itself be wrong, and nothing bounds by how much." |
| `who-are-you` (`:627-632`) | Four paragraphs that repeat the founder's name and role twice and the licence framing once. Long for a quotable answer. | Keep paragraph 1 and paragraph 4 and drop 2–3 (the /about link carries the rest). |
| `read-only` (`:364`) | "full five layers of telemetry" is undefined here. | Add `link: { href: '/technology#architecture', label: 'The five telemetry layers' }`, or re-surface `three-signals`. |
| Questions using "you": `kill-suite`, `phone-home`, `what-you-receive`, `train-on-our-data`, `copy-the-mechanism` | The house style says never "you". The questions are in the reader's voice, so this is P2. | e.g. "Does it contact Oxiedo to run? Licence checks, telemetry, updates?", "What data does Oxiedo receive?", "Is there an adversarial test suite the earlier version failed?" |

### 5.3 Accuracy fixes (C-05)

`not-interpretability`, paragraph 1 (`:156`). Replace with:
> "Each of those methods is applied to a model that has already finished training, and each explains individual predictions: LIME and SHAP by sampling or fitting around an input, integrated gradients by accumulating gradients along a path from a baseline, attention maps by reading the model's own attention weights. They answer that question well. They disagree with one another on the same input, and none of them was built to observe a network while it trains."

Paragraph 3: "an opinion can neither tell an engineer which component to fix nor be entered as evidence" becomes "an estimate made afterwards cannot tell an engineer which component failed, at which step, while the run is still recoverable."

`why-engage-now`, paragraph 1 (`:669`). Replace the first sentence with:
> "Because the tools in place today either watch the run from outside the model, as loss dashboards and experiment trackers do, or inspect the model after training has finished, as attribution methods do. ORMAS produces the record from inside the model as it trains."

### 5.4 New entries proposed (copy drawn only from existing pages)

```ts
{ id: 'transformers', cat: 'evidence',
  q: 'Has ORMAS been run on a transformer or a large language model?',
  a: [
    'No. Every published result is on fully-connected, convolutional and residual networks trained on CIFAR-10 or CIFAR-100. Transformers are a stated generalisation target, not a demonstrated result, and no large language model has been trained under ORMAS.',
    'The two halves of a transformer port differ in cost. The monitoring half is a local readout on intermediate activations, already demonstrated on a non-graph backbone. The correction half is the expensive one, and read-only monitoring does not need it. Lead time over the loss curve is measured first; transformer scale follows, with its prediction written down before the run.',
  ],
  link: { href: '/technology#not-established', label: 'What is not established' } },

{ id: 'loss-spikes', cat: 'evidence',
  q: 'Does it detect loss spikes and divergence in LLM pre-training?',
  a: [
    'Not demonstrated. The evidence for the per-component health signal comes from corruption-driven failure on CIFAR: components destroyed mid-run, label noise and weight perturbation. Loss spikes in large pre-training runs are hypothesised to arise from interactions between the optimiser state and specific batches, and whether the signal transfers to that kind of instability is an open question.',
    'What is measured is narrower: two components destroyed mid-run were both named two steps after the damage. How far ahead of a visible move in the loss curve the signal fires is the next measurement.',
  ],
  link: { href: '/compute#limits', label: 'The boundaries of the claim' } },

{ id: 'diagnoses', cat: 'product',
  q: 'Which failures does it name?',
  a: [
    'Eight conditions. A component can go dead, oscillate, saturate, stagnate, explode, lose confidence, lose gradient, or fail in a way the other seven do not classify. Each has a name, a trigger condition and a declared ceiling on how much may be changed in response, stated as a fraction of that component’s own weight.',
    'Each alarm is written as a record: component, diagnosis, step and magnitude. In read-only mode the diagnosis is written and nothing is corrected.',
  ],
  link: { href: '/black-box', label: 'The record, replayed from an archived run' } },

{ id: 'vs-redo', cat: 'evidence',
  q: 'How is this different from resetting dead neurons, as ReDo does?',
  a: [
    'Resetting a dead unit is prior art: ReDo (ICML 2023) and Continual Backprop (Nature 2024) both do it, and the code for both is open. Oxiedo does not claim the reset.',
    'The claim is the detector and the record. On a one-seed rerun of the headline lesion, a plain reset reached 83.3%, ORMAS 78.5% and ReDo 77.5%. ORMAS carries dropout and the plain reset does not, so the comparison is confounded until a five-seed rerun with matched dropout is run.',
  ],
  link: { href: '/technology#where-it-loses', label: 'Where it loses' } },

{ id: 'deep-supervision', cat: 'product',
  q: 'Is this deep supervision with extra steps?',
  a: [ /* move verbatim from /black-box objection 2 (black-box.astro objections array) */ ] },
```
The founder should confirm the `vs-redo` wording against the preprint's own comparison before it ships (see the T3 risk note).

### 5.5 Hidden entries: what to re-surface

| id | Re-surface? | Reason |
|---|---|---|
| `three-signals` (`:190-199`) | **Yes** | A purely technical definition that ML leads ask about. It defines the "five telemetry layers" that `read-only` refers to. No sector or licensing content. Change the link to `/technology#architecture`. |
| `the-name` (`:694-700`) | **Yes, reworded** | Entity disambiguation (ORMAS vs Oxiedo) helps answer engines resolve the brand. Reword so it no longer leans on licensing: "ORMAS is the training architecture. Oxiedo is the company that builds it." Drop the contract sentence. |
| `security-posture` | No | Framed entirely around "a deployment licence"; it would reintroduce the licensing model. |
| `roadmap-dependency` | No | "What is licensed today …": licensing. |
| `records-after-contract`, `escrow`, `licence-model`, `academic-use` | **Never** | Licensing. |
| `is-this-a-data-product`, `seven-*`, `why-five-sectors` | **Never** | Product and sector model. |
| `makes-us-compliant`, `eu-ai-act`, `iso-42001`, `nist-ai-rmf`, `hipaa`, `fda-pccp`, `model-risk`, `regulator-accept` | **Never** | Sector and regulatory. |
| `funding`, `no-customers` | **Never** | Invest and company status. |

---

## 6. Owner-file split (so fixes do not collide)

- `src/data/faq.ts`: §5 in full, plus C-05.
- `src/pages/index.astro`, `src/components/HeroModel.astro`, `src/data/prebook.ts`: C-01 (shared with compute), C-04 (cost table trim), C-12, linking rows for /.
- `src/pages/compute.astro`, `src/data/markets.ts` (`ai-training` only; the deactivated sector template reads the same object): C-01, C-02, C-04 title, linking rows for /compute.
- `src/pages/technology.astro`, `src/components/GetInTouch.astro`: C-04 title/meta, C-10, C-11, C-14, section ids.
- `src/pages/black-box.astro`, `src/components/ReplayDemo.astro`: C-03, C-07.
- `src/pages/manifesto.astro`, `src/pages/about.astro`: C-04 (about H1), C-13.
- `src/layouts/Post.astro`, `src/pages/insights/*`, `src/content.config.ts`, `src/pages/sitemap.xml.ts`, `src/pages/llms.txt.ts`: C-08 (coordinate with the technical auditor).
- After any copy change: regenerate `site-content/` via `scripts/build-site-content.py`, because `llms-full.txt` is built from it.

Related observation for the technical/LLM auditor (outside my lane): `llms-full.txt` contains the hidden replay failure state ("The archived run did not load. … that file did not arrive.") three times (`dist/llms-full.txt:290, 1048, 1345`). The HTML block is `hidden`, but the markdown mirror is not. An LLM reading the file can conclude that the demo is broken. `scripts/build-site-content.py` should skip `[hidden]` elements.

---

## 7. Already done well (do not redo)

- The honesty scaffolding is consistent and quotable. The sentence "measured: named two steps after the damage on CIFAR; next: lead time; then: transformer scale" appears on /, /compute, /technology and the FAQ, and the compute saving is stated as an aim everywhere checked.
- The "where it loses" content is published on /technology, /black-box, /manifesto and the FAQ, including the confounded plain-reset rerun.
- The /compute structure (question → cost with five external sources → what breaks → incumbents → mechanism → objections → limits) is the strongest page for the target audience. Keep its structure.
- The FAQ is a single data source rendering the page, the search index and the FAQPage JSON-LD, so they cannot drift. Hidden entries are excluded from all three. Answers have stable ids, and hash-open works.
- `/insights` is noindexed and left out of the sitemap while it is empty, and both restore automatically when a post exists. The empty state routes readers to real pages.
- External figures are sourced inline, and the $15M is labelled "our estimate" with its method. That is a good pattern for citation by answer engines.
- The home meta (139 characters) and /compute meta (156 characters) are on-intent and well sized.
