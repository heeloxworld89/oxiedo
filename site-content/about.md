# About Oxiedo: founded by Rokib Al Dhin Raadh

- **URL:** `/about`
- **Page title:** About Oxiedo: founded by Rokib Al Dhin Raadh
- **Meta description:** Oxiedo was founded by Rokib Al Dhin Raadh, its CEO and the inventor of ORMAS. The founder, the origin of the research, the accountability behind the licence, and the work on opening the black box of neural networks.

---
ABOUT

## We are opening the black box of neural networks.

01

### What Oxiedo is

A company opening the black box of neural networks. What it licenses is train-time accountability: ORMAS, the architecture that makes a network keep a bounded, logged account of every change it makes to itself, as it makes it, and name the component that broke when a run goes wrong. That account exists in no standard architecture and no tool recovers it afterwards. It has to be built into how the model learns. We built it, and we license it to the ML teams who pay for training.

02

### Why it matters

Every team training a model pays for compute, and a run that breaks is paid for twice. A standard network cannot say which of its parts failed, so the safe response to a loss spike or a slow degradation is to rewind to a checkpoint and spend the compute again, often without learning why it happened. The constraint is visibility rather than capability. Nobody running those jobs is being careless; the architecture simply keeps no account of what it did to itself, and that account cannot be recovered afterwards. It has to be built into how the model learns.

03

### What we are doing about it

Opening the box for the people who already pay for what it hides. On CIFAR-10 and CIFAR-100 the architecture names a destroyed component two steps after the damage, where a standard network offers nothing to inspect. The aim is that a failed run becomes a diagnosis rather than a rerun. How far ahead of the loss curve the signal fires, which decides how much compute that saves, is the next measurement. The same record points further: a network that can show what it took from each source is one a custodian of regulated data could defensibly train, and that is the horizon. The mechanism is published so it can be checked, and the release is committed in the licence rather than promised in a blog post.

**THE FOUNDER**

### Founded by Rokib Al Dhin Raadh, the inventor of ORMAS.

Rokib Al Dhin Raadh founded Oxiedo and leads it as CEO. He is the inventor of ORMAS, the training architecture the company licenses: a neural network that records every change it makes to itself while it trains, names the part that broke, and repairs it.

He started on the question in 2023: can a neural network give a truthful account of what it does to itself, while it does it? He spent 2024 and 2025 on research, the first attempt failing against its own destruction suite, and reached the first working version on 11 July 2026. He designed the architecture, wrote the code, ran every experiment and wrote the paper, which has been public since 1 August 2026. On 30 September 2026 his paper on the stability theory behind it was accepted for a poster at DeepMath 2026, the Conference on the Mathematical Theory of Deep Neural Networks.

Before ORMAS he ran a twelve-month AI-run e-commerce experiment. He is the person who signs the licence and answers for every claim on this site.

Rokib Al Dhin Raadh

Founder & CEO · Oxiedo

- **Built** — ORMAS: the architecture, 16,316 lines of code, and all 383 controlled experiments
- **Paper** — Sole author, [ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction](https://doi.org/10.5281/zenodo.21730363) (preprint, 1 August 2026)
- **Accepted** — [Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics](/technology#deepmath), poster at DeepMath 2026
- **Talk** — [When the Update Is Not a Gradient](https://www.youtube.com/watch?v=R75wEi3Ti-M), Cohere Labs Open Science Community
- **Reviewer** — NeurIPS 2026, Trustworthy AI for Good workshop
- **Before** — A twelve-month AI-run e-commerce experiment
- **On X** — [@Raad_X_](https://x.com/Raad_X_)

> Cohere Labs Open Science Community · ML Math — When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network Training — Rokib Al Dhin Raadh · [Watch on YouTube](https://www.youtube.com/watch?v=R75wEi3Ti-M)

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

  #### A legal footing, and the pursuit of regulated data begins

  The research reaches the point of needing a legal person behind it, something that can hold an agreement, take a payment and issue a licence, so it gets one, named in full in any agreement. The work was then put in front of machine-learning practitioners and people working inside the regulated sectors, for feedback on what a custodian would need before releasing any data: a calibrated bound, a record that survives an audit, a named counterparty who will stand behind both. That feedback shaped the architecture more than any benchmark did.

4. 11 July 2026

  #### The first version that works

  The trainer rewritten and the architecture reconstructed, the suite that destroyed the previous version is cleared for the first time. Not a refinement of the earlier attempts. A different construction, arrived at after the earlier ones had been taken as far as they went and abandoned.

5. 1 August 2026

  #### The architecture reaches maturity

  The complete system: 383 controlled experiments across four architecture families, 67 archived runs reproducible from seed, and 16,316 lines of instrumentation. Every result on this site was measured on or after this date. It is worth being exact about the timing, because it explains the rest of the position. Before that date there was nothing here an institution could have been sold, and selling it anyway would have broken the operating principle below that says nothing ships while a known defect is open.

6. 30 September 2026

  #### Accepted at DeepMath 2026

  The stability analysis behind ORMAS, “Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics”, is accepted for a poster at DeepMath 2026, the Conference on the Mathematical Theory of Deep Neural Networks, held in Columbus, Ohio on 29–30 October; it is presented on 30 October. It is the first time the work has been reviewed and accepted outside the company.

7. Now

  #### Licensing is open, and the next measurement is named

  The architecture, the results and the reasoning are released in full on publication, and what is sold is not the research but a licence to the accountability it produces. ORMAS is offered to ML teams as training infrastructure, starting read-only on their own training stack, and pre-bookings for training runs are being taken. The measurement that decides how much training compute this saves comes next: how far ahead of the global loss curve the per-component signal fires. Transformer scale follows it. Neither has been measured yet, and both are stated here before anyone has to ask.

**ACCOUNTABILITY**

### A licence has to have a name on it.

Rokib Al Dhin Raadh

Founder & CEO

- **Accountable for** — The calibrated bound, the record behind it, and every claim published against either.
- **Background** — Technical founder. Before ORMAS, ran a twelve-month AI-run e-commerce experiment.

A custodian deciding whether to release regulated data asks for three things before anything else: a calibrated bound, a record that survives an audit, and a named counterparty who will stand behind both.

The first two are architecture. The third is not something an architecture can supply. A published mechanism has no counterparty of its own, and a bound with nobody behind it cannot be entered into a filing or defended in a review. What a licence adds to a published mechanism is a person who signs the declaration and answers for it when a regulator, an auditor or an opposing expert puts it under pressure.

Rokib Al Dhin Raadh is that person here. The architecture, the results published against it and every run where it loses are attributable to one named person, the founder and CEO, and every archived run behind them regenerates from seed, so the claim can be checked rather than taken on trust. Corrections are issued under the same name as the original claim.

That is a deliberate structure rather than a stage the company is passing through. Accountability distributed across a vendor is accountability nobody can locate, which is the reason a compliance function asks who signs before it asks how the method works. A licence that function can rely on names someone, and this one does.

**HOW WE OPERATE**

### Six decisions that shape everything else.

Each of these costs something. They are listed because a company is what it does when the decision is expensive, and because every one of them is checkable against the rest of this site.

1. 01

  #### Publish the mechanism, licence the accountability

  The architecture and every experiment behind it are released on publication and free for research from that day. The intention is to contribute a fact to this field rather than an opinion: measured, reproducible, and checkable by anyone who cares to check it, which is why every experiment regenerates from seed. Credibility here rests on results anyone can reproduce, and a permanently closed method is worth less to a validator, not more. If the result is wrong, the field establishing that quickly is the better outcome.

2. 02

  #### Watch before touching anything

  The read-only mode is not a stripped tier, it is the default posture. Nobody sensible lets an unproven system modify weights inside a run that costs six figures, and the product does not ask them to.

3. 03

  #### Nothing ships while a known defect is open

  The modification record currently exists in three incompatible shapes in three code paths, and one of them silently drops compliance fields. A compliance artefact assembled from three incompatible records is not a compliance artefact, and that closes before anything is sold on it.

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

FAIL:

Lost to a plain CNN at every noise level tested.

FAIL:

Under weight-perturbation shock, the plain CNN recovered better.

FAIL:

The correction mechanism never triggered once across 42 runs.

FAIL:

The ablation arms were indistinguishable from the full system.

The logs were kept rather than deleted. The trainer was rewritten, the architecture reconstructed, and the suite that broke the first version became the standard the second had to clear.

The evidence base is adversarial, not confirmatory. That is the answer to anyone asking whether the results were selected after the fact.

Where this stands today

- **Built** — 16,316 lines across 85 files. 383 controlled experiments, four architecture families, 67 archived runs reproducible from seed.
- **Evidence** — 383 controlled experiments across four architecture families, every run regenerating from seed.
- **Stage** — The architecture is complete, and ORMAS is open for pre-booking as training infrastructure for ML teams.
- **The binding constraint** — No clinical, biological, financial or defence data has ever touched this system. Every result is CIFAR-10 or CIFAR-100.
- **What comes next** — The lead time of the per-component signal over the global loss curve, then transformer scale.

**WHAT WE ARE LOOKING FOR**

### We are hiring across research, commercial and regulatory.

A research engineer, a commercial lead, a dataset partner, and two single consultations that between them unblock the largest part of the product. The commitment shape is stated on each one, because some of them are not jobs.

[See the open roles](/careers)

[Read the research](/technology)

Entity

Oxiedo · The contracting entity is named in full in any agreement

Contact

Every message is read by a person and answered within a few days.

[Get in touch →](/contact)
