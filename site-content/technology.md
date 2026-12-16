# How ORMAS works: per-component failure attribution

- **URL:** `/technology`
- **Page title:** How ORMAS works: per-component failure attribution — Oxiedo
- **Meta description:** How ORMAS bounds each node's gradient chain so a network names the part that broke in training: the architecture, 383 experiments, and what is not established.

---
THE TECHNOLOGY

## How ORMAS works. Transparency is the mechanism; not paying twice for training is the first use.

+70.3 pp

Percentage points (pp) recovered from catastrophic structural collapse, where a parameter-matched baseline is permanently dead

383

Controlled experiments across four architecture families, every run reproducible from seed

DeepMath

The stability analysis was presented as a poster at DeepMath 2026, on 30 October 2026

3

Published runs where ORMAS loses to the baseline, named on this page next to the wins

The research behind every number on this page

Every figure below comes from the preprint, and each result cites the table or section it comes from. The stability analysis behind it was presented at DeepMath 2026, and a second preprint sets out the theory of resetting dead units.

Presented · DeepMath 2026 · Poster

### Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics

[Rokib Al Dhin Raadh](/about#founder) · Conference on the Mathematical Theory of Deep Neural Networks · Columbus, Ohio · Presented 30 October 2026 · Not yet public; linked here when DeepMath releases it

[About DeepMath 2026](https://deepmath-conference.com/)

Preprint · Zenodo · 1 August 2026

### [ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction](https://doi.org/10.5281/zenodo.21730363)

[Rokib Al Dhin Raadh](/about#founder) · Sole author · 47 pages · The full method, all 383 experiments and every run where it loses · DOI 10.5281/zenodo.21730363

[Read the paper](https://doi.org/10.5281/zenodo.21730363)

[Download PDF](https://zenodo.org/records/21730363/files/ORMAS_preprint.pdf?download=1)

Preprint · Zenodo · 20 November 2026

### [Dead BatchNorm–ReLU Units Need Resets: Dwell-Time Practical Input-to-State Stability for Gradient Descent with Repair](https://doi.org/10.5281/zenodo.24406555)

[Rokib Al Dhin Raadh](/about#founder) · Sole author · Why a dead BatchNorm–ReLU unit cannot be revived by redrawing its filter alone, and when resets keep training stable · On CIFAR-10 (3 seeds), a dead block stays at chance (10.00%) after a filter-only redraw and recovers to 81.2 ± 0.7% when only BatchNorm is reset · DOI 10.5281/zenodo.24406555

[Read the preprint](https://doi.org/10.5281/zenodo.24406555)

> Cohere Labs Open Science Community · ML Math — When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network Training — Rokib Al Dhin Raadh · [Watch on YouTube](https://www.youtube.com/watch?v=R75wEi3Ti-M)

The first use of this technology is the training run that fails where nobody can see. When a run breaks today, the loss curve says that something went wrong and nothing about what, so the usual remedy is to rewind to a checkpoint and pay for the same training again. A network that can name the component that broke turns that rerun into a diagnosis. Everything below is the work of building a network that can.

Neural networks fail opaquely, and not because anybody built them carelessly. Global backpropagation diffuses every error signal across every parameter simultaneously, so precise fault localisation is not difficult; it is mathematically unavailable. When a layer dies mid-training, what a practitioner observes is a collapsed loss curve and no mechanism whatsoever for identifying which component failed, when, or why. The same property is why no model can say which of its parts came from which source of data.

It is worth being precise about the size of this. Every team that trains a model pays for compute, and every failure it cannot localise is paid for at least twice. The same opacity also keeps the most valuable data out of training altogether, because a model that cannot account for itself cannot be handed data that belongs to somebody else. That second consequence is the longer horizon, and[the manifesto](/manifesto) sets it out.

For a decade the field has attacked this as an inference problem, asking what a trained network must have been doing. We treat it as a construction problem, and ask what a network would have to be built like in order to be able to say.

The bet

Transparency is not something to recover from a finished network. It is something to build into how the network trains.

One architectural decision, bounding each node's local gradient chain to exactly four operations, makes per-component attribution something the network computes on its way past, rather than something a second procedure estimates afterwards.

**WHERE THE FIELD STANDS**

### The main line of attack is reverse-engineering, and it is honest about its own difficulty.

This is not a claim that the work is bad. It is careful work on a genuinely hard problem, and the summary below is drawn from that literature's own account of itself.

1. 01

  #### The dominant approach reverse-engineers a finished network

  Mechanistic interpretability sets out to recover the algorithms a trained network implements and translate them into something a person can follow. It is a serious research programme and it has produced real results.

2. 02

  #### Its own literature questions whether the goal is reachable

  Published surveys record that many researchers doubt the ambition is achievable at scale, and that current work remains confined to toy models or to small fragments of larger networks.

3. 03

  #### There is no agreed way to tell a true explanation from a plausible one

  With no unified evaluation, results rest on human interpretation, which leaves open the question of whether an explanation reflects the computation or is an artefact of the narrative imposed on it.

4. 04

  #### And the substrate resists the question

  A single unit routinely encodes several unrelated features at once. There is no clean correspondence between the parts of the network and the concepts anyone wants to ask about.

All four difficulties share a cause: the account is being reconstructed after the network has already made up its mind, by a separate procedure that can itself be wrong. Constrain the network during training and the account stops being a reconstruction.

**THE ARCHITECTURE**

### Three signals, five layers of telemetry, one bounded chain.

The whole mechanism, named. Everything on this page follows from the second signal being bounded to four operations.

Standard architecture

one node

1. op

2. op

3. op

4. op

continues through every remaining layer

The path from one parameter to the loss runs through everything downstream. It has no fixed length, so per-node attribution cannot be computed — only estimated afterwards, by a separate model, which is what every interpretability tool is.

ORMAS

one node

1. LayerNorm

2. Linear

3. PReLU

4. Linear

loss

measured, not estimated

Four operations, through a shared 4,416-parameter bottleneck. The chain cannot grow with the network, so the contribution of each node is read directly off the backward pass.

> The bound is the product — everything else on this site follows from the second row having a fixed length.

1. SIGNAL 1

  #### Global backpropagation

  Standard cross-entropy over the full network. Unmodified: the ordinary learning signal is left exactly as it is.

2. SIGNAL 2

  #### Per-node local loss

  Each node carries its own bounded chain of LayerNorm, Linear, PReLU and Linear, anchored through one shared low-rank bottleneck of 4,416 parameters. This is the health baseline.

3. SIGNAL 3

  #### Health-gated self-correction

  Eight diagnoses, each routed to its own treatment, each capped as a fraction of the component's own weight, mean-centred and logged.

Emitted natively, as a property of the forward and backward pass

L1

System health

Global optimisation trajectory, per epoch

L2

Component conflict

Per-node cosine similarity between the global and local gradient

L3

Spatial routing

Where each node attends

L4

Mechanistic ablation

An exact boolean tensor of every correction event

L5

Parameter attribution

Causal saliency through the bounded chain, per parameter

Gradient conflict between the signals is resolved by PCGrad projection (gradient surgery). Every continuous correction satisfies a mean-centring conservation constraint and is bounded by an Input-to-State Stability (ISS) argument under local strong convexity: a repair that is not a gradient step is treated as a bounded disturbance, and ISS says how much of it training can absorb and still settle. The observed correction rate is consistent with that bound, which is the part that matters: the stability argument is testable, and it was tested.

**THE FIRST RESULT, REPLAYED**

### The recovery result, as it was recorded.

The first of the six results below, played back from its archived run. Two parameter-matched networks, trained identically; at epoch 101 two convolutional stages are destroyed. Nothing is computed here — every value is the value recorded during that run, and the run identifier and seed are on screen.

**A neural network is damaged partway through training.** The version on the right names which parts broke, two steps later, and repairs itself. The one on the left cannot say anything about it, and never will.

[The full replay page](/black-box) carries the other three scenarios, including the adversarial injection where this architecture finishes behind the baseline.

**WHAT IS PUBLISHED**

### Six results, and the conditions each was measured under.

> Four results, one scale — ORMAS — Parameter-matched baseline

Two further results do not share this scale and are not forced onto it. Under 40% label noise the architecture decayed 2.5 pp from peak against 7.8 pp for standard training. On a 50-node graph at 30% noise it stayed stable through 22,014 attributed corrections, where standard training returned NaN and stopped.

#### Read the full technical summary

The neural network black box is not an inherent property of deep learning—it is a mathematical consequence of global backpropagation, where a single entangled error signal renders mid-training structural collapse invisible. We show that structurally isolating gradient chains to bounded 4-operation local paths transforms a standard neural network into a transparent, self-correcting system. Our protocol, ORMAS, extends backpropagation with a per-node local loss anchored through a capacity-constrained shared bottleneck and a health-gated self-correction mechanism that autonomously diagnoses and repairs structural pathologies in real time. Gradient conflicts between signals are resolved via PCGrad projection, and all continuous corrections satisfy a mean-centering conservation constraint, bounded by an Input-to-State Stability (ISS) convergence analysis under local strong convexity. The architecture natively emits five layers of causal telemetry—from system-level health to exact per-parameter attribution—as physical properties of the forward and backward pass, not post-hoc approximations. Empirically, correction frequency decays from 4.2 to 0.05 per epoch as the network stabilizes, consistent with the predicted ISS bound. Across 383 controlled experiments on four architectures (FC-DAG, CNN, Fat CNN, ResNet-18), ORMAS matches standard baselines on clean data while limiting accuracy decay under 40% label noise to 2.5 percentage points versus 7.8 for standard training. Under catastrophic mid-training structural collapse, ORMAS autonomously recovers to 80.3 ± 1.6% accuracy where parameter-matched baselines permanently collapse to 10.0% across all independent initializations. Under sequential task shift with no replay buffer or modularity constraint, the network self-organizes into partially factorized internal representations, achieving 58.8% mean zero-shot compositional accuracy on novel combinations versus 25% chance. These results establish architectural transparency as a structural prerequisite for autonomous robustness.

From the preprint by [Rokib Al Dhin Raadh](/about#founder), founder of Oxiedo:[ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction](https://doi.org/10.5281/zenodo.21730363)(Zenodo, 1 August 2026).

Written for a reader who works in this field. Every figure in it appears with its conditions above.

1. 01

  #### Recovery from catastrophic structural collapse

  +70.3 pp

  - **Condition** — Two of the three convolutional layers surgically zeroed at epoch 100, on a network that had reached 85.1%.
  - **Result** — Diagnosed within one epoch. Recovered to 80.3% ± 1.6% by epoch 195 through 85 individually attributed corrections, recovering 94% of lost performance.
  - **Baseline** — Parameter-matched standard CNN: 10.0% ± 0.0%, permanently, on every seed.
  - **Source** — [Paper §4.1–4.2, Table 1](https://doi.org/10.5281/zenodo.21730363)

2. 02

  #### Recovery from simultaneous full-hierarchy collapse

  +60.8 pp

  - **Condition** — Every convolutional stage zeroed at once, rather than two of the three.
  - **Result** — Recovered to 70.8% ± 2.2% across three seeds; 72.9% on the seed shown in the replay.
  - **Baseline** — Parameter-matched standard network: 10.0% ± 0.0%, permanent.
  - **Source** — [Paper Table 2](https://doi.org/10.5281/zenodo.21730363)

3. 03

  #### Retention through sequential task shift

  +47.3 pp

  - **Condition** — Task A then Task B, with no replay buffer, no task identifier and no modularity constraint.
  - **Result** — 94.6% of Task A retained across 3/3 seeds. Zero-shot 4-way compositional accuracy of 58.8% against 25% chance. The factorisation was not designed, it emerged from gradient conflict.
  - **Baseline** — Standard ResNet-18 retained 47.3%.
  - **Source** — [Paper §4.4, Table 3](https://doi.org/10.5281/zenodo.21730363)

4. 04

  #### Degradation under label noise

  +5.3 pp

  - **Condition** — 40% symmetric label noise across 200 epochs.
  - **Result** — −2.5 pp from peak, without ever being told the data was corrupted.
  - **Baseline** — Standard training: −7.8 pp.
  - **Source** — [Paper §4.2](https://doi.org/10.5281/zenodo.21730363)

5. 05

  #### Numerical stability at graph scale

  Stable vs. NaN

  - **Condition** — A 50-node fully-connected DAG at 30% continuous label noise, 200 epochs.
  - **Result** — Stable throughout, via 22,014 autonomous corrections, each attributed and bounded.
  - **Baseline** — Standard training returned NaN.
  - **Source** — [Paper, supplementary Table S2](https://doi.org/10.5281/zenodo.21730363)

6. 06

  #### Insensitivity to the one hyperparameter that matters

  <0.8%

  - **Condition** — Bottleneck dimension varied across a 16× range.
  - **Result** — Accuracy variance below 0.8%. The correction mechanism compensates for capacity imbalance rather than requiring it to be tuned away.
  - **Baseline** — —
  - **Source** — [Paper §4.3](https://doi.org/10.5281/zenodo.21730363)

All results on CIFAR-10 and CIFAR-100. Each figure carries its error bars and seed count in[the paper](https://doi.org/10.5281/zenodo.21730363), alongside the reproducibility checklist and the scripts that regenerate every run.

**BEYOND COMPUTE**

### The same account is what locked data is waiting for.

Medicine, finance, safety-critical systems and every use of data the trainer does not own are closed to deep learning for one shared reason, and it is not accuracy. The data behind them cannot be handed to something that will not say what it did with it. A network that can account for itself structurally does not make a better prediction; it makes the prediction admissible, and in time the data behind it releasable. That is the horizon rather than the first use, and [the manifesto](/manifesto) sets out why it still matters.

**WHAT WE ARE BUILDING**

### The completed architecture names a broken component. The next result names the data that broke it.

The current system's diagnostic vocabulary has one subject: the component. Every treatment it applies answers the question *what is wrong with this part?* But the most common thing that goes wrong in real training is not a broken part. It is data actively damaging a part that is working correctly, and there is no verb for that yet.

The programme underway supplies it. What follows is stated as objectives and constraints rather than as a method: the mechanism is the intellectual property, and it stays in the building until it is released on our own terms.

1. 01

  #### Name the data, not only the component

  The published system resolves to a component: which part failed, when, by how much, under what limit. The next result resolves one level further, to the specific training examples that damaged that component. That is the difference between knowing a part broke and knowing what broke it.

2. 02

  #### Turn corrupted data from a liability into a contribution

  Every established method for handling bad data decides what to discard, and discards the hard examples along with the wrong ones. The objective here is the opposite: corrupted data is kept, and it raises final accuracy rather than merely being survived.

3. 03

  #### Make a data source a nameable, removable object

  Once the system can attribute to data, what a model learned from one hospital, one desk, one assay run or one licensed corpus becomes an object with a name and a boundary — which is the precondition for separating it, bounding it, and removing it on request.

4. 04

  #### Hold three constraints while doing it

  What ships stays one network of unchanged shape and unchanged inference cost. On clean data the system is identical to the published one, so nothing is paid for capability that is not being used. And every structural decision remains derivable from the logged record, because an audit trail that needs a second opaque system to explain it is not an audit trail.

**HOW IT GETS DE-RISKED**

### Four measurements decide the rest of this.

Each is falsifiable, each carries a written prediction against it, and each runs on hardware already in the building. The uncertainty in this programme is not spread across years of research. It sits in four measurements, and one of them is free.

1. 01

  Archive analysis

  The weak form of the central question, answered on a laptop against 67 archived run records. It costs nothing and nobody has done it.

  Zero GPU

2. 02

  Monitoring lead time

  How many steps ahead of a visible degradation in global loss per-component health crosses its own threshold. This is the measurement that decides how much training compute a component-level signal saves: the earlier it fires, the less of a run is rewound.

  8.4 GPU-hr

3. 03

  Wrapper viability

  Whether a model we did not train retains enough component independence for the attachment to work. The aim is for ORMAS to attach to any model; this decides how close the first version gets.

  ~1 GPU-day

4. 04

  The separation study

  Whether inter-component disagreement separates mislabelled data from data that is merely hard. A first pilot was negative (see where it loses); the study must beat plain per-sample loss by 0.03 AUROC and is published either way. Decides whether attribution can reach from a component to the training examples that damaged it.

  ~20 GPU-hr

None has been run. A negative result on any of them narrows the programme rather than ending it: what the completed architecture already does depends on none of the four.[What lead time decides](/compute#cp-boundary-title), and why the compute saving is stated as an aim, is set out on the compute page.

The intellectual property position

The preprint is already public. The research release that follows it, the code and the full experimental archive, will be reproducible and free for research and teaching, permanently. That commitment is written into the licence rather than promised. The release is how the results are checked; what is held is described below.

What is held is the programme above: the mechanism by which attribution extends from components to data, the artefact format, the calibration procedure that turns a general bound into a validated one for a specific deployment, and the record a team accumulates by running it. The first is a trade secret until we release it on our own terms. The last cannot be transferred at all, because it belongs to them.

**WHERE IT LOSES**

### Three published runs finish behind the baseline, one rerun favours a plain reset, and one pilot was negative.

A results page that shows only the wins is not a record. The first three are the published runs where a standard network does better, with the numbers from[the paper](https://doi.org/10.5281/zenodo.21730363)(Table 2 and supplementary §O) and the reason for each. The fourth is a later rerun on one seed, stated here because it bears on what is claimed, and the fifth is a pilot that came back negative. The adversarial run can be[replayed where it loses](/black-box?scenario=adversarial).

Adversarial weight injection

83.1% against the baseline's 84.1%: 1.0 pp behind. Crafted weights keep activation statistics looking normal while moving decision boundaries, which evades exactly what ORMAS monitors. No current mitigation.

Weight explosion (100×)

85.1% against 86.0%: 0.9 pp behind. Both networks recover almost at once; the paper reads it as ORMAS not over-correcting when the damage is mild.

ResNet-18, stages killed

An uninstrumented ResNet-18 recovers slightly better, blind: 92.3% against ORMAS at 91.6% (three seeds). ORMAS names the damage through 264 attributed corrections; the standard network says nothing about it.

A plain reset, on one seed

On a one-seed rerun of the headline lesion, a plain reset reached 83.3%, ORMAS 78.5% and ReDo 77.5%. ORMAS carries dropout and the plain reset does not, so the comparison is confounded. The claim is the detector and the record, not the repair; the repair question is settled by a five-seed rerun with matched dropout, which has not yet been run.

The separation pilot

A pilot tested whether disagreement between components flags mislabelled training samples. It was negative: AUROC ≈ 0.51, against ≈ 0.97 for plain per-sample loss. The architecture moved to parallel components because of it, and the full separation study must beat plain loss by 0.03 AUROC, published either way. Attributing damage to the data that caused it remains unmeasured.

**WHAT IS NOT ESTABLISHED**

### Stated here, in the same place as the results.

A research page that lists only what worked is a marketing page wearing a lab coat. These are the boundaries of the evidence, and they are the first thing a serious evaluator should be able to find. [How much compute it saves, and why that is unmeasured](/faq#compute-saving), is answered in the FAQ.

- Every result on this page is CIFAR-10 or CIFAR-100. No clinical, financial, biological or production data has been used.

- The architecture is demonstrated on fully-connected, convolutional and residual families. Transformers are a stated generalisation target, not a demonstrated result.

- Test-time distribution shift is an unrun extension. The health signal is computed from gradients and local losses, and at inference there are neither.

- Whether the signal survives at small n, meaning tens of examples rather than tens of thousands, is untested.

- How far ahead of the loss curve the component signal fires has not been measured, so how much training compute it saves is not yet established. That is the next measurement.

- Resetting a dead unit is not new. It is prior art (ReDo, ICML 2023, which resets dormant neurons; Continual Backprop, Nature 2024), and the code for both is open. What is claimed here is the per-component detector and the record, not the reset.

**The scope of the claim, stated exactly.** We do not claim state-of-the-art accuracy on clean benchmarks, and we do not claim to replace specialised noisy-label algorithms. The claim is that a single-network architecture can achieve competitive accuracy while providing mechanistically logged, per-component causal attribution that no prior single-network method offers, and that this structural transparency is what enables recovery from failures standard architectures cannot detect.

The claim is transparency. The accuracy gap is its evidence.

[Pre-book ORMAS for training](/contact?intent=pre-book#pre-book)

[See where the compute goes](/compute)

### Evaluating the mechanism?

Every engagement starts with one specific problem: a run that died, a run that degraded without anyone seeing why, a loss spike nobody could explain afterwards.

We reply within a few days. Every message is read by a person.

#### Talk to us about ORMAS

Bring one specific training failure. That is the whole first conversation.

Useful to bring

- The failure that currently cannot be diagnosed

- What it costs to find it by hand

[Start the conversation](/contact?intent=pre-book#pre-book)
