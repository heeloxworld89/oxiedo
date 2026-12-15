# About Oxiedo: founded by Rokib Al Dhin Raadh

- **URL:** `/about`
- **Page title:** About Oxiedo: founded by Rokib Al Dhin Raadh
- **Meta description:** Oxiedo was founded by Rokib Al Dhin Raadh, inventor of ORMAS: the origin of the research, how the company works, and opening the black box of neural networks.

---
ABOUT

## Oxiedo, founded by Rokib Al Dhin Raadh to open the black box of neural networks.

01

### What Oxiedo is

Oxiedo is the company building ORMAS, opening the black box of neural networks so that ML teams stop paying twice for the same training. ORMAS is Oxiedo’s training infrastructure for ML teams: a neural network training architecture in which every component reports its own health as it trains, so the part that broke is named at the step it broke and a failed run is diagnosed rather than rerun.

02

### Why it matters

Every team that trains a model pays for compute, and a run that breaks is paid for twice. A standard network cannot say which of its parts failed, so the remedy is a rerun from the last checkpoint, often without learning why.

03

### Where the work stands

Measured on CIFAR-10 and CIFAR-100: a destroyed component named two steps after the damage. Next, how far ahead of the loss curve the signal fires, which decides how much compute is saved; then transformer scale.

**THE FOUNDER**

### Founded by Rokib Al Dhin Raadh, the inventor of ORMAS.

Rokib Al Dhin Raadh founded Oxiedo and leads it as CEO. He is the inventor of ORMAS, Oxiedo’s training infrastructure for ML teams: a neural network that records every change it makes to itself while it trains, names the part that broke, and repairs it.

He started on the question in 2023: can a neural network give a truthful account of what it does to itself, while it does it? He spent 2024 and 2025 on research, the first attempt failing against its own destruction suite, and reached the first working version on 11 July 2026. He designed the architecture, wrote the code, ran every experiment and wrote the paper, which has been public since 1 August 2026. On 30 September 2026 his paper on the stability theory behind it was accepted for a poster at DeepMath 2026, the Conference on the Mathematical Theory of Deep Neural Networks.

He is the person who signs the licence and answers for every claim on this site. Every published result, including every run where it loses, regenerates from seed, so it can be checked rather than taken on trust, and a correction is issued under the same name as the claim it corrects.

> Cohere Labs Open Science Community · ML Math — When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network Training — Rokib Al Dhin Raadh · [Watch on YouTube](https://www.youtube.com/watch?v=R75wEi3Ti-M)

Rokib Al Dhin Raadh

Founder & CEO · Oxiedo

- **Built** — ORMAS: the architecture, 16,316 lines of instrumentation, and all 383 controlled experiments
- **Paper** — Sole author, [ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction](https://doi.org/10.5281/zenodo.21730363) (preprint, 1 August 2026)
- **Theory** — Sole author, [Dead BatchNorm–ReLU Units Need Resets: Dwell-Time Practical Input-to-State Stability for Gradient Descent with Repair](https://doi.org/10.5281/zenodo.24406555) (preprint, 20 November 2026)
- **Presented** — [Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics](/technology#deepmath), poster at DeepMath 2026, 30 October 2026
- **Press** — [Fast facts, figures and the corrections policy](/press)
- **Talk** — [When the Update Is Not a Gradient](https://www.youtube.com/watch?v=R75wEi3Ti-M), Cohere Labs Open Science Community
- **Reviewer** — NeurIPS 2026, Trustworthy AI for Good workshop
- **Before** — A twelve-month AI-run e-commerce experiment
- **Personal site** — [raadh.me](https://raadh.me)
- **ORCID** — [0009-0003-1178-5296](https://orcid.org/0009-0003-1178-5296)
- **On X** — [@Raad_X_](https://x.com/Raad_X_)

**ORIGIN**

### One question in 2023, two years of research, then the company the answer required.

Nothing here was planned from the beginning. The work began as a research question and spent two years as research before anything was built to sell, the company went where the problem was, and the problem turned out to be considerably larger than the one it set out to solve.

1. 2023

  #### It starts as a research question

  Oxiedo begins in 2023 as a research question. What it had was a question nobody had a good answer to: can a neural network produce a truthful account of what it does to itself, while it does it, rather than a reconstruction assembled afterwards and hoped to be accurate? Everything since has been the attempt to produce one somebody else could check.

2. 2024

  #### The black box stops being an abstraction, and the first attempts fail

  The field had priced opacity as the cost of capability and moved on. Looked at closely, that trade was not a law of the method. It was the consequence of one early decision, reasonable when it was made and never revisited since. Acting on that took several attempts, and the early ones did not work. An architecture was built, put through a destruction suite written in advance, and lost to a plain CNN at every noise level tested. The correction mechanism never triggered once across 42 runs. Those logs were kept rather than deleted, and they are on this page further down.

3. 2025

  #### Put in front of the people who would have to trust it

  The work was put in front of machine-learning practitioners, and people working inside regulated sectors, for feedback on what they would need before relying on it: a calibrated bound, a record that survives scrutiny, and a named person who stands behind both. That feedback shaped the architecture more than any benchmark did.

4. 11 July 2026

  #### The first version that works

  The trainer rewritten and the architecture reconstructed, the suite that destroyed the previous version is cleared for the first time. Not a refinement of the earlier attempts. A different construction, arrived at after the earlier ones had been taken as far as they went and abandoned.

5. 1 August 2026

  #### The architecture reaches maturity

  The complete system: 383 controlled experiments across four architecture families, 67 archived runs reproducible from seed, and 16,316 lines of instrumentation. Every result on this site was measured on or after this date. It is worth being exact about the timing, because it explains the rest of the position. Before that date there was nothing here a team could have been offered, and offering it anyway would have broken the operating principle below that says nothing ships while a known defect is open.

6. 30 September 2026

  #### Accepted at DeepMath 2026

  The stability analysis behind ORMAS, “Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics”, is accepted for a poster at DeepMath 2026, the Conference on the Mathematical Theory of Deep Neural Networks, held in Columbus, Ohio on 29–30 October; it was presented there on 30 October. It is the first time the work has been reviewed and accepted outside the company.

7. Now

  #### Open for pre-booking, with the next measurement named

  The preprint is public; the code and the full experimental archive follow in the research release. ORMAS is offered to ML teams as training infrastructure, starting read-only on their own training stack, and pre-bookings for training runs are being taken. The next measurement decides how much training compute this saves: how far ahead of the global loss curve the per-component signal fires. Transformer scale follows it. Neither has been measured yet, and both are stated here before anyone has to ask.

**HOW WE OPERATE**

### Six decisions that shape everything else.

Each of these costs something. They are listed because a company is what it does when the decision is expensive, and because every one of them is checkable against the rest of this site.

1. 01

  #### Publish the mechanism, licence the accountability

  The preprint is public, and the research release that follows it, the code and every experiment behind it, is free for research from that day. The intention is to contribute a fact to this field rather than an opinion: measured, reproducible, and checkable by anyone who cares to check it, which is why every experiment regenerates from seed. Credibility here rests on results anyone can reproduce, and a permanently closed method is worth less to a validator, not more. If the result is wrong, the field establishing that quickly is the better outcome.

2. 02

  #### Watch before touching anything

  The read-only mode is not a stripped tier, it is the default posture. Nobody sensible lets an unproven system modify weights inside a run that costs six figures, and the product does not ask them to.

3. 03

  #### Nothing ships while a known defect is open

  The modification record currently exists in three incompatible shapes in three code paths, and one of them silently drops fields the record needs. A record assembled from three incompatible shapes is not one anybody should rely on, and that closes before anything is sold on it.

4. 04

  #### Validate at the earliest point validation is possible

  The study that decides how far the architecture reaches runs a third of the way through the build, not at the end. Running it late costs the same and buys nothing. Running it early preserves the option to change course.

5. 05

  #### State the limit before it is found

  Every run where it loses is published on the technology page: adversarial weight injection (−1.0 pp), a 100× weight explosion (−0.9 pp), and ResNet-18, where an uninstrumented network recovers slightly better (92.3% vs 91.6%). In fields whose central complaint is that vendors overstate their approximations, being exact about their own limit is the position rather than a caveat on it.

6. 06

  #### One problem first

  The architecture can do more than one job, and the first one is chosen deliberately: training runs nobody can see inside, because that cost is already on somebody's invoice. The wider uses, regulated data above all, follow from the same record rather than from a second product, and the [manifesto](/manifesto) sets them out. Focus is a decision about order, not about ambition.

**HOW THE EVIDENCE WAS BUILT**

### The benchmarks were not chosen to flatter.

An earlier version of this architecture was put through a destruction suite built for the purpose: 42 runs, two backbone types, and an explicit pass/fail list written in advance by the person who most wanted it to pass.

```
FAIL: Lost to a plain CNN at every noise level tested.
FAIL: Under weight-perturbation shock, the plain CNN recovered better.
FAIL: The correction mechanism never triggered once across 42 runs.
FAIL: The ablation arms were indistinguishable from the full system.
```

The logs were kept rather than deleted. The trainer was rewritten, the architecture reconstructed, and the suite that broke the first version became the standard the second had to clear.

The evidence base is adversarial, not confirmatory. That is the answer to anyone asking whether the results were selected after the fact.

Where this stands today

- **Built** — 16,316 lines of instrumentation across 85 files. 383 controlled experiments across four architecture families, 67 archived runs reproducible from seed.
- **Stage** — The architecture is complete, and ORMAS is open for pre-booking as training infrastructure for ML teams.
- **The binding constraint** — Every result is CIFAR-10 or CIFAR-100. Transformers are a stated target, not a demonstrated result, and no production data has touched this system.
- **What comes next** — The lead time of the per-component signal over the global loss curve, then transformer scale.

**WORK WITH US**

### Training something expensive?

ORMAS is Oxiedo’s training infrastructure for ML teams: a network defined under its architecture, one line around the training loop, a health signal from every component at every step, and the part that broke named at the step it broke, so a failed run is diagnosed rather than rerun.

[Pre-book ORMAS for training](/contact?intent=pre-book#pre-book)

**BUILD IT WITH US**

### Hiring across research, commercial and regulatory.

A research engineer first, who owns the lead-time measurement. Then a commercial lead, a dataset partner and two single consultations. The commitment shape is stated on each, because some of them are not jobs.

[See the open roles](/careers)
