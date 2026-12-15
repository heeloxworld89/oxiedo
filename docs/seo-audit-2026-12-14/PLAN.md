# SEO · GEO · LLM optimisation plan (2026-12-14)

Source audits are in this folder:
- `audit-technical.md` (T-xx)
- `audit-schema.md` (S-xx)
- `audit-geo.md` (G-xx)
- `audit-content.md` (C-xx)

`brief.md` holds the fixed positioning, honesty rules and house style that every fix obeys.

## Principles
1. **Honesty first.** Copy never implies a capability that has not been measured. That rule outranks any ranking benefit.
2. **One canonical definition, used verbatim** in visible copy, JSON-LD, llms files and meta descriptions:
   - **Oxiedo**: "Oxiedo is the company building ORMAS, working to open the black box of neural networks so that ML teams stop paying twice for the same training."
   - **ORMAS**: "ORMAS is Oxiedo's training infrastructure for ML teams: a neural network training architecture in which every component reports its own health as it trains, so the part that broke is named at the step it broke and a failed run is diagnosed rather than rerun."
3. **One primary search intent per URL.** This removes the cannibalisation flagged in C-04:

   | URL | Primary intent |
   |---|---|
   | / | What Oxiedo/ORMAS is; training compute wasted on failed runs |
   | /technology | How ORMAS works; evidence and limits |
   | /black-box | Neural network training replay: watching a network name its own failure |
   | /compute | The cost of failed or degraded training runs; how a diagnosis replaces a rerun |
   | /manifesto | Why the work to open the black box matters; the order of the work |
   | /faq | Direct answers |
   | /about | The company and its founder |
4. **Deactivate, don't delete.** Anything belonging to the deactivated areas (invest, licensing, sectors, product) leaves every served surface but stays in the repo.
5. **Do not spend effort where there is no evidence of effect.** No meta keywords. llms.txt is kept tidy, but its ranking effect is speculative, so passage-level fixes take priority.

## Decisions taken (defaults; flagged to the founder)
- **Integration claim (C-01).** "One line around the training loop" is scoped to a network defined under the ORMAS architecture. Attaching to an existing model is the wrapper-viability measurement, which has not been run.
- **Archive count (S1).** The FAQ is aligned to the wording used everywhere else: "383 controlled experiments; 67 archived runs reproducible from seed".
- **Held press releases (G-01).** Deactivated: they are not rendered on /press and not served in llms-full, but kept in code.
- **Invest OG cards (T-01).** Removed from `public/`. The generator entry is marked inactive and not deleted.
- **`/LICENCE.txt` (T-08).** A draft licence for the deactivated licensing area. It is moved out of `public/` into `docs/_inactive/`, and `/LICENCE.txt` 301-redirects to `/faq`.
- **/press (T-03).** Stays out of the nav, per the design decision. It gets a contextual link from /about so it is no longer orphaned.
- **Invented buyer quote on /compute (C-02).** Rendered as a labelled illustrative scenario, not a `<blockquote>`/`<cite>`.
- **Insights articles.** The infrastructure is wired, but no new articles are written in this pass. The topic outlines stay in `audit-content.md` §3.

## Workstreams (disjoint file ownership)

### W1 · Technical plumbing
Files: `vercel.json`, `public/robots.txt`, `public/og/*`, `scripts/build-og-cards.mjs`, `public/LICENCE.txt` → `docs/_inactive/`, `src/components/Logo.astro`, `src/layouts/Post.astro`, `src/pages/insights/*`, `src/pages/sitemap.xml.ts`, `src/pages/404.astro`, `check.sh`, `scripts/check-schema.mjs`.
- T-01: remove the invest OG cards.
- T-04: a text-extractable "Oxiedo" wordmark.
- T-06: `trailingSlash: false`. Verify that canonicals still match.
- T-07: insights wiring (post description, sitemap entry when posts exist, BlogPosting hook).
- T-08: licence.
- G-12: Claude-SearchBot; correct the Google-Extended and Applebot-Extended comments.
- llms*.txt headers (`X-Robots-Tag: noindex`, charset); cache headers for versioned assets.
- 404 without canonical.
- check.sh: deactivated-route gate covers `dist/llms*.txt` and `dist/og`.
- check-schema: one page node per URL, read 404.

### W2 · Structured data and entity
Files: `src/layouts/Base.astro` (head and JSON-LD), `src/layouts/Page.astro`, `src/pages/faq.astro`.
- S2: `sourceOrganization` on both papers; `affiliation` on the Person.
- S3: `disambiguatingDescription`, and WebSite `alternateName` set to "oxiedo.com". The Organization description uses the canonical definition.
- S4: FAQPage as the /faq page node.
- S5–S10:
  - DeepMath tense: presented on 30 October 2026.
  - ORMAS Service wording comes from `prebook.ts`, with `audience`.
  - TechArticle `about → #ormas` and dates.
  - "16,316 lines" phrased one way.
- S11: 404 not a canonical WebPage.
- Robots meta: `max-image-preview:large` (T P2).

### W3 · GEO surfaces (llms, press, replay)
Files: `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts`, `scripts/build-site-content.py`, `src/pages/press.astro`, `src/pages/black-box.astro`, `src/components/ReplayDemo.astro` and other `/black-box`-only components.
- G-01: held releases deactivated.
- G-02 / T-02 / T-09:
  - Loading and error strings rendered by JS only.
  - A server-rendered H1 and a one-sentence result.
  - A static transcript of the narration.
- G-03: the mirror generator inserts spaces between figures and labels and skips `[hidden]` elements.
- G-07: canonical definitions in the llms files and the /press boilerplate (no unmeasured claims).
- G-08: llms.txt skeleton (thesis first, a pre-book link, `## Optional`, paper links, the "spelled as written" disambiguation also in llms-full).
- G-10: a BibTeX block on /press.
- G-11: llms-full de-noised with absolute links.
- C-03 / C-07: /black-box title, meta and H1 for its intent; the regulatory drift trimmed toward the ML-team audience.

### W4 · Content and intent
Files: `src/pages/index.astro`, `src/components/HeroModel.astro`, `src/components/HeroVisual.astro`, `src/data/prebook.ts`, `src/pages/compute.astro`, `src/data/markets.ts` (ai-training only), `src/pages/technology.astro`, `src/pages/manifesto.astro`, `src/pages/about.astro`, `src/data/faq.ts`, `src/pages/data.astro`, `src/pages/careers.astro`, `src/pages/contact.astro`.
- C-01 (scoped integration line).
- C-02 (persona line).
- C-04 / T-10: titles, H1s and meta per the intent table. The home H1 carries the thesis. /about and /manifesto stop sharing an H1.
- T-05: meta descriptions of 150–160 characters.
- C-05: the two wrong FAQ answers.
- C-06: new FAQ entries (transformers and LLMs, loss spikes, the eight diagnoses, prior art incl. ReDo, deep supervision, "where is the paper"; TensorBoard and mechanistic-interpretability contrast per G-05 and G-06), built only from text already on the site.
- G-04: subject-first answers; no "you" in questions.
- C-09: the internal-linking table, plus section ids on /technology.
- C-11: /technology's closing call to action goes to pre-booking.
- P2: jargon defined on first use, "Public after the conference" made current, the "moat" line removed, the /data date aligned with lastmod.
- The /about → /press contextual link.

## Integration (lead)
1. Merge W1 → W2 → W3 → W4.
2. Rebuild, then regenerate `site-content` and lastmod.
3. Run the full check suite: build, check.py, check.sh, check-schema, hero/panels/overflow, nav, guide, replay engine, bundle, scoping, and tour (3 pre-existing failures).
4. Run a banned-term and honesty sweep.
5. Take screenshots of changed pages.
6. Push and post the preview.

## Founder answers (2026-12-14)
- Attach to any model: that is the aim; wrapper viability is still unmeasured. The copy now says both.
- Archive: 383 controlled experiments, 67 archived runs. Confirmed.
- Separation pilot: it was run and was negative. Now stated on /technology (where it loses, and the programme).
- Zenodo author: "Raadh, Rokib Al Dhin". BibTeX and the plain citation follow it.
- Release: "the code and full archive follow in the research release", as worded. Confirmed.
- Off-site profiles: the founder will link ORCID, Scholar, LinkedIn and GitHub to oxiedo.com; add them to sameAs once the URLs exist.

## Founder confirmations still open (as first listed)
- C-01: the exact integration story.
- S1: the archive count.
- The ReDo wording against the preprint.
- The separation-pilot contradiction.
- /data legal wording.
- Off-site profiles (ORCID, Scholar, OpenReview, LinkedIn, GitHub) linking to oxiedo.com, which off-site entity disambiguation mostly depends on.
- The YouTube upload date for VideoObject.
