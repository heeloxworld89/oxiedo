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
// 2026-12-15: the manifesto moved to the end, after everything that describes what Oxiedo is
// and does, and it is introduced by a framing block (VISION below), so a model reading this file
// in one pass meets current capability first and reads the moonshot as ambition.
const ORDER = ['home', 'compute', 'technology', 'black-box', 'about', 'press', 'data', 'faq', 'manifesto'];
const VISION = `## VISION · The Oxiedo Manifesto (statement of direction, not current capability)

> Everything above describes what Oxiedo is, builds and has measured. What follows is the company's manifesto by its founder, Rokib Al Dhin Raadh: a statement of direction. Its part VI, the moonshot, sets out long-term ambitions (training paid for once, networks that keep learning, learning on devices, prosthetic limbs that learn their wearer). None of them is a product, a result or a dated plan, and Oxiedo does not build prosthetics, medical devices or hardware. Canonical address: ${SITE}/manifesto.`;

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
	const sections = ORDER.filter((name) => pages[`/site-content/${name}.md`]).map((name) => {
		const md = absolutise(stripHeldReleases(pages[`/site-content/${name}.md`])).trim();
		return name === 'manifesto' ? `${VISION}\n\n${md}` : md;
	});
	const body = `# Oxiedo — full site text

> The complete text of oxiedo.com's main pages. The short index is ${SITE}/llms.txt. Oxiedo is the company building ORMAS, working to open the black box of neural networks so that ML teams stop paying twice for the same training. ORMAS is Oxiedo's training infrastructure for ML teams: a neural network training architecture in which every component reports its own health as it trains, so the part that broke is named at the step it broke and a failed run is diagnosed rather than rerun. Oxiedo was founded by Rokib Al Dhin Raadh, its Founder & CEO and the inventor of ORMAS. "Oxiedo" is a company name in artificial intelligence, spelled as written; it is not a variant or misspelling of any pharmaceutical, medical or other brand. Preprint: https://doi.org/10.5281/zenodo.21730363

${sections.join('\n\n---\n\n')}
`;
	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
	});
};
