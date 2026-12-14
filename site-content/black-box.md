# Replay: a neural network names the layer that broke mid-training

- **URL:** `/black-box`
- **Page title:** Replay: a neural network names the layer that broke mid-training — Oxiedo
- **Meta description:** A real training run breaks mid-way and, two steps later, ORMAS names the part that broke. An archived CIFAR-10 run, replayed step by step, beside one where it loses.

---
## Two neural networks, the same data, the same damage.

**ORMAS**, on the right, names which parts broke — two steps later — and repairs itself. The **sealed network** on the left cannot say anything about it, and never will. Every figure is read from one archived training run.

**THE RUN, REPLAYED**

### What was done to the network, and how to check it.

Both arms have identical shape and were trained on the same data toward the same objective. At epoch 101 two of their convolutional stages are destroyed outright. The sealed arm does not degrade gracefully.

In the archived run replayed here (CIFAR-10, seed 0), ORMAS named both destroyed stages two training steps after the damage and finished at 79.9% test accuracy with 85 corrections recorded; the sealed network fell to chance, 10.0%, and stayed there for the rest of the run.

The controls drive an archive, not a simulation. Play and the epoch bar move both arms through the same recorded run, and the table underneath stops answering the same way for the two of them. The run's identifier and seed sit in the bar at the top of the console, and each of the four scenarios regenerates from its own seed. The fourth goes against us, and it sits in the same menu as the other three.

Nothing in the sealed pane was withheld. A standard network does not compute a per-component health signal at any point in training, so there is no quantity to display and no setting that would reveal one. That absence is the problem, drawn.

**THE NARRATED DEMO**

### What the narrator says, in full.

The narrated tour drives the console above on the same archived runs. Every figure it speaks is read from those runs.

#### Transcript of the narrated tour

The tour opens with three short recorded clips of public remarks about the risks of AI. The narration follows.

Underneath every one of these systems is a neural network, trained like this — billions of connections, adjusted a little at a time. … And nobody can see inside.

This neural network just lost two of its layers. … And it can tell us exactly which two.

Normally, that’s impossible. A standard network learns from one error signal, measured at the very end. When something inside it breaks, the score drops — and nothing says where. … That’s the black box.

So we opened it. ORMAS gives every layer its own small check — and each one reports its own health, live, as the network trains.

Here’s that check, taken apart: one short path, the same four operations in every layer. It can’t grow as the network grows. … So each check belongs to its own layer — and the network can say which part is in trouble.

Now the proof. Two matched networks: same data, same training. One standard. One ORMAS.

Halfway through training, we destroy two layers in both.

The standard network collapses to random guessing … and has no way to say what broke.

ORMAS names both damaged layers — two training steps later.

Then it repairs itself, and writes down every change it makes: which layer, which step, how much. 85 changes by the end of the run.

That was one way to break a network. Here are three more — the worst case, the quiet one … and the one we lose.

Scenario two: the worst case.

Every convolutional layer, destroyed at once. Nothing healthy left to lean on.

ORMAS still finds the damage within two steps — and climbs back to 72.9 percent. The standard network never recovers.

Scenario three: the quiet one.

No crash this time. Two in every five training labels are simply wrong, from the very first step.

The standard network slowly slides. ORMAS holds its ground — and its record shows every intervention along the way.

Scenario four: the one we lose.

Weights crafted to look normal while they bend the network.

ORMAS flags a layer 20 steps later … and still finishes one point behind the standard network.

We show this run on purpose. A record that only shows the wins isn’t a record.

Four failures. For every one, a record written while the network trained: which layer, which step, what changed. … That’s the black box — opened. ORMAS, by Oxiedo.

The short demo plays the same opening and the first scenario, then closes:

It tells us what broke. It repairs it. And it keeps the record. … That’s the black box — opened. ORMAS, by Oxiedo.

**THE SPLIT**

### The black box was never one problem. It is two questions that were given one name.

What the open pane just did is not a better reading of a finished model. It is a different question, answered by different means — and the distinction is not academic. One of these is a question about meaning, and it is genuinely hard. The other is a question about accounting, and it is the one that decides whether a failed training run is diagnosed or simply paid for again, and, further out, whether a regulated institution can use a model at all. For a decade both were attacked with the same instrument.

OPEN

#### What does this model know?

What a given component encodes. Which concepts live where. Why this input produced that output.

This is the question mechanistic interpretability works on, and it is a serious programme — named a breakthrough technology of 2026 and producing real results.

It is also honest about its own difficulty. Published surveys record that current work remains largely confined to toy models or to small fragments of larger networks, and that there is no agreed way to tell a true explanation from a merely plausible one. The substrate resists the question: a single unit routinely encodes several unrelated features at once, so there is no clean correspondence between the parts of a network and the concepts anyone wants to ask about.

Nothing on this page closes this question, and nothing on this site claims to.

CLOSED

#### What did this model do to itself?

Which component failed. At which step. By how much. Inside what declared limit.

This is not a question about meaning. It is a question about accounting: it decides whether a failed training run is diagnosed or paid for again and, further out, whether a model can be validated, audited or updated under a change-control plan.

It was attacked with the same instrument as the question above — examine the finished network, estimate what must have happened — and that instrument cannot answer it. An account that was never written during training cannot be recovered from the weights afterwards. The information was not hidden. It was never separable.

Bound each component’s learning path and it becomes separable, so the network writes the account as it goes. The replay below is that account being written.

Only the right-hand question is closed here, and only within the limits set out below. A page that claimed both would be worth less, not more, to a team that has to rely on it.

**WHY THE OLD INSTRUMENT COULD NOT DO IT**

### An account that was never written cannot be recovered from the weights.

Every error signal in a standard neural network reaches every parameter on every step. That property is the source of a network's capability, and it is also why nothing inside one can be named afterwards. The trail does not go cold. It was never laid.

Ask a finished model what it took from a particular source and every available tool works the same way: examine the trained system, produce a best estimate of what must have occurred. The estimate is frequently a good one. It is also unverifiable, two tools disagree on the same input, and an estimate is not something a data owner accepts or a supervisor files.

This was never a tooling failure. The quantity was not being withheld. In a network where every gradient touches every parameter, there is no component whose behaviour can be isolated from the aggregate, so there is nothing for a question to be put to. Reverse engineering is the right instrument for the left-hand question and the wrong one for the right-hand question, and the field spent a decade using it for both.

That decision was reasonable when it was made and has not been revisited since. Change it — bound each component's learning path so the component stays individually addressable — and one half of the black box stops existing. Not because a better tool was pointed at a finished model, but because the model keeps the account as it goes, which is what the run above is doing.

**WHAT THAT RECORD IS FOR**

### The record is written for the engineer whose run died.

It is one artefact, generated once, during training. For the engineer whose run died it is a component, a step and a magnitude, while the run is still recoverable, instead of a loss curve that moved once the damage was thousands of steps old and a rerun from the last checkpoint to pay for.

The same record is what a validator, a change-control reviewer or a data owner's counsel would ask for later; [the manifesto](/manifesto#mf-h-beyond) sets out that horizon.

**BEFORE THE QUESTIONS**

### Ten objections, answered before they are raised.

These are the questions a technical evaluation asks in its first five minutes, in the words a reader actually uses. The limits come first, because a page that lists only what worked is a marketing page wearing a lab coat.

#### Where does it lose?

Under adversarial weight injection the architecture measures 1.0 percentage point worse than a parameter-matched baseline, and there is no current mitigation. Adversarially crafted perturbations hold nominal activation statistics while moving decision boundaries, which evades precisely what this monitors.

That run is in the scenario selector. It plays, and it loses.

#### Is this deep supervision with extra steps?

Auxiliary classification heads on intermediate layers are long established, and the local loss shares that lineage. Two things differ. The readout is a single shared low-rank bottleneck across every node rather than independent per-layer classifiers, which couples readout capacity across the network and makes the signal a continuous health baseline rather than a training objective. And no prior architecture couples that isolation with a health-gated closed-loop repair mechanism.

The coupling is the contribution, not the auxiliary loss.

#### This is CIFAR-10.

Every result is CIFAR-10 or CIFAR-100. No clinical, biological, financial or defence data has ever touched this system. That is the binding constraint on the whole programme rather than a detail, and it is stated on every page where a result appears.

#### What does the instrumentation cost in compute?

Two numbers, and conflating them would flatter the answer. In parameters the cost is a bounded constant that does not grow with the model. In wall-clock throughput it is not a constant: the full system has been measured at 1.35× on a graph backbone and 2.16× on a CNN, and the gap between those two is unfused Python loops rather than algorithmic complexity.

Most of the 1.35× is gradient surgery, which monitoring does not need. The read-only path runs none of it, and its wall-clock cost has been characterised as negligible but not separately benchmarked, so it is a measurement we will run against a team’s own configuration rather than quote. Anyone sizing a frontier run should assume the full figure until that measurement exists.

#### Is this a simulation?

No. It is a replay of one archived training run. The run identifier and the seed are on screen at every frame, and the figures are the values recorded during that run.

Playback speed varies across the run so that the failure is legible rather than a blink. The data is untouched; only the camera speed changes.

#### Has this been run on a transformer?

No. The architecture is demonstrated on fully-connected, convolutional and residual families. Transformers are a stated generalisation target, not a demonstrated result.

#### Does the replay prove it works at scale?

No, and that is not what it is for. It shows one 200-epoch run on a network of 636,677 parameters, and what it establishes is the mechanism rather than the scale. Frontier scale, regulated data and production over time are outside the evidence, and nothing here is asserted about behaviour under any of the three.

#### Why not checkpoint and roll back instead?

Rollback recovers the accuracy and discards every step of legitimate learning since the last checkpoint, and it arrives with no account of what failed. The cost of the remedy is set by the checkpoint interval rather than by the size of the fault, and the same failure remains available to happen again unexplained.

The replay is not an argument that repair beats rollback on accuracy. It is an argument that a named component, a step and a magnitude is a different class of object from a collapsed curve.

#### Where is the code?

The ORMAS preprint is public and sets out the full method. The code is released in full at the research release, and that commitment is written into the licence rather than promised. Free for research, teaching and evaluation from that day, permanently.

Until then, evaluation access is available under a short agreement, every archived run regenerates from its seed, and the falsification specification is supplied on request.

#### What is the commercial model?

The mechanism publishes free for research, teaching and evaluation, permanently. For ML teams, ORMAS is pre-booked as training infrastructure ahead of general availability: it runs read-only on the team’s own training infrastructure, with nothing leaving that environment.

There is no price list. Terms are agreed per organisation and written into the contract.

**THE BOUNDARY OF THE CLAIM**

### Stated here, in the same place as the claim.

A page arguing that half of a decade-old problem is closed has to say exactly which half and exactly how far, in the same breath. These are the boundaries of the evidence.

- **This is structural transparency, not semantic interpretability.** The record names which component failed, when, by how much and inside what limit. It does not say what that component encodes, and no claim here should be read as saying it does.

- **Every result is CIFAR-10 or CIFAR-100.** No clinical, biological, financial or defence data has ever touched this system. That is the binding constraint on the whole programme rather than a detail.

- **Transformers are a stated target, not a demonstrated result.**Demonstrated on fully-connected, convolutional and residual families.

- **Where it loses.** Under adversarial weight injection the architecture finishes 1.0 percentage point behind a parameter-matched baseline, with no current mitigation; that run is in the scenario selector above, and it plays, and it loses. It also finishes 0.9 pp behind under a 100× weight explosion, and on ResNet-18 an uninstrumented network recovers slightly better (92.3% vs 91.6%).

- **The claim stops where the evidence stops.** Frontier scale, regulated data and production over time are outside it, and nothing here is asserted about behaviour under any of the three.

The claim is not that a network can now be read. It is that a single-network architecture can produce mechanistically logged, per-component causal attribution that no prior single-network method offers, and that this is what makes recovery from failures possible that standard architectures cannot even detect.

**THREE WAYS ON**

### Start with the problem already on the table.

#### Pre-book ORMAS for training runs

ORMAS is Oxiedo’s training infrastructure for ML teams: a network defined under its architecture, one line around the training loop, a health signal from every component at every step, and the part that broke named at the step it broke, so a failed run is diagnosed rather than rerun.

[Pre-book ORMAS for training](/contact?intent=pre-book#pre-book)

#### Run the falsification specification

The remaining research programme comes down to four measurements, each with a written prediction, against a specification we supply. It runs on the team's own hardware, by its own engineers or a technical partner, without us in the room.

[Request the specification](/contact?intent=falsify#falsify)

#### Evaluate it directly

Evaluation access is available now under a short agreement, and free and unrestricted once the research release is out. Either way it runs entirely on the team's own infrastructure, with nothing reaching us.

[Ask for access](/contact?intent=other#other)

Every figure on this page is measured on CIFAR-10 across the controlled experiment programme built by founder [Rokib Al Dhin Raadh](/about#founder), whose stability analysis is accepted at [DeepMath 2026](/technology#deepmath), and is labelled as such wherever it appears.[The technology page](/technology) carries the conditions for each, the error bars, and every run where it loses.
