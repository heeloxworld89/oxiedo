# Oxiedo: open the black box, stop paying twice for training

- **URL:** `/`
- **Page title:** Oxiedo: open the black box, stop paying twice for training
- **Meta description:** ORMAS opens the black box of neural networks so ML teams stop paying twice for training: a failed run is diagnosed by component, not rerun.

---
[Accepted — DeepMath 2026 · poster · the stability theory behind ORMAS→](/technology#deepmath)

**ORMAS · OPENING THE BLACK BOX OF NEURAL NETWORKS**

## AI that can see inside itself, and fix what it finds.

- +70.3 — points recovered after a layer was destroyed mid-training

- 94.6%kept after learning a new task, with no replay

- 383 — controlled experiments, each reproducible from seed

Break it mid-training. It names what broke.

Two steps later, by name. Then it repairs itself.

A training run breaks where nobody can see it. The loss curve moves only after the damage is done and cannot name the part that failed, so the remedy is a rerun from the last checkpoint, and the same compute is paid for twice.

**ORMAS** opens the black box. Every component of the network reports its own health as it trains, so a failure is named by component, at the step it happened. We are building it so ML teams stop paying twice for the same training.

[Pre-book ORMAS for training](/contact?intent=pre-book#pre-book)

[Watch it heal itself](/black-box)

[Accepted — DeepMath 2026 · poster→](/technology#deepmath)

What a training team can see when a run goes wrong

- Loss curve — Something moved, once enough of the model degraded to shift the average.

- Gradient-norm chart — Something is large, somewhere in the model.

- Checkpointing — Where to resume. Never what to fix.

- Experiment tracker — What happened to the run, not inside the model.

None of them can name the part that broke. Not because a network is opaque, but because in a standard network every error signal reaches every parameter, so no part of it can be named.

What that costs today

- $15M

  Compute lost to restarts on one frontier run. Our estimate.

- 419

  Stops in 54 days on Llama 3 405B. One every three hours.

- 20+

  Loss spikes in one 540B run, each a checkpoint rewind.

- 129.3 — MWh

  Extra energy on a 65B run, spent recovering from spikes.

Published figures · $15M is our estimate from them

capability

ACCOUNT

One of the six capabilities the bounded chain makes possible.

Writes every change the network makes to itself as it happens: the component, the step, the diagnosis, the magnitude and the declared limit it stayed inside.

A by-product of the backward pass, not a log assembled afterwards.

[Read the page →](/technology)

capability

PROTECT

One of the six capabilities the bounded chain makes possible.

Gates a failing component out of the forward path while its health is low, so one damaged region cannot degrade the layers that follow it.

Switched off in read-only mode, like every correction.

[Read the page →](/technology)

capability

REPAIR

One of the six capabilities the bounded chain makes possible.

Applies a bounded, logged correction to the named component, inside a limit declared per diagnosis, rather than rolling the whole run back to a checkpoint.

Measured on CIFAR: +70.3 points recovered after a layer was destroyed mid-training.

[Read the page →](/technology)

capability

DETECT

One of the six capabilities the bounded chain makes possible.

Every component emits its own health signal as it trains, so a failure is named by component and step instead of inferred later from the loss curve.

Measured on CIFAR: two destroyed components named two steps after the damage.

[Read the page →](/technology)

capability

ISOLATE

One of the six capabilities the bounded chain makes possible.

Gives a named set of training samples capacity of its own, with the binding recorded, so what the network learned from them stays addressable.

A property of the architecture. The study that measures it has not yet run.

[Read the page →](/technology)

capability

SUPPRESS

One of the six capabilities the bounded chain makes possible.

Removes an isolated component so the model is trained on without it, with a bounded statement of what changed.

A property of the architecture. The study that measures it has not yet run.

[Read the page →](/technology)

> One unit of a neural network, opened · six capabilities Drag to turn it

What replaces it

- Keep the run

  Names the failed part. The aim: fix it, not rerun from the checkpoint.

- Silent decay

  A crash restarts in seconds. Silent decay is what this signal is for.

- Smaller rewinds

  The aim: roll back hundreds of steps, not thousands. Not yet measured.

- Read-only first

  Corrections off, full signal on. Nothing touches the weights.

The aim, and where an evaluation starts

Where the research stands

- [Measured · a destroyed component named two steps later, on CIFAR](/black-box)

- [Next · lead time over the loss curve](/technology)

- [Then · transformer scale](/technology)

**WHAT AN ML TEAM GETS**

### A training run that names the part that broke, at the step it broke.

Data, objective, training procedure and resulting model are unchanged. What changes is that each component of the network can account for itself while the run is still recoverable. The aim is direct: roll back the component that failed rather than the whole run, so the same compute is not bought twice. How much that saves depends on how far ahead of the loss curve the signal fires, and that is the next measurement.

What is delivered

01

#### A health signal for every component, every step

Each component carries its own bounded learning path, so it reports its own health as a by-product of the arithmetic the network is already doing. Nothing samples it, and no observer computes it from outside.

02

#### The record

Component, step, diagnosis, magnitude, and the declared limit it stayed inside. Instead of “the loss moved at step 40,200”, it reads: node 1, dead, step 39,493.

03

#### Read-only first

The diagnostics run with corrections switched off. The full signal is emitted and nothing touches the weights, so the first evaluation modifies nothing.

04

#### One line around the training loop

A context manager or callback, never a required base class. The signal exports to JSONL, a webhook, or the experiment tracker already in place.

05

#### The same model

Same architecture, same inference cost, no change to the serving path. Training overhead for the full system is measured at 1.35× on a graph backbone and 2.16× on a CNN; the read-only path has not been separately benchmarked.

06

#### On the team's own infrastructure

Runs inside the environment the team already trains in. No hosted tier, no metering, and no telemetry leaving it.

One architecture, evaluated first in read-only mode on the team's own infrastructure. Terms are agreed per organisation.

[Read the technology](/technology)

**WHAT IT COSTS**

### What a run nobody can see inside costs.

A training run is the most expensive thing most AI organisations own, and it is supervised by the one instrument that cannot see inside it. When something goes wrong, the loss curve, the gradient-norm chart and the checkpoint all report the same thing at the same time: something went wrong. None of them names which part, or when it started. These are the figures the field already publishes about itself.

The run

What happened

The figure

Llama 3 405B · 16,384 H100s

Unexpected interruptions in a single 54-day pre-training run, roughly one every three hours. Faulty GPUs caused 148 of them; HBM3 memory another 72.

419

interruptions in 54 days

The same run, priced

Our estimate. At 30-minute checkpointing, each interruption at that scale repeats roughly 4,096 GPU-hours of work; across 419 interruptions that is about 1.7M GPU-hours, priced below on-demand H100 rates. The run itself completed.

$15M

lost to restarts, estimated

One 540B-parameter run

More than twenty loss spikes, each requiring a checkpoint rewind and several hundred skipped batches. The published mitigation is to restart about 100 steps before the spike and skip 200–500 batches.

20+

loss spikes, each a rewind

One 65B-parameter run

Thirty additional days, spent entirely on recovering from loss spikes rather than on training.

129.3 MWh

of additional energy

Sources: [Meta · Llama 3 training interruptions (Tom's Hardware)](https://www.tomshardware.com/tech-industry/artificial-intelligence/faulty-nvidia-h100-gpus-and-hbm3-memory-caused-half-of-the-failures-during-llama-3-training-one-failure-every-three-hours-for-metas-16384-gpu-training-cluster); [Llama 3 interruption breakdown (Data Center Dynamics)](https://www.datacenterdynamics.com/en/news/meta-report-details-hundreds-of-gpu-and-hbm3-related-interruptions-to-llama-3-training-run/); [ZClip · adaptive spike mitigation for LLM pre-training](https://arxiv.org/html/2504.02507); [PaLM · loss spikes and checkpoint rewind](https://arxiv.org/pdf/2204.02311); [Characterization of LLM development in the datacenter](https://arxiv.org/pdf/2403.07648).

Every figure above has the same cause. The instrument reports the symptom, after the fact, at the level of the whole run, so recovery discards work that was never damaged.

A frontier run fails at 60 percent · current practice

The loss curve reports degradation around step 40,000. It cannot identify the component responsible, because no such quantity was ever computed. The run therefore restarts from the last clean checkpoint without a diagnosis, and the same compute is purchased twice. At frontier scale that is thousands of GPU-hours spent returning to a position already held.

The same run, trained under ORMAS

The network reports the component, the step at which it failed, the magnitude of the change, and the declared bound it remained inside. No second system estimates this after the fact. It is a quantity the network computed about itself during training, and reading it back carries no additional cost.

The aim is the step after that: roll back the component that failed rather than the whole run. How far ahead of the loss curve the signal fires decides how much compute that saves, and it is the next measurement we run.

[Read where training compute goes](/compute)

**SEE IT**

### What that record looks like while it is being written.

Two networks of identical shape, trained on the same data with the same objective. At epoch 101 two convolutional stages are destroyed in both. One sits at chance level for the rest of the run and cannot say why; the other names both damaged components two steps later and recovers. Nothing computes here — every figure is read from the run's own telemetry, and the run identifier and seed are on screen.

The same network, twice. One sealed, one open.

Loading the archived run…

The archived run did not load.

Every figure on this screen is read from a file in the experiment archive, and that file did not arrive. Nothing here is computed in the browser, so there is nothing to show until it does.

**A neural network is damaged partway through training.** The version on the right names which parts broke, two steps later, and repairs itself. The one on the left cannot say anything about it, and never will.

- Field: Epoch

epoch 0 / 199

What each one can answer, at this epoch

The question Standard CNN ORMAS

Test accuracy · both arms, one axis

Correction ledger · written during training

##### The record

Every correction, with its component, diagnosis, step, magnitude and declared ceiling Step Component Diagnosis Magnitude Ceiling

[Open the live demo](/black-box)

The full console: four scenarios to replay, a two-minute narrated tour on desktop, and [a run where this architecture loses](/black-box).

**THE FRONTIER**

### The field names two problems as unsolved. ORMAS has measured baselines against both.

For two years the leaders of the largest AI laboratories have said the same two things in public. Nobody can see what a trained network is doing inside itself. And no network can keep learning without erasing what it already knew. These are their words, not ours. None of the people or publications quoted is affiliated with Oxiedo.

Open problem 01 · Seeing inside

Dario Amodei · Anthropic

“People outside the field are often surprised and alarmed to learn that we do not understand how our own AI creations work.”

[The Urgency of Interpretability · April 2025](https://darioamodei.com/post/the-urgency-of-interpretability)

MIT Technology Review

“…nobody really understands what they are, how they work, or exactly what they can and can't do—not even the people who build them.”

[10 Breakthrough Technologies · January 2026](https://www.technologyreview.com/2026/01/12/1130003/mechanistic-interpretability-ai-research-models-2026-breakthrough-technologies/)

Dario Amodei · Anthropic

“We are thus in a race between interpretability and model intelligence.”

[The Urgency of Interpretability · April 2025](https://darioamodei.com/post/the-urgency-of-interpretability)

Open problem 02 · Learning without forgetting

Demis Hassabis · Google DeepMind

“…maybe we need one or two more big breakthroughs before we'll get to AGI. And I think they're along the lines of things like continual learning, better memory…”

[Big Technology · January 2026](https://www.bigtechnology.com/p/google-deepmind-ceo-demis-hassabis-946)

Dwarkesh Patel

“The fundamental problem is that LLMs don't get better over time the way a human would.”

[Why I don't think AGI is right around the corner · June 2025](https://www.dwarkesh.com/p/timelines-june-2025)

Google Research

“…‘catastrophic forgetting’, where learning new tasks sacrifices proficiency on old tasks.”

[Introducing Nested Learning · November 2025](https://research.google/blog/introducing-nested-learning-a-new-ml-paradigm-for-continual-learning/)

It sees itself

Not a microscope pointed at a finished model. The network reports on itself from inside, while it trains: a destroyed layer diagnosed within one epoch, both damaged components named two steps later.

It heals itself

+70.3 points recovered after a layer was destroyed mid-training. The standard network of the same size stayed at chance on every seed, permanently.

It keeps what it learned

94.6% of the first task retained after learning a second, with no replay buffer and no task identifier. A standard ResNet-18 kept 47.3%.

What comes next

Every result so far is on CIFAR. Transformer scale is the next measurement, and the prediction for it is written down before it runs. That is the shot, stated with its odds.

**THE EVIDENCE**

### Four results, with every condition stated.

Each figure comes from a controlled experiment against a standard network matched for parameter count, data and training schedule.

[Read the full evidence](/technology)

80.3%

#### Recovery from total structural collapse

A layer was destroyed mid-training, on a network that had reached 85.1%. The standard network stayed at 10%, chance level, on every seed, permanently. ORMAS diagnosed the failure within one epoch and climbed back to 80.3%.

94.6%

#### Retained through a shift in the task

Trained on one task, then another, with no replay buffer and no task identifier. These are the conditions under which a deployed model is normally retrained. The standard network kept 47.3% of what it knew.

22,014

#### Stable where standard training failed outright

A fifty-node network at 30% label noise across 200 epochs. Standard training returned NaN and stopped. ORMAS stayed stable, and every one of those corrections is on the record with its component, magnitude and limit.

58.8%

#### Structure nobody designed

After the same task shift, the network answered combinations it had never been shown at 58.8%, against 25% chance. No modularity was built in. It organised its own internal structure out of the conflict between the two tasks.

Where the research stands

Measured today

A destroyed component named two steps after the damage, and the run recovered rather than restarted. Every result so far is on CIFAR-10 and CIFAR-100.

Not yet measured

Lead time: how far ahead of the loss curve the signal fires, which is what decides how much compute a team saves. And transformer scale, with the prediction written down before the run.

Its stability analysis is accepted for a poster at [DeepMath 2026](/technology#deepmath). 383 controlled experiments across four architecture families, designed, built and run by founder [Rokib Al Dhin Raadh](/about#founder). All results on CIFAR-10 and CIFAR-100. [The technology page](/technology) carries the full conditions, the error bars, and every run where it loses.

**THE EVIDENCE · OUTSIDE REVIEW**

### The theory behind those results, presented at Cohere Labs.

Rokib Al Dhin Raadh on why a network that repairs itself still trains stably. When a repair is not a gradient step, it can be treated as a bounded disturbance, and input-to-state stability says how much of it training can absorb and still settle.

- Cohere Labs Open Science Community, ML Math series.

- The same analysis is accepted for a poster at [DeepMath 2026](/technology#deepmath).

- The run it explains is replayable: [watch it heal itself](/black-box).

> Cohere Labs Open Science Community · ML Math — When the Update Is Not a Gradient: Input-to-State Stability of Self-Repairing Neural Network Training — Rokib Al Dhin Raadh · [Watch on YouTube](https://www.youtube.com/watch?v=R75wEi3Ti-M)

**THE COMPARISON**

### Every comparable method reconstructs what happened after the fact. ORMAS records it as it occurs.

Ask why a run failed and every tool available today works the same way. It examines the aggregate after the damage is done and produces its best estimate of what must have occurred. The estimate is frequently a good one. It is also unverifiable, and it arrives after the compute has been spent.

What follows is a different class of answer altogether, written while the work is happening, by the system doing the work.

The question an ML team is asking

How it is answered today

With ORMAS

What failed, and when?

A loss curve. It moves only after the damage is done, and it cannot describe anything smaller than the whole run.

The component, the step it happened on, and how severe it was.

Is that a finding, or an opinion?

An estimate, produced afterwards by a separate tool that can itself be wrong.

A record, written at the moment of the change, by the system that made it.

How much of the run is rolled back?

Everything since the last checkpoint. The cost of the remedy is set by the checkpoint interval, not by the size of the fault.

The aim is the component that failed, from the step it failed. How far ahead of the loss curve the signal fires decides what that saves, and it is the next measurement.

How long until the cause is known?

Often never. A spike that cannot be reproduced cannot be explained, and the post-mortem works from an aggregate curve.

On CIFAR, two steps after the damage, by name. Transformer scale is not yet measured.

Which data caused the damage?

Current methods cannot tell bad data apart from genuinely difficult data, so they discard both, and the difficult examples were the valuable half.

The record narrows the search to one component at one step. Telling bad data from hard data is a study not yet run.

What does it cost to run?

Another dashboard, or a second model trained and maintained alongside the first.

Nothing at inference: one model, at the same size and serving cost. In training, the full system measured 1.35× on a graph backbone and 2.16× on a CNN.

What is being compared

SHAP · LIME · Integrated Gradients

Explain why a finished model made one particular prediction. These answer a different question well. They were never built to observe a model being trained, and do not claim to be.

Weights & Biases · MLflow

Excellent at recording what happened to a training run. They cannot record what happened inside the model.

Co-teaching · DivideMix

Run a second model to get a second opinion, then use it to decide which data to throw away.

Rerun from checkpoint

Solves crash recovery, which is a real and different problem. It says how to resume, never what to fix, and it buys back the same compute a second time.

None of this is a report assembled afterwards. The system writes it while the work is happening, and a result produced that way can be verified rather than taken on assertion.

**BEYOND COMPUTE**

### Transparency is the advantage no other approach has. Compute is the first place it pays.

A network that can account for what it did to itself is useful beyond the training bill. The same record is what would let institutions holding locked data (hospitals, banks, the owners of licensed corpora) allow a model to train on it, because they could see what the model took from it. That is the longer horizon, and none of it is what is being measured today.

[Read the manifesto](/manifesto)

**PRE-BOOKING · TRAINING INFRASTRUCTURE**

### ORMAS is training infrastructure. Pre-booking reserves it for a team's runs.

ORMAS is training infrastructure for ML teams: one line around the training loop, a health signal from every component at every step, and the part that broke named at the step it broke, so a failed run is diagnosed rather than rerun.

It starts read-only, on the team’s own training infrastructure, with nothing leaving that environment and nothing touching the weights. Pre-booking reserves it for the team’s runs ahead of general availability, with terms agreed per organisation. There is no price list and no limit on how many teams are accepted. The reason to move early is that the integration is still being shaped around the training stacks of the teams that ask first, not that places are scarce.

Useful to bring: what is being trained, on what hardware, and what a failed run costs today.

[Pre-book ORMAS for training](/contact?intent=pre-book#pre-book)
