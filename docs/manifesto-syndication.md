# Republishing the manifesto on the founder's personal site (raadh.me)

The manifesto has **one canonical home: https://oxiedo.com/manifesto.** The founder's personal site may carry the same text. This file explains how to do that without creating duplicate content, splitting ranking signals, or giving answer engines two sources to reconcile.

## How Google treats two copies

When the same text lives on two domains, Google picks **one** URL to index and show, and folds the other into it. If the site does not say which copy is the original, Google guesses, and it can pick the personal site. A `rel="canonical"` link on the copy tells Google the choice. Google treats it as a strong hint, not a command. It is reliably followed when:
- the two copies are substantially the same;
- the copy links back to the original.

## Recommended setup (option A): canonical to oxiedo.com

Put this in the `<head>` of the manifesto page on the personal site.

```html
<link rel="canonical" href="https://oxiedo.com/manifesto">
<meta property="og:url" content="https://oxiedo.com/manifesto">
<meta property="og:type" content="article">
<meta property="og:title" content="The Oxiedo Manifesto: working to open the black box of neural networks">
<meta property="og:image" content="https://oxiedo.com/og/home-v5.png">
<meta name="twitter:card" content="summary_large_image">
```

Put this at the top of the visible text, before the manifesto starts:

```html
<p>First published by Oxiedo at
  <a href="https://oxiedo.com/manifesto">oxiedo.com/manifesto</a>, 14 December 2026.</p>
```

Add this JSON-LD. It reuses the **same `@id`** as oxiedo.com, so both copies resolve to one work, with one author and one publisher. If the founder's own profile node on the personal site has a different `@id`, keep the author block as written here.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://oxiedo.com/manifesto#manifesto",
  "genre": "Manifesto",
  "headline": "The Oxiedo Manifesto: working to open the black box of neural networks",
  "url": "https://oxiedo.com/manifesto",
  "mainEntityOfPage": "https://oxiedo.com/manifesto",
  "datePublished": "2026-12-14",
  "author": {
    "@type": "Person",
    "@id": "https://oxiedo.com/#founder",
    "name": "Rokib Al Dhin Raadh",
    "sameAs": ["https://raadh.me", "https://orcid.org/0009-0003-1178-5296", "https://x.com/Raad_X_"]
  },
  "publisher": { "@type": "Organization", "@id": "https://oxiedo.com/#organization", "name": "Oxiedo", "url": "https://oxiedo.com" }
}
</script>
```

Rules for the copy:
1. **Keep the text the same as oxiedo.com, including every limit.** The moonshot's "First" lines and the statement-of-direction line at the top are what stop the vision being read as a claim. A shortened or reworded copy also weakens the canonical, because Google follows it most reliably between near-identical pages.
2. **Leave the personal page out of the personal site's sitemap.** A sitemap entry says "index this URL", which contradicts the canonical.
3. **Do not add `noindex` as well.** Canonical and noindex together send mixed signals. Use one or the other.
4. **When the manifesto changes on oxiedo.com, update the copy.** The oxiedo.com page is the source.

## Alternative (option B): keep the copy out of search entirely

If Google still shows the personal copy in place of oxiedo.com after a few weeks, replace the canonical with:

```html
<meta name="robots" content="noindex, follow">
```

Keep the visible "First published at oxiedo.com/manifesto" link. Option B is the most certain way to make oxiedo.com the only copy in search. The cost is that the personal page itself will not appear in results.

## A lighter option, if the full copy is not needed

The personal site can carry the opening and the moonshot headline, with a "Read the full manifesto" link to oxiedo.com. A short excerpt is not duplicate content, so no canonical is needed.

## What oxiedo.com already does (2026-12-15)

- Self-referencing canonical at `https://oxiedo.com/manifesto`.
- An `Article` node of genre "Manifesto" with `@id https://oxiedo.com/manifesto#manifesto`, the founder as author, Oxiedo as publisher, published 14 December 2026.
- A visible byline and date at the end of the page.
- `data-nosnippet` on part VI, the moonshot. Google keeps it indexed but does not quote it in a snippet or AI Overview, so ambition is never shown as a claim about today.
- In `/llms.txt`, the manifesto is listed under "Vision: direction, not current capability", next to a "What Oxiedo does not build or claim" list. In `/llms-full.txt` it comes last, behind a framing block.

## Linking the two sites (done on oxiedo.com, 2026-12-15)

`https://raadh.me` is in the founder's `sameAs` in the site-wide JSON-LD, and /about links to it with `rel="me"`. For the link to count in both directions, raadh.me should:
- link back to `https://oxiedo.com` and `https://oxiedo.com/about#founder`, ideally with `rel="me"`;
- carry a `Person` node with `"@id": "https://oxiedo.com/#founder"` (or its own @id, with `"sameAs": "https://oxiedo.com/about#founder"`), `"worksFor": {"@id": "https://oxiedo.com/#organization"}`, and the same ORCID and X links.

Two sites that name each other, with the ORCID record naming the same person, give search engines the strongest signal available that they belong to one person.
