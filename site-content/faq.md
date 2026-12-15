# FAQ: ORMAS, compute and the evidence

- **URL:** `/faq`
- **Page title:** FAQ: ORMAS, compute and the evidence — Oxiedo
- **Meta description:** The questions ML teams ask about ORMAS: what it does to a training run, what is measured and what is not, and how it runs, answered without hedging.

---
FAQ

## 48 questions an ML team asks about ORMAS.

These are the questions an ML team asks when it evaluates ORMAS, followed by the ones a security review and a procurement process add, including those with uncomfortable answers. Where something is not established, it says so and says why.

### What it is

What ORMAS does for a training run, the architecture behind it, and what it is not.

#### What does Oxiedo do, in one sentence?

Oxiedo is the company building ORMAS, working to open the black box of neural networks so that ML teams stop paying twice for the same training.

The longer version runs like this. When a training run breaks today, the loss curve shows that something went wrong and says nothing about what, so the usual remedy is to rewind to a checkpoint and pay for the same compute again. ORMAS, the training architecture Oxiedo builds, makes each component of a network report its own health as it trains, so a failure is named by component and step rather than discovered later as a collapsed curve. A diagnosis replaces a rerun.

The black box is not fully open, and nothing on this site says it is. What is measured today is that a destroyed component is named two steps after the damage, on CIFAR. How far ahead of the loss curve that signal fires, which is what decides how much compute is saved, is the next measurement.

[Where the compute goes →](/compute)

#### How much training compute does ORMAS save?

The training compute ORMAS saves has not yet been measured, and Oxiedo does not claim a figure. The saving depends on lead time: how many steps ahead of a visible degradation in the loss curve the per-component signal crosses its own threshold. The earlier it fires, the less of a run is rewound, and a named component turns a blind restart into a targeted one.

Lead time is the next measurement in the programme, specified in advance and costed at 8.4 GPU-hours. Until it is run, the saving is the goal and the mechanism rather than a result. What is measured is the detection itself: on CIFAR, a destroyed component is named two steps after the damage.

[What is measured, and what is next →](/compute#cp-boundary-title)

#### What is ORMAS?

ORMAS is Oxiedo’s training infrastructure for ML teams: a neural network training architecture in which every component reports its own health as it trains, so the part that broke is named at the step it broke and a failed run is diagnosed rather than rerun. It produces a causal account of its own behaviour as a physical consequence of how it learns.

Every node in an ORMAS network carries a bounded local gradient chain of four operations, through a shared 4,416-parameter bottleneck. Because that chain is bounded, the contribution of each node to the loss is not estimated after training, it is read directly off the backward pass. Attribution stops being an interpretation of the model and becomes a measurement taken from it.

The practical consequence is that a model trained under ORMAS arrives with a record of what it did, which component was responsible, and what changed. The record is produced during training, not reconstructed afterwards.

[The architecture in full →](/technology#architecture)

#### Which training failures does ORMAS name?

ORMAS names eight conditions. A component can go dead, oscillate, saturate, stagnate, explode, lose confidence, lose gradient, or fail unclassified. Each has a name, a trigger condition and a declared ceiling on how much may be changed in response, stated as a fraction of that component’s own weight rather than as a global constant.

Each alarm is written as a record: component, diagnosis, step and magnitude. In read-only mode the diagnosis is written and nothing is corrected.

[The record, replayed from an archived run →](/black-box)

#### Is ORMAS interpretability? How is it different from mechanistic interpretability, SHAP, LIME or attention maps?

Mechanistic interpretability reverse-engineers what a finished network computes; SHAP and LIME approximate it from outside. ORMAS does neither: it records, during training, which component changed, by how much and at which step. That is structural attribution, not an account of what a component means, and ORMAS makes no claim to the second.

SHAP, LIME, integrated gradients and attention maps are each applied to a model that has already finished training, and each explains individual predictions: LIME and SHAP by sampling or fitting around an input, integrated gradients by accumulating gradients along a path from a baseline, attention maps by reading the model’s own attention weights. They answer that question well. They disagree with one another on the same input, and none of them was built to observe a network while it trains.

ORMAS does not approximate. The attribution is a quantity the network computes about itself while training, bounded by construction. There is no surrogate, no sampling, and no post-hoc reconstruction that could be run a second time and return a different answer.

The distinction matters practically rather than philosophically: an estimate made afterwards cannot tell an engineer which component failed, at which step, while the run is still recoverable. The record is produced at train time or it is not produced at all.

#### Is ORMAS deep supervision with extra steps?

Auxiliary classification heads on intermediate layers are long established, and the ORMAS local loss shares that lineage. Two things differ. The readout is a single shared low-rank bottleneck across every node rather than independent per-layer classifiers, which couples readout capacity across the network and makes the signal a continuous health baseline rather than a training objective. And no prior architecture couples that isolation with a health-gated closed-loop repair mechanism.

The coupling is the contribution, not the auxiliary loss.

[The three signals →](/technology#architecture)

#### How is ORMAS different from Weights & Biases, TensorBoard, MLflow, Arize or an in-house observability stack?

Weights & Biases, TensorBoard and MLflow record what a training run reports about itself: loss, gradient norms, learning rate, utilisation. ORMAS produces a quantity none of them receives, a health signal computed for every component inside the backward pass, so a failure is named by component and step. ORMAS does not replace those tools; an observability platform is the natural place to log its signal.

What they cannot do is answer a causal question, because the information required to answer it was never produced. A loss curve reports that the run degraded at step 40,000. It cannot name the component that caused the degradation, because a standard architecture does not compute that quantity at any point.

#### Is it a model, a library, a wrapper, or a training method?

A training architecture, delivered as software that runs on the team’s own infrastructure. The team brings the task, the data and the compute; ORMAS determines how the network is structured and how the backward pass is instrumented.

It is not a pre-trained model, and it is not a monitoring layer bolted onto one. The property it delivers cannot be added to a network after training, which is the entire reason it has to sit at the architecture level.

#### What are the three signals in ORMAS?

ORMAS trains on three signals: global backpropagation, a per-node local loss, and health-gated self-correction. Standard training has the first. The second is what makes each node individually accountable rather than accountable only as part of an aggregate. The third lets the network act on what the second tells it, under a gate that decides whether intervention is warranted.

The five telemetry layers are what those signals emit, from system-level health down to per-parameter attribution: system health, component conflict, spatial routing, mechanistic ablation and parameter attribution.

[The signals and telemetry layers →](/technology#architecture)

#### Does the account depend on a second model or a judge?

No. Nothing in the record is generated by another network, scored by a critic, or produced by any component that could itself be wrong in an unbounded way. The record is arithmetic performed during the backward pass.

This matters to an engineer for a plain reason: a diagnosis produced by a second model can itself be wrong, and nothing bounds by how much.

#### What does "bounded" actually mean here?

That the local gradient chain for any node is four operations long, LayerNorm then Linear then PReLU then Linear, and cannot grow with the depth or width of the surrounding network.

An unbounded chain is why attribution in a standard deep network is intractable: the causal path from a parameter to the loss runs through the entire remaining architecture. Fixing the length of that path is what converts attribution from an estimation problem into a measurement.

#### What does transparency make possible beyond compute?

Data that cannot be used today. Regulation rarely bans training outright. It requires that the holder of the data can say what happened to it, keep it inside a stated boundary, and remove it on request with something a third party can check. Standard architectures fail all three, so the safe answer for a custodian is no.

A network that keeps an account of itself changes what can be answered, because what it took from a given source can become a named part rather than a diffuse influence spread over every parameter. That is the longer horizon rather than the first use, and none of it has yet been demonstrated on regulated data. The first use is the training run; the manifesto sets out why the horizon still matters.

[The wider horizon →](/manifesto)

### Evidence & limits

The results, the benchmarks they were measured on, and where it loses.

#### What is the evidence that this works?

383 controlled experiments across four architecture families, 67 archived runs reproducible from seed, and 16,316 lines of instrumentation across 85 files. The method is public in the preprint; the code and the full experimental archive follow in the research release.

The headline result is recovery: +70.3 percentage points from catastrophic structural collapse, in conditions where a parameter-matched baseline is permanently dead rather than merely degraded.

Every run regenerates from seed. The claim is not that the numbers deserve belief on our word; it is that any reader with the seed can produce them independently.

[The results in full →](/technology#results)

#### What benchmarks were these measured on?

Every published ORMAS result was measured on CIFAR-10 and CIFAR-100; ORMAS has not yet been measured at transformer scale. That is the honest scope of the published evidence and it is stated on every page where a result appears.

No clinical, biological, financial or defence data has ever touched this system. The mechanism is domain-independent by construction, operating on the backward pass rather than on the semantics of the input. But a mechanism being domain-independent is an argument, and an argument is not a result.

The next measurements are lead time over the loss curve, then transformer scale, each with its prediction written down before it runs.

#### Has this been independently verified?

Reviewed, yes; independently replicated, not yet. The stability analysis behind ORMAS was reviewed and accepted for a poster at DeepMath 2026, the Conference on the Mathematical Theory of Deep Neural Networks. No third party has yet re-run the experiments, and that boundary is drawn here rather than left to be discovered. The method is public: the preprint by founder Rokib Al Dhin Raadh has been on Zenodo since 1 August 2026 (doi.org/10.5281/zenodo.21730363), and anyone can check it.

What an evaluating team can have now, under a short agreement, is the full experimental archive: 383 controlled experiments and 67 archived runs reproducible from seed, including the ones that failed. Third-party verification is a meaningful signal, it is not yet held, and it is not claimed anywhere on this site. Seeded reproducibility is the stronger signal in any case, because it puts the check in the evaluator’s hands rather than asking anyone to take our word for a number.

#### Where is the ORMAS paper?

The ORMAS preprint, ‘ORMAS: Neural Architectural Transparency Enables Autonomous Self-Correction’ by Rokib Al Dhin Raadh, has been public on Zenodo since 1 August 2026 at doi.org/10.5281/zenodo.21730363. It carries the full method, all 383 experiments and every run where it loses.

The stability analysis, ‘Self-Repair as a Bounded Disturbance: Input-to-State Stability of Neural Network Training Dynamics’, was presented as a poster at DeepMath 2026 on 30 October 2026 and is not yet public.

A second preprint, ‘Dead BatchNorm–ReLU Units Need Resets: Dwell-Time Practical Input-to-State Stability for Gradient Descent with Repair’, has been public on Zenodo since 20 November 2026 at doi.org/10.5281/zenodo.24406555. It sets out why a dead unit cannot be revived by redrawing its filter alone, and when resets keep training stable.

[All three papers, and the talk →](/technology#deepmath)

#### Where does ORMAS lose?

ORMAS finishes behind a parameter-matched baseline in three published runs. Under adversarial weight injection it finishes 1.0 percentage point behind. Under a 100× weight explosion it finishes 0.9 pp behind. And on ResNet-18, a standard network with no instrumentation recovers slightly better from the same damage: 92.3% against 91.6%.

Each is a real deficit and each is small. The adversarial one has a known cause: crafted weights keep activation statistics looking normal, which evades exactly what ORMAS monitors, and there is no current mitigation. All three are on the technology page, next to a +70.3 pp recovery advantage under structural collapse, and any evaluator should weigh them against the failure modes their own systems actually meet.

A later one-seed rerun of the headline lesion also favoured a plain reset: 83.3%, against 78.5% for ORMAS and 77.5% for ReDo. ORMAS carries dropout and the plain reset does not, so the comparison is confounded, and a five-seed rerun with matched dropout settles it. Resetting a dead unit is prior art in any case. The claim is the detector and the record, not the reset.

[The runs where it loses →](/technology#where-it-loses)

#### How does ORMAS differ from resetting dead neurons, as ReDo does?

Resetting a dead unit is not new, and Oxiedo does not claim it. It is prior art: ReDo (ICML 2023), which resets dormant neurons, and Continual Backprop (Nature 2024), and the code for both is open. What is claimed for ORMAS is the per-component detector and the record, not the reset.

On a one-seed rerun of the headline lesion, a plain reset reached 83.3%, ORMAS 78.5% and ReDo 77.5%. ORMAS carries dropout and the plain reset does not, so the comparison is confounded; it is settled by a five-seed rerun with matched dropout, which has not yet been run.

[Where it loses →](/technology#where-it-loses)

#### What has not been established?

Four things about ORMAS are not yet established, and they are the outer edge of what is claimed anywhere on this site: behaviour on transformer architectures, behaviour at frontier scale, behaviour on any regulated dataset, and behaviour in production over time. None of the four has been observed yet, and nothing here is sold as though it had been.

Everything inside that boundary is claimed without hedging: 383 controlled experiments across four architecture families, 67 archived runs that regenerate from seed, and every run where it loses published alongside the rest. The technology page carries a section drawing the same line, written before anyone asked for it.

One measurement inside that boundary is also still open: how far ahead of the loss curve the component signal fires, which decides how much training compute is saved. It is the next measurement, and until it is run the saving is stated as a goal.

[What is not established →](/technology#not-established)

#### Has ORMAS been run on a transformer or a large language model?

No. Every published ORMAS result is on fully-connected, convolutional and residual networks trained on CIFAR-10 or CIFAR-100. Transformers are a stated generalisation target, not a demonstrated result, and no large language model has been trained under ORMAS.

The two halves of a transformer port differ in cost. The monitoring half is a local readout on intermediate activations, already demonstrated on a non-graph backbone. The correction half is the expensive one, and read-only monitoring does not need it. Lead time over the loss curve is measured first; transformer scale follows, with its prediction written down before the run.

[What is not established →](/technology#not-established)

#### Does ORMAS detect loss spikes and divergence in LLM pre-training?

Not demonstrated. The evidence for the ORMAS per-component health signal comes from corruption-driven failure on CIFAR: components destroyed mid-run, label noise and weight perturbation. Loss spikes in large pre-training runs are hypothesised to arise from interactions between the optimiser state and specific batches, and whether the signal transfers to that kind of instability is an open question.

What is measured is narrower: two components destroyed mid-run were both named two steps after the damage. How far ahead of a visible move in the loss curve the signal fires is the next measurement.

[The boundaries of the claim →](/compute#limits)

#### Does it scale to large models?

The bottleneck is 4,416 parameters and is shared, so the instrumentation cost does not grow with model size the way the model does. The architecture has no scale-dependent term in it.

That is the structural argument, and it is a good one. It is not the same as having run it at frontier scale, which has not been done and is listed among the things still to be established.

#### What would prove this wrong?

Four measurements, each with a prediction written down before it runs. The remaining research programme is designed so that its central claims can be falsified directly, and the experiment that would do it is specified rather than described.

A programme that cannot be killed inexpensively is not a research programme. Any serious technical evaluator should ask for that specification, and it is provided on request.

#### What was the adversarial test suite the earlier version of ORMAS failed?

42 runs across two backbone types, with an explicit pass/fail list written in advance. The earlier architecture failed four of them outright: it lost to a plain CNN at every noise level tested, recovered worse under weight-perturbation shock, never triggered its correction mechanism across the full set, and produced ablation arms (the same network with one mechanism removed) indistinguishable from the full system.

The logs were kept rather than deleted. The trainer was rewritten, the architecture reconstructed, and the suite that broke the first version became the standard the second had to clear.

The evidence base is adversarial rather than confirmatory, which is the answer to anyone asking whether the results were selected after the fact.

### Running it

Where it executes, what it costs to run, and what integration involves.

#### Where does it run?

Inside the licensee’s own environment, on existing hardware, against the data. On-premise, in their own cloud tenancy, or in an air-gapped enclave.

There is no hosted service, no inference endpoint and no control plane operated by us. The software has no outbound route, which is an architectural property rather than a policy commitment: a policy can be broken and a system with no network path cannot be.

[The full data position →](/data)

#### Does ORMAS need to contact Oxiedo to run? Licence checks, telemetry, updates?

No. Not for licence validation, not for telemetry, not for updates. It runs with no connection outward from the network.

This is the first question every security reviewer asks, and the answer determines whether the rest of the review happens at all.

#### What frameworks and hardware does it need?

It is a PyTorch architecture and runs on standard NVIDIA accelerators. It requires no specialised silicon, no custom kernels and no changes to the scheduler or orchestration layer.

Integration is a change to how the network is defined and trained, not a change to the platform.

#### Can ORMAS be applied to models that have already been trained?

Not retroactively, and this is the honest constraint at the centre of the product. The account is generated during training. A model already trained under a standard architecture never produced the quantity, and nothing can recover it afterwards. That is precisely the problem ORMAS exists to solve, so it would be incoherent to claim otherwise.

What applies to an existing model is a scoped assessment of a checkpoint, agreed per evaluation; attaching the health signal to any model, including one not built under ORMAS, is what the work is aimed at, and whether that holds is the wrapper-viability measurement, not yet run. Forward from that, models trained under ORMAS carry the record natively.

#### What does the instrumentation cost in compute?

Two different numbers, and conflating them would flatter the answer. In parameters the cost is a bounded constant: the bottleneck is 4,416 shared parameters and the local chain is fixed at four operations, so it does not scale with the model. In wall-clock throughput it is not a constant. The full system has been measured at 1.35× on a graph backbone and 2.16× on a CNN, and the gap between those two is unfused Python loops rather than algorithmic complexity.

Most of that 1.35× is gradient surgery, which monitoring does not need. The read-only path runs none of it, and its wall-clock cost has been characterised as negligible but not separately benchmarked, so it is a measurement we will run against a team’s own configuration rather than quote. Anyone sizing a frontier run should assume the full figure until that measurement exists.

Set against it is the cost of the failure it prevents. A frontier run that dies at 60 percent and is restarted blind burns thousands of GPU-hours to reach the same checkpoint twice. The telemetry is not meant as a tax on training; it is meant to stop an organisation paying for the same training more than once. How much it recovers depends on lead time over the loss curve, which is the next measurement.

#### Does it modify weights? Can we stop it doing that?

Read-only is the default posture, not a reduced tier. In that mode the network produces the full five layers of telemetry and changes nothing about itself.

Self-correction is enabled deliberately, by the licensee, once the telemetry has earned that decision. Nobody sensible allows an unproven system to modify weights inside a run that costs six figures, and the product does not ask them to.

[The five telemetry layers →](/faq#three-signals)

#### What does integration actually involve on our side?

Defining the network under the ORMAS architecture and routing the telemetry it emits into wherever run records are already kept. The second part is usually the shorter one.

The people who need to be in the room are the team that owns model training and whoever owns the run records. It is not a platform migration.

### Data, IP & security

What we receive, who owns what, and the legal and security position.

#### What data does Oxiedo receive?

Under a deployment licence, none. Not the training data, not the weights, not the telemetry, not the records. The software runs with no outbound route, so there is no transfer to govern.

This changes the legal analysis rather than merely softening it: where we do not receive, store, transmit or access personal data, no processing occurs on our behalf and no Article 28 relationship arises in respect of it.

The exception is an evaluation sent to us deliberately, which is a different mode with its own terms and a data processing agreement executed before anything moves.

[The three modes, separated in law →](/data)

#### Does Oxiedo train on customer data or use it to improve its product?

No, and under a deployment licence the question does not arise, because we never hold it. There is no telemetry channel, no opt-out to configure, and no setting to get wrong.

Where an evaluation places data with us temporarily, its use is limited to that evaluation in writing, and it is returned or destroyed on completion.

#### Who owns the models we train and the records they produce?

The licensee does, without qualification: the weights, the training data, the telemetry and the run records. We claim no interest in the outputs of a licensed deployment and no right to inspect them.

The licence covers the architecture. It does not reach what is built with it.

#### If the mechanism is published, what stops a competitor building it?

Nothing will stop them reproducing it once it is out, and that is intentional: a result nobody can check is worth nothing to a team deciding where to spend its compute.

What a reimplementation does not come with is the calibration behind the bound, the adversarial suite the architecture was hardened against, the archived experimental record, or a counterparty who will stand behind a number. A team licensing ORMAS is not buying source code. It is buying somebody who is accountable for it.

#### Under GDPR, is Oxiedo a controller or a processor?

Under a deployment licence, neither, in respect of the data. The licensee remains the controller. A processor is a party that processes personal data on behalf of a controller, and where we do not receive, store, transmit or access it, no such processing occurs.

For an evaluation sent to us, we are the licensee's processor and a DPA is executed before any transfer. For this website, we are the controller of what is submitted through it.

A controller has to be identifiable, so it is stated here: the controller for anything submitted through this site is the Oxiedo contracting entity, named in full in any agreement and before any data is transferred. UK GDPR and the Data Protection Act 2018 apply to it as home law, and EU GDPR applies under Article 3(2) for data subjects in the Union.

[Positions under GDPR and HIPAA →](/data)

#### Does Oxiedo hold SOC 2 or ISO 27001?

Neither yet, and both are planned. Claiming otherwise would be the fastest way to fail a diligence process that verifies certificates directly.

What is worth weighing is what those attestations cover. Both assess controls over data a vendor holds. Under a deployment licence we hold no licensee data, which is why most of a security questionnaire resolves structurally rather than by attestation.

[What is held and what is not →](/data)

### Licence & commercial

The licence, what is free, what is not, and how terms are agreed.

#### What exactly can we do for free?

Read the architecture, reproduce every experiment, teach from it, publish on it, and evaluate it against their own workload, including inside a commercial organisation deciding whether to buy. Evaluation access is available now under a short agreement; everything else follows the research release (the code and the full experimental archive; the preprint is already public).

What the free licence does not carry is production deployment, the calibrated bound, the assurance work, or a counterparty. An open licence has no counterparty: it cannot be named in a filing, it cannot stand behind a declaration, and there is nobody to hold to it.

The licence is a research licence, not an open source one. Open source has a specific meaning and this does not meet it: the restriction on production use is the point.

#### What does a deployment licence cost?

There is no price list. The figure is agreed per organisation against the scale of the deployment and the assurance work involved, and written into the contract.

This is not evasion. A published number would be wrong for nearly every reader of it, and the variable that matters, what a failed run costs the team, is one the team can calculate before the first conversation and we cannot calculate at all.

#### What does pre-booking mean?

Pre-booking ORMAS reserves it as training infrastructure for an ML team’s own runs, ahead of general availability, through the pre-book form at oxiedo.com/contact. For a network defined under the ORMAS architecture, it wraps the training loop in one line, reports the health of every component at every step and names the part that broke; it starts read-only, on the team’s own training infrastructure, with terms agreed per organisation and the integration shaped around the team’s training stack while that is still possible.

Early teams influence what the production system prioritises, because the requirements are still open. There is no artificial limit on how many are accepted and no countdown attached to it.

[Pre-book ORMAS for training →](/contact?intent=pre-book#pre-book)

#### Can we evaluate before committing?

Yes, and it is the expected path. Evaluation access is available now under a short agreement, and free and unrestricted once the research release is out. Either way it runs entirely on the team’s own infrastructure against the workload, with nothing reaching us.

Where a team would rather we assessed a checkpoint directly, that is a scoped evaluation with a DPA executed first.

#### What support comes with a licence?

Direct engineering access to the people who built the architecture. There is no support tier structure and no account management layer in between.

We hold no standing credentials to any licensee environment. Where a support question requires us to see something, the licensee decides what to share and shares it deliberately, and that transfer carries evaluation terms.

### The company

Who is behind it, and what happens if it fails.

#### Who founded Oxiedo?

Oxiedo was founded by Rokib Al Dhin Raadh, its Founder & CEO and the inventor of ORMAS. He designed the architecture, wrote the code, ran all 383 controlled experiments, and is the sole author of the ORMAS preprint (Zenodo, 1 August 2026). Before ORMAS he ran a twelve-month AI-run e-commerce experiment.

ORMAS is Oxiedo’s training infrastructure for ML teams: a neural network training architecture in which every component reports its own health as it trains, so the part that broke is named at the step it broke and a failed run is diagnosed rather than rerun. The first use is the training run that fails where nobody can see; the wider one is data that cannot be used today.

Commercial, research and regulatory roles are open, and the careers page sets them out.

[About the founder →](/about#founder)

#### How much of this actually exists?

16,316 lines of instrumentation across 85 files (around 37,000 including the experiment infrastructure), 383 controlled experiments across four architecture families, and 67 archived runs that regenerate from seed. The architecture is complete and the experimental programme is closed.

The right way to weigh that is not to take it on trust. Every run regenerates from seed, and the method is public in the preprint, with the code and the full experimental archive following in the research release, so the work is checkable rather than asserted.

#### Why engage now rather than wait?

Because the tools in place today either watch the run from outside the model, as loss dashboards and experiment trackers do, or inspect the model after training has finished, as attribution methods do. ORMAS produces the record from inside the model as it trains. That is a different answer to a problem every team already pays for, the compute spent on runs that fail, and teams that engage early shape the integration while the requirements are still open.

What is normally opaque about a new architecture is not opaque here. The release commitment is written into the licence, every experiment regenerates from seed, every result where it loses is disclosed on this site, and the falsification test is specified in advance.

#### What happens to us if Oxiedo fails?

Everything that matters stays with the licensee. Once the architecture is released it cannot be withdrawn, because the licence makes that irrevocable, and escrow covers the implementation before then. The models, weights and records sit in the licensee’s environment and were never in ours. The records are written in a documented open format that needs no software of ours to read, and remain readable indefinitely.

Escrow covers the production implementation. This is the concentration-risk question every procurement function is right to ask, and the answer is structural rather than reassuring: there is no switch we could throw that would take anything away from a licensee.

#### What does ORMAS stand for, and how does it relate to Oxiedo?

ORMAS is the training architecture. Oxiedo is the company that builds it. ORMAS is short for Orchestrated Repair and Monitoring with Architectural Self-correction.

“Oxiedo” is a company name in artificial intelligence research, spelled as written; it is not a variant or misspelling of any pharmaceutical, medical or other brand.

#### How do we start a conversation?

Through the contact page. Every message is read by a person and answered within a few days, and the first reply comes from the people who built the architecture rather than from a qualification process.

Useful things to bring: what is being trained, on what hardware, and what a failed run currently costs.

[Contact →](/contact)

**STILL DECIDING**

### The fastest way through this is a conversation.

Bring what is being trained, on what hardware, and what a failed run currently costs. Those three answers settle relevance faster than any page can.

[Start a conversation](/contact)

[Read the research](/technology)
