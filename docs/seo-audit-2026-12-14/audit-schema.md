# Audit: structured data and entity identity

Scope: JSON-LD on every page in `dist/` (13 HTML files), entity disambiguation, consistency of key facts across JSON-LD, visible copy and the llms files, and the coverage of `scripts/check-schema.mjs`. Read-only. JSON-LD was extracted per page with a parser, and `node scripts/check-schema.mjs` was run. It passes: 12 pages, 95 references resolve, 10 trails match, and 11 sitemap routes match `dateModified`.

## Inventory (what is actually emitted)

Every page has one `@graph`, generated in `src/layouts/Base.astro:308-322`. The graph holds:

- `Organization #organization`
- `ImageObject #logo`
- `Person #founder`
- `ScholarlyArticle #ormas-preprint`
- `ScholarlyArticle #deepmath-2026`
- `WebSite #website`
- `Service #ormas`
- one page node (`WebPage`, `AboutPage`, `ContactPage` or `CollectionPage`)
- `BreadcrumbList`, on 10 pages

Two pages add their own nodes:

- /technology adds `TechArticle #article` (`src/pages/technology.astro:215-227`).
- /faq adds `FAQPage #faqpage` (`src/pages/faq.astro:49-60`).

The site-wide nodes are byte-identical on all 13 pages (checked by hash), so there is no drift.

The following are absent:

- `VideoObject`. This is deliberate: `src/components/TalkVideo.astro:11-12` says it is waiting for `uploadDate`.
- `DefinedTerm` and `DefinedTermSet`.
- `BlogPosting` and `Article` for insights. There are zero posts, so `dist/insights/` holds only the index, which is noindex.

Google rich-result eligibility, stated honestly:

- **BreadcrumbList** (10 pages) is the only eligible rich result.
- **Organization** (logo, sameAs) is not a rich result. It is an input to the knowledge panel and the logo.
- **TechArticle** is parsed as Article, which gives no SERP feature on its own.
- **FAQPage** gives no rich result. Google limited FAQ rich results to well-known government and health sites in August 2023. `src/pages/faq.astro:45-48` already says so correctly. The markup still matters as a clean question and answer pairing for answer engines and LLM retrieval. That benefit is plausible but unmeasured, and there is no published evidence that any answer engine weights JSON-LD FAQPage over the same visible text.
- **Speakable** is a beta feature. It applies to news content in US English on Google Assistant, so it is effectively inert here.
- **Service** has no Google rich result type.

---

## Findings

### S1. P1. The "archive" is 383 runs in one visible answer and 67 runs everywhere else

- **Evidence:**
  - `src/data/faq.ts:258` (visible on /faq, and in the FAQPage JSON-LD and in `dist/llms-full.txt:2435`) says: "the full experimental archive: 383 runs, each regenerating from seed, including the ones that failed".
  - The same page, `src/data/faq.ts:236` and `:641`, says: "383 controlled experiments across four architecture families, 67 archived runs reproducible from seed".
  - So do `src/pages/press.astro:62`, `src/pages/about.astro:92` and `:182`, and `dist/llms.txt:63`.
  - The /compute footnote, `src/pages/compute.astro:347`, says "across 383 controlled runs". That is defensible if an experiment and a run are the same thing, but it reads differently.
- **Why it matters:** an answer engine extracting "how many archived runs" from the site gets two numbers, and the 383 version sits inside the machine-readable FAQPage. Contradicting a number in one place weakens every other number on the site. For a company whose position is exact claims, that is the costliest kind of error.
- **Fix:** in `src/data/faq.ts:258`, replace "the full experimental archive: 383 runs, each regenerating from seed, including the ones that failed" with "the full experimental archive: 383 controlled experiments and 67 archived run records, each regenerating from seed, including the ones that failed". The founder should first confirm which count is the archive. In `compute.astro:347`, prefer "across 383 controlled experiments" so the noun matches the rest of the site.
- **Owner:** `src/data/faq.ts`, `src/pages/compute.astro`.

### S2. P1. Nothing in the graph ties the papers to Oxiedo, only to the founder

- **Evidence:**
  - `Base.astro:197-213`: `#ormas-preprint` has `author → #founder` and `publisher → Zenodo`.
  - `Base.astro:216-235`: `#deepmath-2026` has `author → #founder` only.
  - Neither node carries a property that points at `#organization`.
- **Why it matters:** the DOI record is the strongest third-party anchor the entity has. Search engines build a knowledge-graph entity out of corroborated relations. Today, Oxiedo reaches the paper only through two hops (Person → worksFor), which is weaker than a direct edge. schema.org `sourceOrganization` is defined as "the Organization on whose behalf the creator was working", which is an exact fit.
- **Fix:**
  - In `Base.astro`, add `sourceOrganization: { '@id': ORG_ID }` to `paperLd` and `deepmathLd`.
  - In `founderLd`, add `affiliation: { '@id': ORG_ID }` alongside `worksFor`.
  - Outside the repo, check that the Zenodo record 10.5281/zenodo.21730363 lists the creator's affiliation as "Oxiedo" and links to https://oxiedo.com in its description. Reciprocity is what makes the edge count. This could not be verified from here because Zenodo is not reachable from this session.
- **Owner:** `src/layouts/Base.astro`.

### S3. P1. The entity's only sameAs is one X account each, and there is no disambiguation property

- **Evidence:**
  - `Base.astro:123` has `sameAs: ['https://x.com/oxiedo_ai']`.
  - `Base.astro:192` has `sameAs: ['https://x.com/Raad_X_']`.
  - The Organization has no `alternateName` or `disambiguatingDescription`.
  - The only explicit disambiguation is in `dist/llms.txt:3`: "'Oxiedo' is a company name in artificial intelligence research, spelled as written; it is not a variant or misspelling of any pharmaceutical, medical or other brand". It is not in llms-full.txt (`dist/llms-full.txt:3`), not in the JSON-LD and not in visible copy.
  - No ORCID, LinkedIn, GitHub, OpenReview, Wikidata or Crunchbase URL exists anywhere in `src/`, `public/` or `site-content/`.
- **Why it matters:** the robots.txt comment describes an answer engine reading "Oxiedo" as a typo of a drug brand. For a brand-new name, spelling correction and entity resolution give way once there is (a) a resolvable entity with several independent, reciprocal profiles and (b) a consistent topical definition. One X account is a single corroboration. The on-site lever is limited: the off-site profiles do most of the work. Note that `disambiguatingDescription` is not documented as consumed by Google. It is cheap, it is valid schema.org, and other parsers (Bing, LLM crawlers that read JSON-LD) may use it. This last point is speculative.
- **Fix, on-site, in `Base.astro`:**
  - On `orgLd`, add `disambiguatingDescription: 'Oxiedo is an artificial intelligence research company that builds ORMAS, a neural network training architecture for ML teams.'`. Keep the drug-brand denial out of JSON-LD. Google's guidelines expect marked-up text to reflect page content, and the footer sentence already covers this wording.
  - On `websiteLd`, add `alternateName: 'oxiedo.com'`. Google's site-name documentation explicitly reads `WebSite.name` and `alternateName` on the homepage.
  - Copy the llms.txt "spelled as written" sentence into the llms-full header (`src/pages/llms-full.txt.ts`), so both files carry it.
- **Fix, off-site (owner: founder).** Create these profiles and append each to `sameAs` only once it links back to oxiedo.com:
  - for the founder: an ORCID iD, linked from Zenodo; an OpenReview profile, which he has as a NeurIPS 2026 reviewer (`about.astro:113`); and Google Scholar
  - for the company: a LinkedIn company page and a GitHub organisation
- A Wikidata item is the strongest single disambiguator, but notability on Wikidata needs independent references. Treat it as a later step, not a recommendation for now.
- **Owner:** `src/layouts/Base.astro`, `src/pages/llms-full.txt.ts`.

### S4. P1. /faq declares two page entities for one URL

- **Evidence:**
  - `dist/faq/index.html` carries both `WebPage https://oxiedo.com/faq#webpage` (url /faq, with breadcrumb, dateModified and publisher) and `FAQPage https://oxiedo.com/faq#faqpage` (url /faq, with mainEntity). Neither references the other.
  - `Base.astro:280-281` says: "/faq is not here: it declares its own FAQPage node". That is the cause.
- **Why it matters:** two typed page nodes with the same `url` and no relation are, to a graph consumer, two pages. The FAQPage node has no `dateModified`, `breadcrumb`, `publisher` or `inLanguage`, and the WebPage node has no questions. This is the same "two unrelated nodes" failure that `Base.astro:61-66` and `check-schema.mjs:8-10` were written against.
- **Fix:**
  - In `Base.astro`, add `'/faq': 'FAQPage'` to `PAGE_TYPES`.
  - Add a prop, for example `pageNode?: Record<string, unknown>`, that is spread into `webPageLd`.
  - In `faq.astro`, pass `pageNode={{ about: { '@id': 'https://oxiedo.com/#ormas' }, mainEntity: faqs.map(...) }}` instead of a separate `schema` node, and delete the `#faqpage` node.
  - In `check-schema.mjs:78`, add `FAQPage: 'WebPage'` to `SUBTYPES`.
  - Add a guard: at most one node whose `url` equals the canonical and whose type is WebPage or a subtype (see S12).
- **Owner:** `src/layouts/Base.astro`, `src/pages/faq.astro`, `scripts/check-schema.mjs`.

### S5. P2. The DeepMath node is stale and misuses two properties

- **Evidence:**
  - `Base.astro:224` has `creativeWorkStatus: 'Accepted for a poster presentation'`, but the poster was presented on 30 October 2026, and today is 14 December 2026.
  - `Base.astro:225` has `dateCreated: '2026-09-30'`. That is the decision date, not the date the work was created.
  - `Base.astro:221` has `url: 'https://deepmath-conference.com/'`. A CreativeWork's `url` should be the work itself; the conference homepage is not the paper.
  - `founderLd.description` (`Base.astro:188`) says "is accepted for a poster". The visible copy uses the same present tense: `index.astro:586` and `:611`, `manifesto.astro:244`, `technology.astro:40`, `about.astro:97` ("it is presented on 30 October"), and `llms.txt.ts:87`.
- **Why it matters:** a date-aware answer engine will repeat "accepted, to be presented" for an event that has passed. That understates the credential and makes the site look unmaintained.
- **Fix:**
  - In `Base.astro`, set `creativeWorkStatus: 'Presented as a poster at DeepMath 2026, 30 October 2026'`.
  - Remove `dateCreated`.
  - Change `url` to `https://oxiedo.com/technology#deepmath` (the anchor exists).
  - Put the conference in `description`, as now.
  - In the founder description, use "His paper on its stability theory was presented as a poster at DeepMath 2026."
  - The visible-copy tense changes belong to the content lane, and they should land in the same pass so JSON-LD and copy move together.
- **Owner:** `src/layouts/Base.astro`. The copy files are listed above.

### S6. P2. The ORMAS Service node describes a licence, while the site now sells pre-booking of training infrastructure

- **Evidence:**
  - `Base.astro:157` has `serviceType: 'Neural network training architecture, licensed per organisation'`.
  - `Base.astro:166-175` has an Offer with `category: 'Licence, agreed per organisation'`, `url: /contact`, and `availability: PreOrder`.
  - The visible offer comes from one source, `src/data/prebook.ts`: `href: '/contact?intent=pre-book#pre-book'`, and the sentence "ORMAS is training infrastructure for ML teams".
  - The node has no `audience`.
- **Assessment:** keeping the type as `Service` and not `SoftwareApplication` or `Product` is correct (`Base.astro:148-151`). Product or SoftwareApplication would put the node in Google's product and app validators, which require price or offers and review or rating, and the brief forbids adding those. The current node has no price and no rating, which is correct.
- **Fix:** keep the type. Import `PREBOOK` in Base.astro, then:
  - Set `description: PREBOOK.what + ' Measured at CIFAR scale; transformer scale is not yet measured.'`.
  - Set `serviceType: 'Training infrastructure for ML teams'`.
  - Add `audience: { '@type': 'Audience', audienceType: 'ML teams training neural networks, including large language models' }`.
  - Set `offers.url: SITE + PREBOOK.href`.
  - Set `offers.category: 'Pre-booking ahead of general availability, terms agreed per organisation'`.
  - This keeps the node in step with the visible CTA from one source.
- **Owner:** `src/layouts/Base.astro`.

### S7. P2. The talk has no structured data, and the missing date is a short lookup

- **Evidence:**
  - `src/components/TalkVideo.astro:11-12` says: "NO VideoObject JSON-LD: Google requires uploadDate … the date is not confirmed."
  - The talk is embedded on /, /about and /technology.
  - The title is consistent across 13 occurrences.
- **Why it matters:** since 2023, Google shows video features only when the video is the main content of the page, which is not the case here. A rich result is therefore not the prize. The prize is an extra edge, Person → talk on Cohere's channel, which is independent corroboration of the founder entity.
- **Fix:**
  - Once the upload date is read off the YouTube watch page, add `uploadDate` to `src/data/talk.ts`. YouTube is blocked from this session, so the date could not be checked here.
  - Then add one `VideoObject` node with `@id https://oxiedo.com/#talk-cohere` to the Base graph, with these properties:
    - `name: TALK.title`
    - `thumbnailUrl: SITE + TALK.thumb`
    - `uploadDate`
    - `contentUrl` omitted; `embedUrl: 'https://www.youtube-nocookie.com/embed/R75wEi3Ti-M'`
    - `url: TALK.url`
    - `creator: {'@id': FOUNDER_ID}`
    - `about: {'@id': ORMAS_ID}`
    - `publisher: { '@type': 'Organization', name: 'Cohere Labs' }`
  - Also add `subjectOf` from `founderLd` to it.
  - Keep the current rule: no date, no node.
- **Owner:** `src/data/talk.ts`, `src/layouts/Base.astro`, `src/components/TalkVideo.astro` (comment).

### S8. P2. The terms are defined only in llms.txt, with no DefinedTermSet

- **Evidence:**
  - `src/pages/llms.txt.ts:102-108` defines four terms: Structural attribution, Correction event, Bounded chain and Record.
  - None appears in the JSON-LD.
  - In visible HTML, "Structural attribution" appears on 0 pages, "Correction event" on /technology only, and "bounded chain" on /, /faq and /technology.
- **Why it matters:** this is speculative. A `DefinedTermSet` is a clean machine signal that these phrases are this site's coinages, which helps an LLM avoid merging "bounded chain" with unrelated uses. There is no documented consumer in Google. The visible-content rule matters more: marking up definitions that no page shows is a guideline breach.
- **Fix:**
  1. First, the content lane renders the four definitions visibly, as a short "Terms used precisely" list on /technology, sourced from one data module, for example `src/data/terms.ts`, which `llms.txt.ts` also reads.
  2. Then add, on /technology only, a `DefinedTermSet` with `@id https://oxiedo.com/technology#terms`. Each term is a `DefinedTerm` with `name`, `description` and `inDefinedTermSet`, and the set references `TechArticle` through `hasPart`.
  3. Skip the markup if the copy does not land.
- **Owner:** `src/pages/technology.astro`, a new `src/data/terms.ts`, `src/pages/llms.txt.ts`.

### S9. P2. TechArticle lacks dates, and topic pages do not say they are about ORMAS

- **Evidence:**
  - `technology.astro:215-227` has no `datePublished` and no `dateModified`.
  - The WebPage nodes for /technology, /compute, /black-box and /faq carry no `about`. Only `ORG_PAGES` (`Base.astro:272`) get `about → #organization`.
- **Fix:**
  - In `technology.astro`, add `dateModified` from `lastmod['/technology']` and `datePublished: '2026-08-01'`. The founder should confirm the latter. If it is not confirmed, add only `dateModified`.
  - In `Base.astro`, add `const ORMAS_PAGES = new Set(['/technology', '/compute', '/black-box', '/faq'])` and emit `about: { '@id': ORMAS_ID }` on them.
- **Why it matters:** Google lists `datePublished` and `dateModified` as recommended Article properties. The `about` edges give a crawler page-to-entity links for the product entity, the same way the org pages already have them.
- **Owner:** `src/pages/technology.astro`, `src/layouts/Base.astro`.

### S10. P2. "16,316 lines" is described two ways

- **Evidence:**
  - `src/data/faq.ts:236` and `src/pages/about.astro:92` say "16,316 lines of instrumentation".
  - `src/data/faq.ts:641` says "16,316 lines of ORMAS code across 85 files (around 37,000 including the experiment infrastructure)".
  - `about.astro:109` says "16,316 lines of code".
  - `about.astro:182` says "16,316 lines across 85 files".
- **Fix:** use "16,316 lines of ORMAS code" everywhere. "Instrumentation" suggests a monitoring add-on, which `llms.txt:29-30` explicitly says ORMAS is not.
- **Owner:** `src/data/faq.ts`, `src/pages/about.astro`.

### S11. P2. The /404 graph declares a WebPage at a canonical URL

- **Evidence:** `dist/404.html` carries `<link rel="canonical" href="https://oxiedo.com/404">` and `WebPage @id https://oxiedo.com/404#webpage`. The page is noindex.
- **Why it matters:** this is low impact, because noindex and the 404 status win. It is still a node describing a page that is not a page, served at every unknown URL.
- **Fix:** in `Base.astro`, when `indexable === false`, omit the canonical and the page node, and keep only the site-wide entity nodes.
- **Owner:** `src/layouts/Base.astro`.

### S12. P2. Gaps in what `scripts/check-schema.mjs` covers

`check-schema.mjs` covers single-block, required types, duplicate ids, reference resolution, page `@id`, trail parity and sitemap/dateModified parity. Those checks are good. It does not cover the following:

1. **It never reads `dist/404.html`.** `pages()` (line 29) collects only files named `index.html`, so the one non-index page with JSON-LD is unchecked.
2. **No check that a URL has only one page node.** That is what let S4 through. Count nodes whose type is in {WebPage, AboutPage, ContactPage, CollectionPage, FAQPage} and whose `url` is the canonical, and require exactly 1.
3. **No deactivated-route guard in the JSON-LD.** Walk every string value and fail on `https://oxiedo.com/(product|sectors|licensing|invest)`. None exists today, which I checked, but nothing stops one being added.
4. **No property checks for Google's required and recommended fields.** For example: Organization has `logo` and `url`, BreadcrumbList positions run 1..n, every ScholarlyArticle, TechArticle and VideoObject has `headline` or `name` plus `author` or `creator`, and every VideoObject has `uploadDate`. This turns the TalkVideo comment into an enforced rule.
5. **No fact-parity check between JSON-LD and llms.txt.** Assert that the founder `jobTitle`, the paper headline, the DOI and `datePublished` appear verbatim in `dist/llms.txt` and `dist/press/index.html`. These four are where drift would hurt most, and all four are consistent today.
6. **No insights coverage.** See S13. Add a rule that any route under `/insights/` carries an Article or BlogPosting with `datePublished`.

- **Owner:** `scripts/check-schema.mjs`.

### S13. P2, latent. The first insight post will ship with no article markup, no description and no sitemap entry

- **Evidence:**
  - `src/layouts/Post.astro:20` renders `<Page title={title}>` only, with no `description`, `schema` or `trail`, so the post falls back to the site default description at `Base.astro:50-52`.
  - `sitemap.xml.ts` lists `/insights` but never the posts.
  - `scripts/build-lastmod.py:31-43` has no post routes, so no `dateModified`.
- **Fix:** before the first post, do all of the following:
  - Have `Post.astro` accept `description` and pass a `BlogPosting` node:
    - `@id {canonical}#article`
    - `headline`
    - `datePublished: date.toISOString().slice(0, 10)`
    - `author: {'@id': 'https://oxiedo.com/#founder'}`
    - `publisher: {'@id': 'https://oxiedo.com/#organization'}`
    - `mainEntityOfPage: {'@id': '{canonical}#webpage'}`
    - `about: {'@id': 'https://oxiedo.com/#ormas'}`
  - Add a trail, Home › Insights › title.
  - Add post routes to the sitemap and to `build-lastmod.py`.
- **Owner:** `src/layouts/Post.astro`, `src/pages/insights/[slug].astro`, `src/pages/sitemap.xml.ts`, `scripts/build-lastmod.py`.

### S14. P2. Smaller items

- **ORMAS acronym expansion.** It is in JSON-LD (`Base.astro:156`), llms.txt and /press, but visible on no other page. Expanding it once at first use on /technology would tie the visible text to the JSON-LD `alternateName`. Owner: content lane, `src/pages/technology.astro`.
- **Speakable on /.** It targets `.hero-headline` and `.hero-subhead` (`Base.astro:302-304`), which read "AI that can see inside itself, and fix what it finds." and "Break it mid-training. It names what broke." Neither names Oxiedo or ORMAS. If it is kept, point it at `.footer-thesis`, which holds the defining sentence. The effect is unproven either way (see the inventory). Owner: `Base.astro`.
- **Organization description wording.** `Base.astro:89-90` reads "a research company founded by Rokib Al Dhin Raadh, building ORMAS…". The footer (`Footer.astro:71`) and llms.txt read "a research company building ORMAS…". Start the JSON-LD description with the exact footer sentence, then the founder clause, so one defining string repeats verbatim. Exact repetition helping extraction is likely but unproven. Owner: `Base.astro`.
- **lastmod dependency map.** It omits data modules that are reached through components: `talk.ts` and `prebook.ts` through `TalkVideo`, `GetInTouch` and `Footer` (`scripts/build-lastmod.py:31-43`). A change to those will not move `dateModified`. All dates are currently 2026-12-14, which matches the last commits, so nothing is wrong today. Owner: `scripts/build-lastmod.py`.
- **Stale comments.** Comments in `Base.astro` still say "26 pages" (lines 62, 146, 150, 232). The site has 12 live routes and /404. Cosmetic.
- **Language tag.** `inLanguage: 'en'` against `og:locale en_GB`. `en-GB` would be more precise for a British-spelling site. Trivial.

---

## Consistency check: no contradiction found (besides S1, S5 and S10)

- **Founder name and title:**
  - "Rokib Al Dhin Raadh", with "Founder & CEO" or "founder and CEO", is used identically in JSON-LD (`Base.astro:184-186`), /press (`press.astro:55`), /about, the FAQ, `llms.txt:3,18,56-57` and `llms-full.txt:1767,1948,2619`.
  - `alternateName` "Raad" matches "known as Raad" in llms.txt.
- **Preprint:**
  - The title "ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction" is identical in 19 occurrences.
  - DOI 10.5281/zenodo.21730363 appears in 57 occurrences, and Zenodo record 21730363 in 14.
  - The date is consistently 1 August 2026 or 2026-08-01, with no stray variant. "11 July 2026" is the first working version (`about.astro:85`), a different event and not a conflict.
- **DeepMath:** the title is identical in 21 occurrences. The dates (decision 30 September, conference 29–30 October, presented 30 October) are consistent.
- **Talk:** the title is identical everywhere.
- **Numbers:**
  - 383 experiments, four architecture families, +70.3 pp, 80.3%, 10.0%, and the losses (−1.0 pp, −0.9 pp, 92.3 vs 91.6) are consistent across JSON-LD, the FAQ, /press and llms.txt.
  - "Named two steps after the damage" and "diagnosed within one epoch" describe two different experiments, the step-39,491 damage and the killed layer. They are not a contradiction, but an extractor may conflate them.
- **Founded:** 2023 in JSON-LD `foundingDate`, /press, /about and llms.txt.
- **Deactivated content:** none of it leaks into JSON-LD. No URL in any graph points at /product, /sectors, /licensing or /invest. The FAQPage carries exactly the 40 visible questions, because hidden entries are filtered by `visibleFaqs()`. Licence wording does appear in the Service node and in 15 FAQ answers, but it is also visible copy on live pages (/faq, /press "Licence" fact). It is current positioning, not leakage.

## Already done well (do not redo)

- **One graph per page with stable `@id`s.** Every reference is a bare `{ '@id' }` pointer to a top-level node, so nothing is defined only inside a nested object, and the site-wide nodes are identical on every page (`Base.astro:61-78`, `:252-322`).
- **`Service` instead of `SoftwareApplication`, with no price and no rating** (`Base.astro:148-175`). This is correct and avoids product and app validator errors.
- **No Event node on the site-wide graph, and no SearchAction.** Both were removed, with correct reasoning (`Base.astro:231-240`).
- **Logo.** It is a 512×512 PNG ImageObject referenced by `logo` and `image`, and the file exists.
- **FAQPage is generated from the same array the page renders.** Hidden entries are excluded, and the comment is honest about the lost rich result.
- **`dateModified` is shared with the sitemap.** Both read `lastmod.json`, the guard enforces parity, the values match git, and the field is absent rather than guessed for /404.
- **BreadcrumbList is generated from the same `trail` as the visible banner,** and the guard enforces it.
- **The ScholarlyArticle carries the DOI as a typed `PropertyValue`.**
- **`knowsAbout` on both the Organization and the Person** gives a topical declaration.
- **Honesty in the markup:** CIFAR scale is stated, there is no aggregateRating, no legalName and no address, and the DeepMath node has no datePublished because the paper is unpublished.
