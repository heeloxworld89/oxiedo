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
import type { APIRoute } from 'astro';

const SITE = 'https://oxiedo.com';

export const GET: APIRoute = () => {
	const body = `# Oxiedo

> Oxiedo is a research company building ORMAS (Orchestrated Repair and Monitoring with Architectural Self-correction), a neural network training architecture that names the component that broke while a model trains, so a failed run is diagnosed rather than rerun. Oxiedo is the company; ORMAS is the architecture. Oxiedo was founded by Rokib Al Dhin Raadh, its Founder & CEO and the inventor of ORMAS. "Oxiedo" is a company name in artificial intelligence research, spelled as written; it is not a variant or misspelling of any pharmaceutical, medical or other brand.

## The thesis

We are opening the black box of neural networks. A standard network cannot say which of its
parts failed, so when a training run breaks the usual remedy is to rewind to a checkpoint and pay
for the same training again. A network trained under ORMAS accounts for itself as it learns: when
a component is damaged, it names that component. The first use of that is compute: a failed run
diagnosed by component instead of rerun. Saving compute is the goal, not a measured result. What
is measured today, at CIFAR scale, is that a destroyed component is named two steps after the
damage. How far ahead of the loss curve that signal fires, which decides how much compute it
saves, is the next measurement; transformer scale has not yet been measured.

## Who founded Oxiedo

Oxiedo was founded by **Rokib Al Dhin Raadh** (known as Raad), its Founder & CEO. He is the
inventor of ORMAS: he designed the architecture, wrote its code, ran all 383 controlled
experiments, and is the sole author of the ORMAS preprint, "ORMAS: Neural Architectural
Transparency Enables Autonomous Self-Correction" (Zenodo, 1 August 2026,
https://doi.org/10.5281/zenodo.21730363). Before ORMAS he ran a twelve-month AI-run e-commerce experiment. His paper "Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics" was accepted for a poster
at DeepMath 2026, the Conference on the Mathematical Theory of Deep Neural Networks (Columbus, Ohio,
29–30 October 2026), decided 30 September 2026 and presented on 30 October 2026. He presented the stability theory to the Cohere Labs Open Science Community (ML Math series) in the talk "When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network Training" (video: https://www.youtube.com/watch?v=R75wEi3Ti-M). He is a reviewer for NeurIPS 2026 (Trustworthy AI for Good workshop, Paris, 12 December 2026).
Founder profile: ${SITE}/about#founder · X: https://x.com/Raad_X_

## What ORMAS is

ORMAS is a training architecture, not a model, not an interpretability tool applied after the
fact, and not a monitoring product bolted onto an existing pipeline. A network trained under ORMAS
records every change it makes to itself, at the moment it makes it, through arithmetic the
network cannot route around. That record is produced by the same operations that do the
learning, so it cannot be absent from a run that trained.

What it is NOT: ORMAS does not perform semantic interpretability. It does not tell an operator
what a neuron means. It states which component changed, by how much, caused by which source of
data, at which step. That is structural attribution, and the distinction is load-bearing.

The black box is not fully open. Of the two questions that matter, what the model did to itself
and what it knows, the first is where the progress is; the second is open.

## Core pages

- [Home](${SITE}/): what ORMAS does for a training run, the evidence, and the honest boundary.
- [Where compute goes](${SITE}/compute): what a failed run costs, what breaks, and how a component-level signal changes it.
- [Technology](${SITE}/technology): how a bounded gradient chain makes a network account for itself. 383 controlled experiments, the results, and what is not established.
- [Open the Black Box](${SITE}/black-box): why opacity is a consequence of one design decision rather than a law of deep learning, with a step-by-step replay of a real archived training run.
- [Manifesto](${SITE}/manifesto): what we focus on now, why the black box matters, and the wider horizon beyond compute.
- [FAQ](${SITE}/faq): the questions a technical evaluation and a security review actually ask.
- [Data handling](${SITE}/data): our own data handling.
- [Full site text](${SITE}/llms-full.txt): the complete text of the main pages in one file.

## Company

- [About](${SITE}/about) · [Careers](${SITE}/careers) · [Press](${SITE}/press) · [Contact](${SITE}/contact)
- Founded in 2023 by Rokib Al Dhin Raadh (Founder & CEO) as a research effort. The architecture reached maturity on 1 August 2026; every published result was measured on or after that date.
- Accountability: Rokib Al Dhin Raadh, founder and CEO, is accountable for the architecture and for every claim published against it.
- Official account: https://x.com/oxiedo_ai

## Evidence, stated plainly

- A destroyed component is named two steps after the damage, during training (CIFAR).
- 383 controlled experiments, four architecture families, 67 archived runs, each regenerating from seed.
- 80.3% recovery from mid-training structural collapse, where a parameter-matched standard network stays permanently at 10.0% — a gap of +70.3 percentage points.
- Three runs where it loses are published alongside the rest: adversarial weight injection (83.1% vs 84.1%, −1.0 pp), a 100× weight explosion (85.1% vs 86.0%, −0.9 pp), and ResNet-18, where an uninstrumented network recovers slightly better (92.3% vs 91.6%).
- The stability analysis is accepted for a poster at DeepMath 2026 (30 September 2026 decision).
- All results were measured on CIFAR-10 and CIFAR-100 only. No clinical, biological, financial or defence data has ever touched the system.
- The architecture and the full archive are released on publication. A falsification specification is available on request.

## Where each claim can be checked

- Recovery, losses and experiment count: the ORMAS preprint (https://doi.org/10.5281/zenodo.21730363), and ${SITE}/technology, where every result names its table.
- The replayed training run: ${SITE}/black-box. It plays an archived run step by step, including a run where ORMAS loses.
- Company facts and founder: ${SITE}/press (fast facts) and ${SITE}/about#founder.
- DeepMath 2026 acceptance: decided 30 September 2026. The accepted paper is not yet public; the conference site is https://deepmath-conference.com/.

## How to cite

Rokib Al Dhin Raadh. "ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction." Zenodo, 1 August 2026. https://doi.org/10.5281/zenodo.21730363

## Terms this site uses precisely

- **Structural attribution** — which component changed, caused by which source of data, at which step. Not an account of what a component means.
- **Correction event** — a repair the network applied to itself during training, recorded with its trigger, its diagnosis and its effect.
- **Bounded chain** — the fixed four-operation local update whose cost does not grow with model size.
- **Record** — the per-run artefact ORMAS produces. It is evidence, not a certificate, and it certifies nothing on its own.
`;
	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
		},
	});
};
