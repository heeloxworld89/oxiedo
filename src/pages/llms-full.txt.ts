// /llms-full.txt — the full text of the pages an answer engine is most likely to be asked about,
// in one plain file, for tools that read a whole site in one fetch rather than crawling it.
//
// Built from site-content/, the markdown mirror of the rendered pages that
// scripts/build-site-content.py regenerates on every content change. So it states exactly what the
// pages state, and nothing else. /llms.txt is the short index; this is the long form.
import type { APIRoute } from 'astro';

const SITE = 'https://oxiedo.com';
const pages = import.meta.glob('/site-content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
// 2026-12-14: product, licensing and invest left with their pages; compute and manifesto joined.
// Missing mirrors are skipped by the filter below, and site-content/_inactive/ is outside the glob.
const ORDER = ['home', 'compute', 'technology', 'black-box', 'manifesto', 'about', 'press', 'data', 'faq'];

// 2026-12-14 (GEO audit G-01, G-07, G-11). Two guards on the mirror text, which the lead
// regenerates after merging, so they hold even against a stale mirror:
// - the prepared press releases are deactivated, and a release cut out of its context reads as
//   issued fact, so their block is stripped if a mirror still carries it;
// - root-relative links become absolute, because a model reading this file on its own cannot
//   resolve "/technology" back to a citable URL.
const stripHeldReleases = (md: string) =>
	md.replace(/\*\*PREPARED RELEASES\*\*[\s\S]*?(?=\*\*BOILERPLATE\*\*)/, '');
const absolutise = (md: string) =>
	md.replace(/\]\(\//g, `](${SITE}/`).replace(/\*\*URL:\*\* `\//g, `**URL:** \`${SITE}/`);

export const GET: APIRoute = () => {
	const sections = ORDER.map((name) => pages[`/site-content/${name}.md`])
		.filter(Boolean)
		.map((md) => absolutise(stripHeldReleases(md)).trim());
	const body = `# Oxiedo — full site text

> The complete text of oxiedo.com's main pages. The short index is ${SITE}/llms.txt. Oxiedo is the company building ORMAS, opening the black box of neural networks so that ML teams stop paying twice for the same training. ORMAS is Oxiedo's training infrastructure for ML teams: a neural network training architecture in which every component reports its own health as it trains, so the part that broke is named at the step it broke and a failed run is diagnosed rather than rerun. Oxiedo was founded by Rokib Al Dhin Raadh, its Founder & CEO and the inventor of ORMAS. "Oxiedo" is a company name in artificial intelligence, spelled as written; it is not a variant or misspelling of any pharmaceutical, medical or other brand. Preprint: https://doi.org/10.5281/zenodo.21730363

${sections.join('\n\n---\n\n')}
`;
	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
	});
};
