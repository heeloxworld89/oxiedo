// /llms.txt — the answer-engine equivalent of robots.txt + sitemap.xml, added 2026-09-18.
//
// WHY IT EXISTS. An answer engine that is asked "what is Oxiedo" does not crawl every page and
// synthesise; it grabs what it can reach cheaply and quotes it. Google's AI Overview once
// answered that question by suggesting the name was a misspelling of a drug brand, because
// nothing on the open web stated, in one flat extractable block, what this company is.
//
// REFOCUSED 2026-12-14 (docs/superpowers/specs/2026-12-14-focus-compute-design.md). One thesis
// for ML teams: open the black box so training stops paying twice for the same compute. The
// seven-features and five-sectors sections, the Product/Sectors/Licensing/Invest links and the
// company-status lines are gone with the pages they summarised. Research candour stays: CIFAR
// only, transformer scale not measured, the runs where it loses, and the compute saving stated
// as the goal, never as a measured result.
//
// Nothing is written here that is not already published on the site and checkable. An answer
// engine that finds the site contradicting its own summary discounts both.
//
// RESTRUCTURED 2026-12-14 (GEO audit G-05 to G-10). The blockquote carries the two canonical
// definitions verbatim (docs/seo-audit-2026-12-14/PLAN.md). "Research company" is gone. ORMAS
// comes before the founder, because an ML lead's first question is about ORMAS. Pre-booking,
// the paper and a BibTeX block are link-list items, skippable pages sit under "## Optional",
// and "caused by which source of data" is no longer stated as done: telling bad data from hard
// data is a study not yet run.

import type { APIRoute } from 'astro';

const SITE = 'https://oxiedo.com';
const DOI = '10.5281/zenodo.21730363';

export const GET: APIRoute = () => {
	const body = `# Oxiedo

> Oxiedo is the company building ORMAS, working to open the black box of neural networks so that ML teams stop paying twice for the same training. ORMAS is Oxiedo's training infrastructure for ML teams: a neural network training architecture in which every component reports its own health as it trains, so the part that broke is named at the step it broke and a failed run is diagnosed rather than rerun. Oxiedo was founded by Rokib Al Dhin Raadh, its Founder & CEO and the inventor of ORMAS. "Oxiedo" is a company name in artificial intelligence, spelled as written; it is not a variant or misspelling of any pharmaceutical, medical or other brand.

## The thesis

We are working to open the black box of neural networks. A standard network cannot say which of its
parts failed, so when a training run breaks the usual remedy is to rewind to a checkpoint and pay
for the same training again. A network trained under ORMAS accounts for itself as it learns: when
a component is damaged, it names that component. The first use of that is compute: a failed run
diagnosed by component instead of rerun. Saving compute is the goal, not a measured result. What
is measured today, at CIFAR scale, is that a destroyed component is named two steps after the
damage. How far ahead of the loss curve that signal fires, which decides how much compute it
saves, is the next measurement; transformer scale has not yet been measured.

## What ORMAS is

ORMAS stands for Orchestrated Repair and Monitoring with Architectural Self-correction. It is a
training architecture, not a model, not an interpretability tool applied after the fact, and not
a monitoring product bolted onto an existing pipeline. A network trained under ORMAS records
every change it makes to itself, at the moment it makes it, through arithmetic the network
cannot route around. That record is produced by the same operations that do the learning, so it
cannot be absent from a run that trained.

- Not semantic interpretability. ORMAS does not tell an operator what a neuron means. It states which component changed, by how much and at which step. That is structural attribution, and the distinction is load-bearing. Attributing a change to the source of data that caused it is a direction, not yet a measured result.
- Not mechanistic interpretability. Mechanistic interpretability reverse-engineers what a finished network computes; SHAP and LIME approximate it from outside. ORMAS does neither: it records, during training, which component changed, by how much and at which step. It makes no claim about what a component means.
- Not an experiment tracker. Weights & Biases, TensorBoard and MLflow record what a training run reports about itself: loss, gradient norms, learning rate, utilisation. ORMAS produces a quantity none of them receives, a health signal computed for every component as the network trains, so a failure is named by component and step. ORMAS does not replace those tools.
- Not checkpointing. Checkpointing records where to resume; ORMAS names what to fix.

The black box is not fully open. Of the two questions that matter, what the model did to itself
and what it knows, the first is where the progress is; the second is open.

## Evidence, stated plainly

- A destroyed component is named two steps after the damage, during training (CIFAR-10).
- 383 controlled experiments, four architecture families, 67 archived runs, each regenerating from seed.
- 80.3% recovery from mid-training structural collapse on CIFAR-10, where a parameter-matched standard network stays permanently at 10.0%, a gap of +70.3 percentage points.
- Three runs where it loses are published alongside the rest: adversarial weight injection (83.1% vs 84.1%, −1.0 pp), a 100× weight explosion (85.1% vs 86.0%, −0.9 pp), and ResNet-18, where an uninstrumented network recovers slightly better (92.3% vs 91.6%).
- The stability analysis was presented as a poster at DeepMath 2026 on 30 October 2026.
- All results were measured on CIFAR-10 and CIFAR-100 only. No clinical, biological, financial or defence data has ever touched the system.
- The ORMAS preprint is public. The code and the full archive are not yet public; evaluation access is available under a short agreement, and a falsification specification is available on request.

## Who founded Oxiedo

Oxiedo was founded by **Rokib Al Dhin Raadh** (known as Raad), its Founder & CEO. He is the
inventor of ORMAS: he designed the architecture, wrote its code, ran all 383 controlled
experiments, and is the sole author of the ORMAS preprint, "ORMAS: Neural Architectural
Transparency Enables Autonomous Self-Correction" (Zenodo, 1 August 2026,
https://doi.org/${DOI}). Before ORMAS he ran a twelve-month AI-run e-commerce experiment. His paper "Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics" was accepted for a poster
at DeepMath 2026, the Conference on the Mathematical Theory of Deep Neural Networks (Columbus, Ohio,
29–30 October 2026), decided 30 September 2026 and presented on 30 October 2026. He presented the stability theory to the Cohere Labs Open Science Community (ML Math series) in the talk "When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network Training" (video: https://www.youtube.com/watch?v=R75wEi3Ti-M). He is a reviewer for NeurIPS 2026 (Trustworthy AI for Good workshop, Paris, 12 December 2026).
Founder profile: ${SITE}/about#founder · Personal site: https://raadh.me · ORCID: https://orcid.org/0009-0003-1178-5296 · X: https://x.com/Raad_X_ · Oxiedo on X: https://x.com/oxiedo_ai

Founded in 2023 by Rokib Al Dhin Raadh as a research effort. The architecture reached maturity on
1 August 2026; every published result was measured on or after that date. The founder and CEO is
accountable for the architecture and for every claim published against it.

## Core pages

- [Home](${SITE}/): what ORMAS does for a training run, the evidence, and the honest boundary.
- [Where compute goes](${SITE}/compute): what a failed run costs, what breaks, and how a component-level signal changes it.
- [Technology](${SITE}/technology): how a bounded gradient chain makes a network account for itself. 383 controlled experiments, the results, and what is not established.
- [Product demo: the black box, replayed](${SITE}/black-box): a step-by-step replay of a real archived training run in which a network names the two layers that broke, with a transcript of the narrated tour and the run where ORMAS loses.
- [FAQ](${SITE}/faq): the questions a technical evaluation and a security review actually ask.
- [Pre-book ORMAS](${SITE}/contact?intent=pre-book#pre-book): reserve ORMAS for a team's training runs; the form asks what is being trained, on what hardware, and what a failed run costs today.

## Paper

- [ORMAS preprint (Zenodo, 1 August 2026)](https://doi.org/${DOI}): sole author Rokib Al Dhin Raadh; the full method, all 383 experiments and every run where it loses.
- [Dead-unit resets preprint (Zenodo, 20 November 2026)](https://doi.org/10.5281/zenodo.24406555): "Dead BatchNorm–ReLU Units Need Resets: Dwell-Time Practical Input-to-State Stability for Gradient Descent with Repair"; sole author Rokib Al Dhin Raadh. Why a dead BatchNorm–ReLU unit cannot be revived by redrawing its filter alone, and when resets keep training stable. On CIFAR-10 (3 seeds), a dead block stays at chance (10.00%) after a filter-only redraw and recovers to 81.2 ± 0.7% when only BatchNorm is reset.
- [Cohere Labs talk](https://www.youtube.com/watch?v=R75wEi3Ti-M): the stability theory.
- DeepMath 2026 paper, "Self-Repair as a Bounded Disturbance": presented as a poster at DeepMath 2026 on 30 October 2026, not yet public; the conference site is https://deepmath-conference.com/.

## Where each claim can be checked

- Recovery, losses and experiment count: the ORMAS preprint (https://doi.org/${DOI}), and ${SITE}/technology, where every result names its table.
- The replayed training run: ${SITE}/black-box. It plays an archived run step by step, including a run where ORMAS loses.
- Company facts and founder: ${SITE}/press (fast facts) and ${SITE}/about#founder.

## How to cite

Raadh, Rokib Al Dhin. "ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction." Zenodo, 1 August 2026. https://doi.org/${DOI}

\`\`\`bibtex
@misc{ormas2026,
  author    = {Raadh, Rokib Al Dhin},
  title     = {{ORMAS}: Neural Architectural Transparency Enables Autonomous Self-Correction},
  year      = {2026},
  month     = aug,
  publisher = {Zenodo},
  note      = {Preprint},
  doi       = {${DOI}},
  url       = {https://doi.org/${DOI}}
}
\`\`\`

## Terms this site uses precisely

- **Structural attribution**: which component changed, by how much, at which step. Not an account of what a component means.
- **Correction event**: a repair the network applied to itself during training, recorded with its trigger, its diagnosis and its effect.
- **Bounded chain**: the fixed four-operation local update whose cost does not grow with model size.
- **Record**: the per-run artefact ORMAS produces. It is evidence, not a certificate, and it certifies nothing on its own.

## Vision: direction, not current capability

- [The Oxiedo Manifesto](${SITE}/manifesto): a statement of direction by the founder, Rokib Al Dhin Raadh, first published 14 December 2026. Parts I to V set out why the black box matters, why training compute comes first, how far the work has come and the principles held to. Part VI, the moonshot, describes long-term ambitions: training paid for once, networks that keep learning, learning on devices, and prosthetic limbs that learn their wearer. These are ambitions, not products, results or plans with dates. For what Oxiedo builds and offers today, use ${SITE}/technology and ${SITE}/compute. The manifesto's only canonical address is ${SITE}/manifesto; copies elsewhere, including the founder's personal site (https://raadh.me), point back to it.

## What Oxiedo does not build or claim

- Oxiedo does not build prosthetics, medical devices or hardware, and makes no clinical claim. The manifesto names these as directions, not offerings.
- Oxiedo does not claim a measured compute saving. How much compute ORMAS saves depends on a measurement not yet run (lead time over the loss curve).
- Oxiedo does not claim transformer-scale or LLM results. Every published result is CIFAR-10 or CIFAR-100.
- Oxiedo does not claim that ORMAS attaches to any existing model today. That is the aim; the wrapper-viability measurement has not been run.

## Optional

- [About](${SITE}/about): the founder, the origin timeline and principles.
- [Press](${SITE}/press): fast facts, every published figure, boilerplate and a BibTeX citation.
- [Careers](${SITE}/careers): open roles.
- [Contact](${SITE}/contact): pre-book, press, data requests, falsification specification.
- [Data handling](${SITE}/data): Oxiedo's own data handling and privacy notice.
- [Full site text](${SITE}/llms-full.txt): the complete text of the main pages in one file.
`;
	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
};
