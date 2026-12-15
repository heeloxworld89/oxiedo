# The Oxiedo Manifesto: opening the black box of neural networks

- **URL:** `/manifesto`
- **Page title:** The Oxiedo Manifesto: opening the black box of neural networks
- **Meta description:** The Oxiedo manifesto by founder Rokib Al Dhin Raadh, a statement of direction: why training compute comes first, how far the work has come, and the moonshot beyond.

---
MANIFESTO

## We are opening the black box of neural networks.

A network that cannot say which part of it failed has to be trained again. We are building one that can, so ML teams stop paying twice for the same training.

Transparency is how. Compute is where it pays first. Data that cannot be used today is where it pays most. Learning that never has to stop is where it leads.

A statement of direction, not a product description. What Oxiedo builds and offers today is on [Technology](/technology) and [Compute](/compute); what it has measured, including every run where it loses, is in[the results](/technology#results).

I

**THE BLACK BOX**

### A network that fails cannot say where.

Neural networks fail opaquely, and not because anybody built them carelessly: global backpropagation diffuses every error signal across every parameter at once, so precise fault localisation is mathematically unavailable.

This was never a tooling failure. The quantity was not being withheld. In a network where every gradient touches every parameter, there is no component whose behaviour can be isolated from the aggregate, so there is nothing for a question to be put to. The trail does not go cold. It was never laid.

For a decade the field has attacked this as an inference problem, asking what a trained network must have been doing. We treat it as a construction problem, and ask what a network would have to be built like in order to be able to say.

Transparency is not something to recover from a finished network. It is something to build into how the network trains.

ORMAS, the training architecture Oxiedo builds, rests on one architectural decision: bounding each node's local gradient chain to exactly four operations, which keeps every component individually addressable for the whole run. The network then writes its own account as it trains, rather than leaving a second procedure to estimate one afterwards.[The bounded chain, in full](/technology#architecture), is on the technology page.

II

**WHAT WE WORK ON NOW**

### First, the cost that is already on an invoice.

Every organisation that builds with machine learning now trains models, from large language models to small domain-specific builds, and every one of them pays for the compute. A training run is the most expensive thing most AI organisations own, and it is supervised by the one instrument that cannot see inside it. When a run breaks, the loss curve, the gradient-norm chart and the checkpoint all report the same thing at the same time: something went wrong. None of them names which part, or when it started. So the only safe remedy is to discard everything since the last checkpoint and train it again. The same training is paid for twice.[The figures large runs publish about themselves](/compute#evidence) are on the compute page.

That is why we start here. The person who owns the training run does not need to be convinced the problem exists: they lost money to it recently, they can name the run, and they can find the invoice. The budget is compute, not governance and not compliance. A component that names itself when it fails is worth something on the first run, without waiting for a regulation or a contract to change.

The aim is precise. A run that breaks is diagnosed by component instead of rewound and rerun, so a rollback is sized by the steps that did the harm rather than by the checkpoint interval. That saving is the goal and the mechanism, not yet a result. How far ahead of the loss curve the signal fires, which decides how much compute is saved, is the next measurement.

The black box was never one problem. It is two questions that were given one name.

Where we have made progress

#### What did this model do to itself?

Which component failed. At which step. By how much. Inside what declared limit. This is not a question about meaning. It is a question about accounting, and once each component's learning path is bounded, the network answers it during training.

Open

#### What does this model know?

What a given component encodes. Which concepts live where. Why this input produced that output. Mechanistic interpretability works on this seriously, and it is genuinely hard. Nothing we have built closes it, and we do not claim it.

So we have not opened the black box. We are opening it, starting with the question an account can answer.

III

**HOW FAR WE HAVE COME**

### Measured, with the boundary stated in the same place.

Across 383 controlled experiments on four architecture families, every run reproducible from seed, the network names its own failures. When two components were destroyed mid-run, both were named two steps later. When a layer was surgically zeroed on a network that had reached 85.1%, it was diagnosed within one epoch and recovered to 80.3%, where a parameter-matched standard network stayed at 10.0% on every seed. Through a sequential task shift with no replay buffer, it retained 94.6% of the first task against 47.3% for a standard ResNet-18. The stability analysis behind it was presented as a poster at DeepMath 2026.

Every one of those results is on CIFAR-10 or CIFAR-100. Transformers are a stated target, not a demonstrated result. Three published runs finish behind the baseline, and on one rerun a plain reset recovered better than ORMAS; all of it is named next to the wins. The conditions for every figure, and every run where it loses, are on [the technology page](/technology).

IV

**BEYOND COMPUTE**

### Transparency is the advantage nobody else has.

Compute is where the account pays first. It is not where it pays most. A network that can account for itself does not make a better prediction. It makes the prediction admissible, and it makes the data behind the prediction releasable.

Opacity is the single property standing between deep learning and every domain that requires an account of a decision before it will accept the decision. Not a performance ceiling, but an admissibility one. Each of the bodies of data below is closed for the same reason, and it is an accounting gate rather than a capability one.

#### Medicine

A clinical model is frozen at authorisation, because updating it on the local population degrades what it knew about everyone else and because nobody can evidence what an update changed. Roughly 8% of authorised AI devices are permitted to change at all.

#### Finance

A model that cannot be audited component by component cannot be validated, and one that is not validated is not deployed. Institutions retrain on a schedule and book the destroyed prior-regime knowledge as a cost of doing business.

#### Safety-critical systems

Software entering a controlled environment must be able to account for its own behaviour. "It modified itself and we cannot say how" is not a finding that gets remediated. It ends the programme, and correctly so.

#### Data owned by someone else

Contracts increasingly require deletion of training data from model weights, with written attestation. The only exactly compliant method is retraining from scratch, and prevailing practice is to disclose that deletion is not feasible.

#### The clocks

Accounting for what a model did with its training data is becoming statutory, with dates attached. Three separate regimes now require of a trained model something standard architectures cannot produce.

- EU AI Act · Article 12

  Annex III applies from 2 December 2027

  High-risk AI systems must keep automatic, immutable records of events across the system lifecycle.

- SR 26-2 · SS1/23

  In force

  The interagency guidance that replaced SR 11-7 in April 2026 keeps the disciplines that matter: model inventory, independent validation and documented change control.

- GDPR · Article 17

  In force

  The right to erasure is being enforced against trained models, not only against databases.

An architecture cannot be retrofitted into a model that has already been trained. An institution that begins the architecture question after the date is not late by a quarter; it is late by a training cycle.

#### When the record is written

The market for governing models splits on one question: when was the record written? Model-risk management is bought today from vendors who begin work after the run has finished, on a model that has already made up its mind. They do that job well, and they are complements rather than casualties. None of them claims to account for what training did to the model, and none was built to be present while it happened. A method that starts after the run has ended cannot produce that record, however well it is built. It is a property of when the work happens, not a verdict on how well it is done.

#### Other jobs for the same account

A part that has a name can be watched while it trains, protected when it starts to fail, corrected inside a limit declared in advance, tied back to the data that produced it, and taken out when a contract says it has to go. Several directions follow from that, and we describe them as directions rather than as products. The same account could separate mislabelled data from data that is merely hard. It could keep a signed, timestamped record of every change a model made to itself, diffable against the version last approved. It could remove a named source's contribution without retraining from scratch, record each party's contribution to a federated model before the averaging step destroys it, and bound a retrain inside a limit declared in advance.

None of these is claimed as a result today. Each waits on the same thing the compute work is building: a network that keeps its own account.

V

**WHAT WE HOLD OURSELVES TO**

### Four commitments, each checkable against the rest of this site.

1. 01

  #### Publish the mechanism

  The preprint is public, and the research release that follows it, the code and every experiment behind it, is free for research from that day. Credibility here rests on results anyone can reproduce, which is why every experiment regenerates from seed. If the result is wrong, the field establishing that quickly is the better outcome.

2. 02

  #### Watch before touching anything

  Read-only is the default posture, not a stripped tier. Nobody sensible lets an unproven system modify weights inside a run that costs six figures, and nothing we build asks them to.

3. 03

  #### State the limit before it is found

  Every run where it loses is published: adversarial weight injection (−1.0 pp), a 100× weight explosion (−0.9 pp), and ResNet-18, where an uninstrumented network recovers slightly better (92.3% vs 91.6%). Being exact about our own limit is the position rather than a caveat on it.

4. 04

  #### Focus

  One problem first: the training run that breaks where nobody can see. The wider horizon stays in view, on this page, and it is reached by doing the first job well rather than by announcing the rest.

VI The moonshot

### If the black box opens, learning *leaves the data centre.*

Today a neural network is trained once, in a data centre, and then frozen. Not because learning after deployment is useless, but because nobody can watch it: an unattended update can forget what the model knew, a unit can die without a sign, and nobody can say afterwards what the update changed. Opacity keeps learning in one building.

A network that keeps its own account removes the reason. If every component reports its health and every change is recorded and bounded, training can run where the model is used: on a cluster, on a chip, on a person. What follows is ambition, stated as ambition, with what has to be true first written beside every part of it.

- 945 TWh

  a year of data-centre electricity projected by 2030, roughly double today

  IEA

- 2.4× a year

  growth in the cost of training a frontier model since 2016

  Epoch AI

- 419 in 54 days

  unexpected interruptions on one frontier pre-training run

  Llama 3

- 57.7 million

  people living with a limb amputation from traumatic causes (2017)

  McDonald et al.

Where an account that trains with the network can take learning

1. 01 — A cluster — Training paid for once

2. 02 — Every network — Learning that never stops

3. 03 — A chip — Learning where it is used

4. 04 — A person — A limb that learns its wearer

1. 01

  #### Training that is paid for once

  - **Today** — The cost of training a frontier model has grown about 2.4× a year since 2016, and data centres are projected to use about 945 TWh of electricity a year by 2030. On one frontier pre-training run, 419 unexpected interruptions were logged in 54 days.
  - **Opened** — A run that names the part that broke is repaired at the step it broke instead of rewound to a checkpoint. The ambition is plain: training under ORMAS becomes the least expensive way to reach a finished model, because no part of it is paid for twice.
  - **First** — Lead time over the loss curve, then transformer scale. Neither is measured yet.

2. 02

  #### Networks that never stop learning

  - **Today** — Deep networks trained continually lose the ability to learn until they perform no better than a shallow network, a decline the authors tie to dead units and runaway weights. So models are trained once and frozen.
  - **Opened** — A network that names a unit as it dies can revive it inside a bound and keep learning for as long as it is used. The theory is already in our second preprint: a dead BatchNorm–ReLU unit cannot be revived by redrawing its filter alone, and resets that respect a dwell time keep training stable.
  - **First** — Shown on two-task CIFAR sequences (94.6% of the first task kept, no replay). Long task sequences have not been run.

3. 03

  #### Hardware that learns where it is used

  - **Today** — Training on the device itself is an open research problem: a microcontroller has kilobytes of memory, and backpropagation needs far more of it than inference. Neuromorphic chips such as Loihi 2 already carry on-chip learning in research settings.
  - **Opened** — A device that trains in the field has no engineer watching the run. A network that reports the health of every component is that engineer: it can say when a part of itself has failed, and stop, roll back or repair that part alone.
  - **First** — Nothing here has run on embedded or neuromorphic hardware. Per-component accounting first has to fit the memory budget of the device.

4. 04

  #### A prosthetic arm that learns its wearer

  - **Today** — 57.7 million people live with a limb amputation from traumatic causes, and reported rejection of upper-limb prostheses runs from roughly a third to almost half of users. Muscle and neural signals drift, so decoders need recalibrating; intracortical decoders are typically retrained every day. Learning on a person already works in research: one speech neuroprosthesis held 97.5% accuracy over 8.4 months.
  - **Opened** — A limb that trains in real time with the person wearing it, on the device, where every change the decoder makes to itself is recorded and bounded, and a component that drifts or dies is named and repaired before the wearer feels it. It is also the shape of a medical device that is allowed to change after authorisation, which today roughly 8% are.
  - **First** — Oxiedo does not build prosthetics and makes no clinical claim. This needs real-time training on the device, clinical partners and regulatory clearance, and none of them exists yet.

5. 05

  #### The layer everything else is built on

  - **Today** — Every lab, start-up and device maker that trains a model rebuilds the same monitoring, debugging and audit tooling around a core that cannot account for itself.
  - **Opened** — A network that keeps its own account turns that account into infrastructure: the one record that training, deployment, audit and repair all read from. The aim is for ORMAS to be that layer for every team that trains anything, from a frontier run to a chip in a limb.
  - **First** — The aim is for ORMAS to attach to any model. Whether a network not built under it keeps enough component independence is the wrapper-viability measurement, not yet run.

Every horizon is the same account, carried further. Compute is where it is proven and paid for first.

Each part of the moonshot waits on one property: a network that can say which part of it changed, by how much and at which step, while it trains. Teams that already know what a failed run costs are where that property is earned. None of the five is a result today.

#### Sources for the figures in this part

- [IEA, Energy and AI (2025): data-centre electricity to 2030](https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai)

- [Cottier et al., The rising costs of training frontier AI models (Epoch AI, 2024)](https://arxiv.org/abs/2405.21015)

- [The Llama 3 Herd of Models (2024): interruptions during pre-training](https://arxiv.org/abs/2407.21783)

- [Dohare et al., Loss of plasticity in deep continual learning, Nature (2024)](https://doi.org/10.1038/s41586-024-07711-7)

- [Machine Learning for Microcontroller-Class Hardware: A Review (2022)](https://arxiv.org/abs/2205.14550)

- [Real-time Continual Learning on Intel Loihi 2 (2025)](https://arxiv.org/abs/2511.01553)

- [McDonald et al., Global prevalence of traumatic non-fatal limb amputation (2021)](https://pubmed.ncbi.nlm.nih.gov/33274665/)

- [Current rates of prosthetic usage in upper-limb amputees (2021)](https://pubmed.ncbi.nlm.nih.gov/33377803/)

- [Bishop et al., self-recalibrating classifiers for intracortical BCIs, J. Neural Eng. (2014)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4393645/)

- [Card et al., An accurate and rapidly calibrating speech neuroprosthesis, NEJM (2024)](https://pubmed.ncbi.nlm.nih.gov/39141853/)

The claim is not that a network can now be read. It is that a network can keep its own account as it trains, and that the account is worth something on the first run.

[Rokib Al Dhin Raadh](/about#founder), Founder & CEO · Oxiedo · First published 14 December 2026

[Start a conversation](/contact)

[Where training compute goes →](/compute)

[The research →](/technology)
