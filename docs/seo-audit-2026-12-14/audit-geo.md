# GEO / LLM-retrieval audit — oxiedo.com (build in /home/user/oxiedo/dist, 2026-12-14)

Lane: how answer engines (ChatGPT search, Perplexity, Google AI Overviews, Claude, Gemini) and LLM agents read, chunk, retrieve and quote the site.

How the mechanisms work, and how sure we are of each:
- Answer engines retrieve **passages**, meaning chunks of a few hundred tokens cut from the rendered HTML, and quote or paraphrase them. A chunk that does not name its subject ("Those tools…", "A neural network training architecture that…") gets matched to a query less often, and it gets misattributed more often. That is how dense and hybrid retrieval behave. It is not folklore.
- Most AI crawlers (GPTBot, ClaudeBot, PerplexityBot, CCBot) do not execute JavaScript, so text that only appears after JS runs is invisible to them. Googlebot does render JS.
- `llms.txt` has no committed consumer among the major engines. Google has said publicly that it does not use it. Its realistic readers are user-triggered fetchers (ChatGPT-User, Claude-User, Perplexity-User) and coding or research agents. Treat every llms.txt fix below as cheap, with a **speculative** effect on ranking. The passage-level fixes in section B affect real retrieval.
- `data-nosnippet` is a documented Google control. Text inside an element that carries it is kept out of snippets, and Google applies it to AI Overviews and AI Mode as well. Other engines do not document honouring it.

---

## P0

### G-01 · P0 · Draft press releases are served as flat text in /llms-full.txt and quotable as fact
- **Evidence**
  - dist/llms-full.txt:1998: "Oxiedo today released the full technical foundation for its training architecture, ORMAS…"
  - :2006: "Oxiedo Confirms Architecture Separates Mislabelled Data from Hard Examples Reliably"
  - :2014: "Oxiedo Reports Source-Attribution Study Result…"
  - The same text is in dist/press/index.html (src/pages/press.astro, "PREPARED RELEASES").
  - The only qualifier is a separate status line ("PR-003 · HOLD, if the source-attribution study succeeds"). A chunk boundary can easily split that line from the headline.
- **Why it matters.** A chunk holding only the headline or the lede is an assertive, entity-named, dated-sounding factual claim. That is exactly what an answer engine quotes. "Oxiedo Confirms…" states an unmeasured result as measured, which breaks the honesty rules directly. "Today released" states a release that has not happened.
- **Fix**
  1. `src/pages/llms-full.txt.ts`: strip the prepared-releases block before joining. The block runs from `**PREPARED RELEASES**` up to `**BOILERPLATE**`:
     ```ts
     .map((md) => md.replace(/\*\*PREPARED RELEASES\*\*[\s\S]*?(?=\*\*BOILERPLATE\*\*)/, '').trim())
     ```
  2. `src/pages/press.astro`: add `data-nosnippet` to the element that wraps the prepared releases, which keeps them out of Google snippets and AI Overviews.
  3. Put the status inside each headline itself, so no chunk can carry the headline without it. For example: "DRAFT, NOT ISSUED (held unless the study succeeds): Oxiedo Confirms…". The page's argument ("a company that publishes its downside release can be checked") survives this change.
- **Owner files:** src/pages/llms-full.txt.ts, src/pages/press.astro

### G-02 · P0 · The replay console's loading and failure states are the crawlable text of the replay
- **Evidence**
  - The static HTML and the mirror contain "Loading the archived run…" and "The archived run did not load. Every figure on this screen is read from a file… that file did not arrive."
  - Locations: dist/llms-full.txt:288-290, 1046-1048, 1321-1345, and site-content/black-box.md:20-40.
  - The figures themselves are injected by JS (ReplayDemo script).
  - The `<noscript>` notice ("This replay needs JavaScript…") is fine, but non-JS crawlers also read the fallback `<p>` elements, because they sit in the DOM.
- **Why it matters.** Non-rendering crawlers and the llms-full text show the flagship evidence page as an error message. That message ("did not load") is the most quotable sentence in the replay section. The run's actual outcome (named two steps after the damage, final accuracies) is not in static text on /black-box at all.
- **Fix**
  1. Render the loading and error strings from JS only, by inserting them on fetch start or failure, so they are not in static HTML.
  2. Add one static sentence, server-rendered under "What was done to the network", containing figures already published on /technology, for example: "In the archived dead-layer run, ORMAS named both destroyed stages two steps after the damage at epoch 101 and recovered to 80.3% test accuracy on CIFAR-10; the parameter-matched sealed network fell to 10.0% and stayed there." The owner must check the exact figures and the dataset against the archived run file before use.
  3. Add the error and loading classes to `DROP_CLASS` in scripts/build-site-content.py.
- **Owner files:** src/pages/black-box.astro (or the ReplayDemo component), scripts/build-site-content.py

---

## P1

### G-03 · P1 · The mirror generator glues stat figures to their labels ("94.6%kept", "80.3%Recovery")
- **Evidence**
  - dist/llms-full.txt:23: "- 94.6%kept after learning a new task, with no replay"
  - site-content/press.md:62-64: "80.3%Recovery…", "94.6%Task retention…", "58.8%Zero-shot…"
  - Cause: scripts/build-site-content.py:36. A separator is inserted only when both sides are alphanumeric, `pieces[-1][-1:].isalnum() and piece[:1].isalnum()`, so a trailing `%` never triggers one.
  - The same adjacency exists in the HTML (`<span class="press-result-v">80.3%</span><span class="press-result-d">Recovery…`). Any `textContent`-based extractor yields the same glued token.
- **Why it matters.** A glued token tokenises badly, and the number becomes harder to match to a query such as "ORMAS task retention 94.6%". It also reads as an error when quoted.
- **Fix**
  - In the script, insert the separator whenever either neighbour is a styled span or div and neither side is whitespace:
    `if pieces and (prev_was_styled or styled) and not pieces[-1][-1:].isspace() and not piece[:1].isspace():`
  - In the HTML, put a literal space or `<span class="sr-only">: </span>` between value and label spans in the press results (src/pages/press.astro), the hero proof list (src/pages/index.astro) and the /technology stat row.
- **Owner files:** scripts/build-site-content.py; src/pages/press.astro, src/pages/index.astro, src/pages/technology.astro (one-character template edits)

### G-04 · P1 · Key FAQ answers do not name their subject in the first sentence
FAQ answers are the most retrievable passages on the site. There are 40 Q&As in FAQPage schema and in `<details>`, which are in the DOM, so that part is good. But several answers open with a fragment or a pronoun, so the extracted chunk does not contain "ORMAS". Proposed first sentences follow (src/data/faq.ts). Each one only restates what the answer already says.

| Question (site-content/faq.md line) | Current opening | Proposed opening sentence |
|---|---|---|
| What is ORMAS? (:42) | "A neural network training architecture that produces a causal account…" | Use the canonical ORMAS sentence (G-07), then keep the existing text. |
| How much training compute does it save? (:34) | "That figure has not been measured, and it is not claimed." | "The training compute ORMAS saves has not yet been measured, and Oxiedo does not claim a figure." |
| How is this different from Weights & Biases, MLflow, Arize…? (:60) | "Those tools record what a training run reported about itself." | See G-05. |
| Is this interpretability? … SHAP, LIME or attention maps? (:52) | "Every one of those methods inspects a model that has already finished training." | See G-06. |
| What benchmarks were these measured on? (:108) | "CIFAR-10 and CIFAR-100." | "Every published ORMAS result was measured on CIFAR-10 and CIFAR-100; ORMAS has not yet been measured at transformer scale." |
| Where does ORMAS lose? (:122) | "In three published runs." | "ORMAS loses to its baseline in three published runs: adversarial weight injection (−1.0 pp), a 100× weight explosion (−0.9 pp) and ResNet-18 recovery (91.6% against 92.3%)." |
| What has not been established? (:130) | "Three things, and they are the outer edge…" | "Three things about ORMAS are not yet established: behaviour at frontier scale, behaviour on any regulated dataset, and behaviour in production over time. The compute saving is also unmeasured: lead time over the loss curve is the next measurement." |
| What does pre-booking mean? (:278) | "Reserving ORMAS as training infrastructure…" | "Pre-booking ORMAS reserves it as training infrastructure for an ML team's own runs, ahead of general availability, through the pre-book form at oxiedo.com/contact." |

- **Why it matters.** The question heading often lands in a different chunk from the answer, or gets dropped by the extractor. An answer passage that names ORMAS and Oxiedo can stand on its own.
- **Owner files:** src/data/faq.ts

### G-05 · P1 · TensorBoard is never mentioned, and the tracker comparison is pronoun-led
- **Evidence**
  - grep finds no "TensorBoard" anywhere in site-content/ or src/.
  - site-content/faq.md:60 names W&B, MLflow and Arize. site-content/compute.md:114 ("Experiment trackers") names W&B and MLflow.
  - Both answers open "Those tools…" or "They observe…".
- **Why it matters.** "How is ORMAS different from TensorBoard" is a likely ML-lead query. Lexical retrieval (BM25 sits in most hybrid stacks) needs the token to be present.
- **Fix**
  - Retitle the FAQ question to "How is ORMAS different from Weights & Biases, TensorBoard, MLflow or an in-house observability stack?" and open the answer with: "Weights & Biases, TensorBoard and MLflow record what a training run reports about itself: loss, gradient norms, learning rate, utilisation. ORMAS produces a quantity none of them receives, a health signal computed for every component inside the backward pass, so a failure is named by component and step. ORMAS does not replace those tools; an observability platform is the natural place to log its signal."
  - In src/pages/compute.astro, at "Experiment trackers", add "TensorBoard" to the named list.
- **Owner files:** src/data/faq.ts, src/pages/compute.astro

### G-06 · P1 · No single quotable passage contrasts ORMAS with mechanistic interpretability
- **Evidence**
  - The content exists but is scattered, and none of it pairs the two names in one sentence:
    - site-content/technology.md:76 (describes mechanistic interpretability, without ORMAS in the sentence)
    - site-content/manifesto.md:56 ("Nothing we have built closes it")
    - site-content/black-box.md:194 ("structural transparency, not semantic interpretability")
    - llms.txt "What it is NOT"
  - The FAQ question names SHAP, LIME and attention maps, not mechanistic interpretability.
- **Fix**
  - Retitle the FAQ question to "Is ORMAS interpretability? How is it different from mechanistic interpretability, SHAP or LIME?" and open with: "Mechanistic interpretability reverse-engineers what a finished network computes; SHAP and LIME approximate it from outside. ORMAS does neither: it records, during training, which component changed, by how much, at which step and from which source of data. That is structural attribution, not an account of what a component means, and ORMAS makes no claim to the second."
  - Add the same two sentences as a bullet in llms.txt under "What ORMAS is".
- **Owner files:** src/data/faq.ts, src/pages/llms.txt.ts

### G-07 · P1 · The canonical definitions of Oxiedo and ORMAS drift across the site
**Observed variants.** These are entity-description strings that engines reconcile.

Oxiedo:
- "a research company … building ORMAS" (src/pages/llms.txt.ts:24; src/layouts/Base.astro:90 Organization.description)
- "A company opening the black box … It builds ORMAS, training infrastructure…" (about.astro, "What Oxiedo is")
- "Oxiedo builds and licenses ORMAS, a training architecture that makes a neural network account for itself" (src/data/faq.ts:630)
- "Oxiedo is opening the black box…" (faq.ts:92, press.astro:225, careers). This is the thesis, not a definition.

ORMAS:
- "a neural network training architecture that names the component that broke…" (Base.astro:52, :247; llms.txt)
- "training infrastructure for ML teams: one line around the training loop…" (src/data/prebook.ts:24, rendered on /, /about, /contact, /black-box)
- "produces a causal account of its own behaviour as a physical consequence of how it learns" (faq.ts "What is ORMAS?"; press fast facts)
- "attributes what happens during training to individual components" (Base.astro ormasLd)
- press boilerplate "Full": "…enabling per-component diagnosis, bounded structural repair, audit, and accounting for the contribution of data to a trained model." This lists the unmeasured data-attribution capability as enabled. The press page's own capability cards say "The study that measures it has not yet run". This is the paragraph journalists and LLMs copy verbatim, so it is honesty-adjacent.

"Research company" in llms.txt and the Organization schema contradicts the refocused positioning ("training infrastructure for ML teams"). The README says the old breadth "read as a research programme".

**Proposed canonical sentences** (house style: third person, British spelling, no "you"):
- **Oxiedo:** "Oxiedo is the company building ORMAS, opening the black box of neural networks so that ML teams stop paying twice for the same training."
- **ORMAS:** "ORMAS is Oxiedo's training infrastructure for ML teams: a neural network training architecture in which every component reports its own health as it trains, so the part that broke is named at the step it broke and a failed run is diagnosed rather than rerun."
- Companion lines, used verbatim where a page needs them:
  - "Oxiedo was founded by Rokib Al Dhin Raadh, its Founder & CEO and the inventor of ORMAS."
  - "ORMAS stands for Orchestrated Repair and Monitoring with Architectural Self-correction."

**Where the canonical sentences should appear, verbatim:**
- src/pages/llms.txt.ts blockquote: both sentences, then the founder line and the existing not-a-misspelling sentence. Drop "a research company".
- src/pages/llms-full.txt.ts blockquote: both.
- src/layouts/Base.astro:
  - `orgLd.description`: Oxiedo sentence plus the founder clause.
  - `ormasLd.description`: ORMAS sentence plus the existing "Measured at CIFAR scale; transformer scale is not yet measured."
  - `websiteLd.description` and the default `desc`: ORMAS sentence.
- src/data/faq.ts:
  - "What does Oxiedo do, in one sentence?": Oxiedo sentence (it is nearly this already).
  - "What is ORMAS?": ORMAS sentence as the first line.
  - "Who founded Oxiedo?": replace "Oxiedo builds and licenses ORMAS, a training architecture that makes a neural network account for itself as it trains" with the ORMAS sentence.
- src/pages/about.astro "What Oxiedo is": Oxiedo sentence.
- src/pages/press.astro:
  - Fast facts "What it is": ORMAS sentence.
  - Boilerplate Short and Full: open with the Oxiedo sentence, then the ORMAS sentence.
  - In Full, replace "enabling per-component diagnosis, bounded structural repair, audit, and accounting for the contribution of data to a trained model" with "Each correction is logged, bounded and human-reviewable. Using the same record to account for the contribution of data to a trained model is a direction, not yet a measured result."
- src/data/prebook.ts:24 is close and can stay as the product-detail line. Optionally prefix it with "ORMAS is Oxiedo's training infrastructure for ML teams:" to match.

**Owner files:** src/pages/llms.txt.ts, src/pages/llms-full.txt.ts, src/layouts/Base.astro (coordinate with the schema auditor), src/data/faq.ts, src/pages/about.astro, src/pages/press.astro

### G-08 · P1 · llms.txt structure against the llms.txt proposal
- **Evidence (src/pages/llms.txt.ts)**
  - Compliant:
    - H1 "# Oxiedo" ✔
    - blockquote ✔
    - H2 sections ✔
    - "Core pages" uses `- [name](url): notes` ✔
    - no deactivated routes ✔ (grep finds none)
  - Gaps:
    1. :76 "Company" is one bullet of four `·`-joined links with no notes. That breaks the link-list format, and /careers and /contact get no description.
    2. No pre-book entry, although pre-booking is the site's only call to action. `/contact?intent=pre-book#pre-book` is absent.
    3. The blockquote leads with "research company" (G-07) and not with the thesis. The thesis arrives only in the first H2.
    4. Order: "Who founded Oxiedo" (a dense 6-line paragraph) comes before "What ORMAS is". An ML lead's first query is about ORMAS.
    5. No "differs from" lines (trackers, checkpointing, mechanistic interpretability). Those are the comparison queries an assistant fields.
    6. No `## Optional` section, which the proposal defines for skippable links (press, data, careers).
    7. Paper links appear only inline. The proposal expects key resources as link-list items.
    8. :89 "The architecture and the full archive are released on publication" is ambiguous now that the preprint is public. See G-09.
    9. :85 "80.3% recovery from mid-training structural collapse" has no dataset in the bullet. Each bullet is quoted alone, so add "(CIFAR)".
- **Fix: target skeleton**
  ```
  # Oxiedo
  > {Oxiedo canonical} {ORMAS canonical} Oxiedo was founded by Rokib Al Dhin Raadh, its Founder & CEO and the inventor of ORMAS. "Oxiedo" is … not a misspelling of any pharmaceutical … brand.
  ## The thesis            (unchanged)
  ## What ORMAS is         (unchanged + G-06 bullet + tracker line from G-05 + "Checkpointing records where to resume; ORMAS names what to fix.")
  ## Evidence, stated plainly
  ## Who founded Oxiedo    (moved down; unchanged)
  ## Core pages            (unchanged list) + 
  - [Pre-book ORMAS](https://oxiedo.com/contact?intent=pre-book#pre-book): reserve ORMAS for a team's training runs; the form asks what is being trained, on what hardware, and what a failed run costs today.
  ## Paper
  - [ORMAS preprint (Zenodo, 1 August 2026)](https://doi.org/10.5281/zenodo.21730363): sole author Rokib Al Dhin Raadh; the full method, all 383 experiments and every run where it loses.
  - [PDF](https://zenodo.org/records/21730363/files/ORMAS_preprint.pdf?download=1)
  - [Cohere Labs talk](https://www.youtube.com/watch?v=R75wEi3Ti-M): the stability theory.
  ## How to cite          (+ BibTeX, G-10)
  ## Terms this site uses precisely
  ## Optional
  - [About](…/about): the founder, the origin timeline and principles.
  - [Press](…/press): fast facts, every published figure, boilerplate.
  - [Careers](…/careers): open roles.
  - [Contact](…/contact): pre-book, press, data requests, falsification specification.
  - [Data handling](…/data): Oxiedo's own data handling and privacy notice.
  - [Full site text](…/llms-full.txt): the complete text of the main pages in one file.
  ```
- **Owner files:** src/pages/llms.txt.ts

### G-09 · P1 · "Released on publication" contradicts a public preprint
- **Evidence**
  - llms.txt:89 "The architecture and the full archive are released on publication."
  - site-content/faq.md:100 "released in full on publication"
  - press.md fast facts, and the press boilerplate "The mechanism is released under a research licence on publication"
  - Against these: technology.md:40 "Preprint · Zenodo · 1 August 2026 … The full method".
  - The source comment in src/pages/technology.astro:17-21 is also stale: it says "NOT yet public … no preprint … is named anywhere on this site". That is a comment only, but it misleads editors.
- **Why it matters.** An engine meeting both statements cannot tell which publication is meant. It will either report that the code is public, or discount both claims.
- **Fix.** Replace every instance with one sentence, with the trigger stated by the owner: "The ORMAS preprint is public. The code and the 383-run experimental archive are not yet public; they are released [on <trigger>], and until then an evaluating team receives the archive under a short agreement." Update the technology.astro header comment.
- **Owner files:** src/pages/llms.txt.ts, src/data/faq.ts, src/pages/press.astro, src/pages/technology.astro (comment)

### G-10 · P1 · No BibTeX anywhere, and the author-name parse is ambiguous
- **Evidence**
  - The BibTeX block was removed from /technology (comment at src/pages/technology.astro:5).
  - The only citation is a plain string in llms.txt:100.
  - JSON-LD has a ScholarlyArticle with a DOI, which is good.
  - "Rokib Al Dhin Raadh" is a multi-part name. Citation managers and Scholar parse "Raadh, Rokib Al Dhin" and "Al Dhin Raadh, Rokib" as different authors.
- **Why it matters.** Researchers, and the assistants they ask ("give me the BibTeX for the ORMAS paper"), copy from the first page that offers a block. A ready-made block in the page's own name, which must match Zenodo's creator field, prevents fragmented author records.
- **Fix**
  1. Check the Zenodo record's `creators` field and use the same family/given split everywhere.
  2. On /technology, under the preprint card, add a small "Cite" `<details>` holding a `<pre>`. The text stays in the DOM, so crawlers read it:
     ```
     @misc{raadh2026ormas,
       author    = {Raadh, Rokib Al Dhin},   % match Zenodo creators exactly
       title     = {{ORMAS}: Neural Architectural Transparency Enables Autonomous Self-Correction},
       year      = {2026},
       month     = aug,
       publisher = {Zenodo},
       doi       = {10.5281/zenodo.21730363},
       url       = {https://doi.org/10.5281/zenodo.21730363}
     }
     ```
  3. Append the same block to llms.txt "How to cite".
- **Not recommended:** `citation_*` (Highwire) meta on /technology. Google Scholar expects those on the page hosting the paper's full text, which is Zenodo, and Scholar already indexes Zenodo.
- **Owner files:** src/pages/technology.astro, src/pages/llms.txt.ts

### G-11 · P1 · llms-full.txt carries UI chrome and relative links
- **Evidence (dist/llms-full.txt)**
  - "[Read the page →](/technology)" ×6 (:80-140)
  - "One of the six capabilities the bounded chain makes possible." ×6
  - "Drag to turn it" (:142)
  - "⌕" and "Showing all 40 questions" (:2331-2333)
  - "Nothing matches that." (:2655)
  - "- Field: …" form labels throughout the /contact and /faq sections
  - Every link and every `**URL:**` line is root-relative (`/technology`). A model reading the plain file sees "/technology", not a citable URL.
- **Why it matters.** Boilerplate repeated six times dilutes chunk embeddings and wastes context. Relative paths cannot be cited back to the reader. The relative-link concern is partly speculative: some agents resolve paths against the fetch URL, many do not.
- **Fix**
  - In src/pages/llms-full.txt.ts, absolutise links:
    `md.replace(/\]\(\//g, \`](${SITE}/\`).replace(/\*\*URL:\*\* \`\//g, \`**URL:** \`${SITE}/\`)`
  - In scripts/build-site-content.py, add the classes for the capability-card eyebrow and footer, the drag hint, the FAQ search and empty-state, and `Field:` form controls to `DROP_CLASS` / skip logic.
- **Owner files:** src/pages/llms-full.txt.ts, scripts/build-site-content.py

### G-12 · P1 · robots.txt: missing Claude-SearchBot, and the comments misstate Google-Extended and Applebot-Extended
- **Evidence (public/robots.txt)**
  - The Anthropic block lists ClaudeBot, Claude-User and anthropic-ai, with the comment "ClaudeBot crawls, Claude-User fetches on a person's behalf". It omits **Claude-SearchBot**, which Anthropic documents alongside the other two as the agent that indexes for Claude's search.
  - :24-28 and :61 say Google-Extended "decides … whether Gemini and the grounding layer of AI Overviews may use what was fetched", and that AI Overviews is "the surface on which the company is currently being misidentified". Google's crawler documentation says Google-Extended does not affect Google Search, and AI Overviews and AI Mode are Search features governed by Googlebot plus `nosnippet`/`data-nosnippet`/`max-snippet`. The rationale is wrong: the Google-Extended group cannot influence the AI Overview misidentification.
  - :77 "Apple Intelligence and Siri summaries" is also inaccurate. Applebot-Extended controls whether Applebot-crawled content is used to train Apple's foundation models. Surfacing in Siri and Spotlight is Applebot's job.
- **Functional impact.** Today there is none, because `User-agent: *` allows everything. The comments matter because they are the stated reasoning future editors will act on.
- **Fix**
  - Add the missing group:
    ```
    User-agent: Claude-SearchBot
    Allow: /
    ```
  - Correct the comments: "Anthropic: ClaudeBot collects training data, Claude-SearchBot indexes for search results in Claude, Claude-User fetches a page a person asked about. anthropic-ai is a legacy token kept for older parsers." Also correct Google-Extended to: "Controls use in Gemini models and Gemini Apps grounding. It does not affect Google Search, AI Overviews or AI Mode; those follow Googlebot and snippet controls."
  - Optional named groups for documented agents not listed, each Allow /: `meta-externalfetcher` (Meta's user-initiated fetcher), `DuckAssistBot` (DuckDuckGo AI answers), `Google-CloudVertexBot` (Vertex AI Agent Builder crawls on site-owner request; low value here).
  - Correct as listed, no change: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, CCBot, meta-externalagent, Amazonbot, Bytespider, MistralAI-User.
  - Uncertain, so do not add without checking the vendor's own documentation: `cohere-ai`, `YouBot`, `Timpibot`, `Diffbot`, `Claude-Web` (believed retired). Bytespider is widely reported to ignore robots.txt. That report is unverified here, and it does not matter with an allow-all policy.
- **Owner files:** public/robots.txt

---

## P2

### G-13 · P2 · Hero and stat cards carry figures without unit, dataset or baseline
- **Evidence**
  - site-content/home.md hero: "+70.3 — points recovered after a layer was destroyed mid-training" (no "percentage", no dataset, no baseline)
  - "94.6% kept after learning a new task, with no replay" (no baseline 47.3%, no dataset)
  - "129.3 MWh Extra energy on a 65B run" (the model is not named in the card)
  - /technology stat row "3 — Published runs where ORMAS loses" (fine), "DeepMath" used as a stat value
- **Why it matters.** Each card is extracted as its own line. Without "on CIFAR-10" and the baseline, a quoted figure loses the honesty boundary the site insists on.
- **Fix**
  - src/pages/index.astro hero labels:
    - "percentage points recovered on CIFAR after a layer was destroyed mid-training (baseline stays at 10.0%)"
    - "of the first task kept after learning a second, with no replay (baseline 47.3%)"
  - Name the model on the 129.3 MWh card, using the source already cited in that section's source list.
- **Owner files:** src/pages/index.astro, src/data/results.ts if the labels live there

### G-14 · P2 · Pronoun-led passages on /compute and the home hero
- **Evidence**
  - site-content/compute.md:22 "This resolves to a component, at the step it happened." ORMAS is not named in the opening section at all; it first appears much later. compute.md has 7 ORMAS mentions in 2,749 words.
  - home.md "Break it mid-training. It names what broke. Two steps later, by name. Then it repairs itself."
  - manifesto.md mentions ORMAS once in 1,811 words, and it is the page llms.txt lists for "what we focus on now".
- **Fix**
  - compute.astro: "ORMAS resolves to a component, at the step it happened."
  - Home hero, keeping the rhythm: "Break an ORMAS network mid-training. It names what broke…"
  - manifesto.astro: in the first section after the H2, use "ORMAS, the training architecture Oxiedo builds" once.
- **Owner files:** src/pages/compute.astro, src/pages/index.astro, src/pages/manifesto.astro

### G-15 · P2 · No FAQ entry for "where can I read the paper"
- **Evidence.** 40 FAQ questions, none about the paper. The DOI appears only inside "Has this been independently verified?" (faq.md:116). /technology has a "Read the paper" button.
- **Fix.** Add to src/data/faq.ts under "Evidence & limits":
  - Question: "Where is the ORMAS paper?"
  - Answer: "The ORMAS preprint, 'ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction' by Rokib Al Dhin Raadh, has been public on Zenodo since 1 August 2026 at doi.org/10.5281/zenodo.21730363. The stability analysis, 'Self-Repair as a Bounded Disturbance', is accepted for a poster at DeepMath 2026 and is not yet public."
  - The FAQPage schema and the "40 questions" counters need to follow. Check whether the count is computed or hard-coded in faq.astro.
- **Owner files:** src/data/faq.ts

### G-16 · P2 · Freshness: no visible dates on the key pages, one stale "after the conference", one date that disagrees
- **Evidence**
  - The only visible date is site-content/data.md:17 "Last updated — September 2026", while src/data/lastmod.json says "/data": "2026-12-14" (and JSON-LD dateModified follows lastmod). The two disagree.
  - technology.md:36 "Presented 30 October 2026 · Public after the conference". On 14 December 2026, six weeks after the conference, the paper is still not public, and the line now reads as overdue.
  - llms.txt and llms-full.txt carry no date.
- **Why it matters.** Visible "updated" dates feed Google's date byline. For LLM engines, any freshness effect is **speculative**. The dateModified/visible mismatch on /data is the concrete issue: an engine finding two dates discounts both.
- **Fix**
  - Have /data either show the policy date from lastmod or exclude /data from the bulk lastmod bump (scripts/build-lastmod.py).
  - Change the DeepMath line to "Not yet public; linked here when DeepMath releases it."
  - Add `Last updated: ${max(lastmod)}` as the line under the H1 in both llms generators, imported from src/data/lastmod.json.
  - Optionally show a small visible "Updated 14 December 2026" on /technology, /faq and /press from the same table.
- **Owner files:** src/pages/data.astro or scripts/build-lastmod.py, src/pages/technology.astro, src/pages/llms.txt.ts, src/pages/llms-full.txt.ts

### G-17 · P2 · Site-content mirrors are not served or linked, and must not be served as-is
- **Evidence**
  - dist/ contains no .md files, and llms.txt does not link the mirrors. The proposal suggests `page.md` twins.
  - site-content/README.md holds internal editorial rules ("Rules that are load-bearing", "Copy must never state the saving as measured", the list of deactivated product names).
  - The mirrors include form "Field:" lines and the replay error text (G-02, G-11).
- **Fix (speculative value).** Only after G-02, G-03 and G-11 are fixed, optionally copy the 10 page mirrors listed in llms-full `ORDER` to `dist/<page>.md` at build and list them under "Optional" in llms.txt. Never copy README.md or `_inactive/`. Low priority: llms-full.txt already serves the same text in one file.
- **Owner files:** build script (scripts/build-site-content.py or an Astro endpoint), src/pages/llms.txt.ts

### G-18 · P2 · Guard gap: deactivated-route check does not cover the llms files
- **Evidence.** check.sh:81 greps only `--include="*.html"` for `href="/(product|sectors|invest|licensing)`. The llms files use markdown links, and the mirrors can carry `(/product…)` links. The files are clean today; nothing would catch a regression.
- **Fix.** Add to gate 4c:
  `grep -nE '(oxiedo\.com)?/(product|sectors|invest|licensing)([/)#?" ]|$)' dist/llms.txt dist/llms-full.txt`
  Also add a check that dist/llms-full.txt contains none of "Loading the archived run", "did not load" or "today released".
- **Owner files:** check.sh

### G-19 · P2 · FAQ question titles use "you" (house style)
- **Evidence.** faq.md: "Does it need to contact you to run?", "You mention an adversarial test suite…", "Do you train on our data…", "Under GDPR, are you a controller…", "You do not have SOC 2…". These are written in the reader's voice. They are also the FAQPage `name` strings that engines may quote as headings.
- **Fix (if the house style applies to reader-voice questions).** Rewrite with "Oxiedo" as the subject, for example "Does ORMAS need to contact Oxiedo to run?" or "Does Oxiedo train on customer data?". This also adds the entity name to the most-quoted strings. The owner decides whether reader voice is exempt.
- **Owner files:** src/data/faq.ts

---

## Passage answerability matrix (B)

| Question | Best current passage | Verdict |
|---|---|---|
| What is Oxiedo | llms.txt blockquote; Base.astro Organization; about "What Oxiedo is" | Present. Wording drifts ("research company"), see G-07 |
| What is ORMAS | prebook.ts block (/, /about, /contact, /black-box): "ORMAS is training infrastructure for ML teams: …" | Present and quotable. FAQ "What is ORMAS?" lacks the entity name (G-04) |
| How does ORMAS save training compute | faq "What does Oxiedo do, in one sentence?" para 2; llms.txt "The thesis" | Present and honest. The "How much…save?" answer opens without the entity name (G-04) |
| vs W&B / TensorBoard | faq.md:60, compute.md:114 | Partial. TensorBoard missing; pronoun-led (G-05) |
| vs mechanistic interpretability | technology.md:76, manifesto.md:56, black-box.md:194 | Scattered; no single passage (G-06) |
| What has it been tested on | faq.md:108 ("CIFAR-10 and CIFAR-100."); llms.txt evidence | Present, fragment-led (G-04) |
| Limits | faq "Where does ORMAS lose?", "What has not been established?"; press "What we will not claim" | Strong content, fragment-led openings (G-04) |
| How to pre-book | contact.md "Pre-book ORMAS for training runs"; faq "What does pre-booking mean?" | Present on the site; absent from llms.txt (G-08) |
| Who founded Oxiedo | faq "Who founded Oxiedo?"; about#founder; llms.txt | Strong and self-contained |
| Where to read the paper | technology preprint card; llms.txt "How to cite" | Present, no FAQ entry or BibTeX (G-10, G-15) |

---

## Already done well (do not redo)
- The llms.txt H1, blockquote and H2 structure, the "not a misspelling" disambiguation sentence, the "What it is NOT" section, "Terms this site uses precisely", the inline DOI, and the explicit candour lines: the saving is not measured, CIFAR only, the runs where it loses.
- No deactivated routes and no feature or sector names in llms.txt or llms-full.txt (checked by grep). site-content/_inactive is outside the llms-full glob.
- FAQ: all 40 Q&As are in `<details>` (present in the DOM without JS) and mirrored one-to-one in FAQPage JSON-LD.
- One `@graph` with stable `@id`s. The ScholarlyArticle carries a typed DOI. The Person node for the founder has `sameAs`. `<meta name="author">` is on every page.
- The /technology results chart has a full-data `aria-label`, so its figures are not image-only. The figures are also in text.
- A `<noscript>` fallback on the replay points to /technology.
- robots.txt is allow-all with explicit AI groups, and the reasoning is documented. Not blocking /404 in robots.txt is correct.
- The founder answer in the FAQ and on /about is self-contained and entity-named, which is the model for G-04.
