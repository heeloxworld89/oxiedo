#!/usr/bin/env bash
# Run after every block. Thirty seconds. Catches the two failures that compound.
set -uo pipefail
cd "$(dirname "$0")"
FAIL=0

echo "── 1 · HARDCODED VALUES OUTSIDE tokens.css  (Law 2) ─────────────────"
# REPAIRED 2026-12-14. The comment filter never worked: `grep -n` prefixes every line with
# "file:line:", so `^\s*//` could not match and every colour named in a comment was a failure.
# Comments are now removed before matching. Pure black and white inside
# color-mix() are a mixing direction, not a palette value. The files and rules allowed below
# carry their own scoped palettes, each validated and documented where it is declared:
#   ReplayDemo.astro, DemoTour.astro  the dark console plate, scoped to the component
#   src/scripts/replay/                fallbacks for CSS custom properties read at runtime
#   HeroVisual.astro, HeroModel.astro  the hero's rendered surfaces
#   Base.astro theme-color             a <meta> value, which cannot reference a token
#   .tech-key / .tech-bar              the /technology chart pair, validated against the cream
# Block comments are blanked (newlines kept, so line numbers stay true) before matching.
HITS=$(find src -type f \( -name "*.astro" -o -name "*.css" -o -name "*.ts" -o -name "*.mjs" -o -name "*.js" \) \
         ! -path "src/styles/tokens.css" -print0 2>/dev/null \
       | xargs -0 perl -0777 -ne '
           s{/\*.*?\*/}{ my $c = $&; $c =~ tr/\n//cd; $c }gse;
           my $n = 0;
           for my $l (split /\n/, $_, -1) { $n++;
             next if $l =~ m{^\s*//};
             print "$ARGV:$n:$l\n" if $l =~ /#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b/;
           }' \
       | grep -vE "color-mix\(.*#(000|fff|FFF)\b" \
       | grep -vE "^src/components/(ReplayDemo|DemoTour|HeroVisual|HeroModel)\.astro:" \
       | grep -vE "^src/scripts/replay/" \
       | grep -vE "^src/layouts/Base\.astro:[0-9]+:.*name=\"theme-color\"" \
       | grep -vE "^src/styles/components\.css:[0-9]+:\.tech-(key|bar)--" || true)
if [ -n "$HITS" ]; then echo "$HITS"; FAIL=1; else echo "  clean"; fi

echo
echo "── 2 · GATED COPY IN BUILT OUTPUT  (Law 7) ──────────────────────────"
if [ -d dist ]; then
  HITS=$(grep -rniE "before the global loss|before the loss curve moves|regulator.ready|submission.grade|certified deletion is available|in use with a design partner|state of the art" dist/ || true)
  if [ -n "$HITS" ]; then echo "$HITS"; FAIL=1; else echo "  clean"; fi
else echo "  no dist/ yet — run after a build"; fi

echo
echo "── 3 · THIRD-PARTY REQUESTS  (01_STACK) ─────────────────────────────"
# RESOURCE LOADS ONLY, since 2026-12-14. The gate used to flag every absolute URL in the output,
# so it failed on intentional outbound links (the DOI, Zenodo, the Cohere talk, X, DeepMath and
# the cited sources behind every figure). A link a reader chooses to follow is not a request the
# page makes. What this gate exists to stop is the page itself fetching from a third party: a
# src=, a <link href=> (stylesheet, font, preconnect), a CSS url() or @import. The click-to-load
# YouTube facade is allowed: it is permitted by the CSP frame-src and only loads on request.
if [ -d dist ]; then
  HITS=$(grep -rnoE '(src|srcset|poster|data)=["'"'"']https?://[^"'"'"']*|<link[^>]*href=["'"'"']https?://[^"'"'"']*|url\(["'"'"']?https?://[^)]*|@import[^;]*https?://[^;]*' \
           dist/ --include="*.html" --include="*.css" 2>/dev/null \
         | grep -vE "schema.org|w3.org|oxiedo\.com|youtube-nocookie\.com" || true)
  if [ -n "$HITS" ]; then echo "$HITS"; FAIL=1; else echo "  clean"; fi
else echo "  no dist/ yet"; fi

echo
echo "── 4 · UNCONDITIONAL HIDDEN REVEALS  (Law 3) ────────────────────────"
HITS=$(grep -rn "^\s*\.reveal\s*{" src/styles/ 2>/dev/null -A3 | grep "opacity:\s*0" || true)
if [ -n "$HITS" ]; then echo "  .reveal hides without a .js guard:"; echo "$HITS"; FAIL=1; else echo "  clean"; fi

echo
# 4b (/press must stay unlinked) was retired 2026-12-14: /press is indexable, in the sitemap and
# now linked from /about on purpose (docs/seo-audit-2026-12-14/PLAN.md, T-03).

echo "── 4c · DEACTIVATED ROUTES IN THE OUTPUT ────────────────────────────"
# Added 2026-12-14. /product, /sectors, /invest and /licensing are deactivated (underscore-prefixed
# in src/pages, redirected in vercel.json). A live link to one is a link through a redirect to a
# page that no longer says what the link promised. See
# docs/superpowers/specs/2026-12-14-focus-compute-design.md.
# Extended the same day after the SEO audit found two leaks a link check cannot see: the invest
# social cards still served from dist/og, and /LICENCE.txt left over from /licensing.
if [ -d dist ]; then
  C4=0
  # (a) No live page links to a deactivated route.
  HITS=$(grep -rnoE 'href="/(product|sectors|invest|licensing|LICENCE\.txt)([/"#?])' dist/ --include="*.html" || true)
  if [ -n "$HITS" ]; then echo "  A deactivated route is linked:"; echo "$HITS"; C4=1; fi
  # (b) No file of a deactivated area is shipped at all, linked or not.
  HITS=$(find dist -path dist/_astro -prune -o \( -iname 'invest*' -o -iname 'licensing*' \
           -o -iname 'LICENCE*' -o -name 'product*' -o -name 'sectors*' \) -print)
  if [ -n "$HITS" ]; then echo "  A deactivated area's file is shipped:"; echo "$HITS"; C4=1; fi
  # (c) The machine-readable surfaces name no deactivated route and none of its terms. Case-
  # sensitive on purpose: the product names are proper nouns; "research licence" is live FAQ copy.
  HITS=$(grep -nE '(oxiedo\.com|[ ("`>]|^)/(product|sectors|invest|licensing|LICENCE\.txt)([/"#?)` ]|$)|\bSAFE\b|post-money|[Pp]re-seed|[Dd]ilution|cap table|valuation cap|Certified Deletion|Federated Node|Update Engine|Warning Light|Proofreader|\bSeparator\b|\bDiary\b' \
           dist/llms.txt dist/llms-full.txt dist/sitemap.xml 2>/dev/null || true)
  if [ -n "$HITS" ]; then echo "  A deactivated route or term is in llms*.txt or the sitemap:"; echo "$HITS"; C4=1; fi
  # (d) 2026-12-14: no interface state or held release text reaches the llms files. A crawler that
  # reads "did not load" concludes the replay is broken; "today released" quotes an unissued draft.
  HITS=$(grep -nE 'Loading the archived run|did not load|today released' dist/llms.txt dist/llms-full.txt 2>/dev/null || true)
  if [ -n "$HITS" ]; then echo "  Interface state or held release text is in llms*.txt:"; echo "$HITS"; C4=1; fi
  # (e) 2026-12-15, founder's rule: the black box is not open yet. The site says "working to
  # open", never "opening" or "opens", in any page, meta tag, JSON-LD or llms file.
  HITS=$(grep -rniE 'opening the black box|opens the black box' dist --include=*.html --include=*.txt --include=*.xml 2>/dev/null || true)
  if [ -n "$HITS" ]; then echo "  'opening/opens the black box' is in the output (say 'working to open'):"; echo "$HITS" | cut -c1-200; C4=1; fi
  # (f) 2026-12-15, founder's call (#17): the training-overhead figures are engineering work in
  # progress, not a standing cost, and are off the site. Rendered pages and llms files only: the
  # replay JSON carries weight norms such as 2.16 that are data, not the claim.
  HITS=$(grep -rnoiE '.{0,40}(1\.35|2\.16|2\.6) ?(×|x)([^0-9a-z]|$).{0,40}|.{0,40}wall-clock (overhead|cost).{0,40}' dist --include=*.html --include=*.txt 2>/dev/null || true)
  if [ -n "$HITS" ]; then echo "  A training-overhead figure is back in the output (removed in #17):"; echo "$HITS" | cut -c1-200; C4=1; fi
  # (g) 2026-12-16, founder's correction: the headline lesion (80.3%, +70.3 pp, the replay) zeroed
  # TWO of three convolutional stages (event nodes [1, 2] in the archived run), not one layer.
  HITS=$(grep -rnoiE '.{0,40}(a layer (was |is )?(destroyed|zeroed|killed|surgically)|(killed|destroyed|broken) layer\b|names (its|the) (broken )?layer\b|the layer that broke|"layer destroyed"|>layer destroyed<).{0,40}' dist --include=*.html --include=*.txt 2>/dev/null || true)
  if [ -n "$HITS" ]; then echo "  The two-layer lesion is described as one layer:"; echo "$HITS" | cut -c1-200; C4=1; fi
  if [ "$C4" -eq 0 ]; then echo "  clean"; else FAIL=1; fi
else echo "  no dist/ yet"; fi

echo
echo "── 5 · UNCOMMITTED WORK ─────────────────────────────────────────────"
# `-e`, not `-d`: in a git worktree .git is a file pointing at the main repository.
if [ -e .git ] && git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git status --short | head -20
  [ -z "$(git status --short)" ] && echo "  clean"
else echo "  NOT A GIT REPO — task 0.1 was not completed correctly"; FAIL=1; fi

echo
[ "$FAIL" -eq 0 ] && echo "✓ ALL CLEAR" || echo "✗ FAILURES ABOVE — fix before the next block"
exit $FAIL
