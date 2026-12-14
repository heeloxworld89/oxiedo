// FAQ — the whole question set, in one place.
//
// WHY THIS IS A DATA FILE. Three things consume it: the page, the client-side search index, and
// the FAQPage JSON-LD block. Keeping the questions in the markup meant the JSON-LD had to be
// hand-maintained beside them, which is how structured data silently stops matching the page.
//
// WHAT WAS REMOVED FROM THE OLD PAGE, all of it deliberately:
//   · "Three slots are available per quarter" — invented scarcity, and the kind a procurement
//     officer tests by asking which three. Nothing on this site invents pressure any more.
//   · A $500k–$1.5M range, which contradicted /licensing's stated position of no price list.
//   · "Six pre-bookable solutions" and "the features are sold separately" — the superseded model.
//     There is one product; the seven are applications of it.
//   · "The Charter Partnership Programme is how ORMAS is acquired that are in build or in active
//     development" — a sentence with a clause missing, live on the site.
//
// REGISTER. Nothing here hedges a result that holds, and nothing here overstates one that does
// not. The adversarial deficit, the absence of customers and the CIFAR-only evidence base are
// stated plainly in their own answers, because a buyer who finds them later stops reading, and
// because being exact about a limit is the position rather than a caveat on it.
//
// REVISED 2026-09-21, the company and limits answers. Oxiedo is described as what it is — a
// licensing company with one named principal accountable for the architecture — rather than as a
// research effort "in formation", which reads to a procurement officer as "not a company yet".
// "Zero customer conversations have taken place" was removed from the no-customers answer: it is
// volunteered weakness in a buyer-facing FAQ, nobody asks it, and it remains on /invest where an
// investor is entitled to it. The limits answers (not-established, peer-review,
// roadmap-dependency) keep every fact and lose the apology: the register is a company drawing the
// edge of its claims, not a founder asking to be forgiven for where the edge is. Where an answer
// discusses a competitor or the category, the organising line is that every other tool inspects a
// model that has already finished training, while ORMAS produces the record as it trains — which
// splits an existing, budgeted market rather than inventing one.
//
// REVISED 2026-12-14, the compute refocus. The page now leads with what ORMAS does for an ML team
// (a failed run is diagnosed by component rather than paid for twice) and states that the compute
// saving is a goal until lead time over the loss curve is measured. Entries that only made sense
// with named features, five sectors, licence tiers, fundraising or company-status disclosure carry
// `hidden: true`: kept here, restorable, and filtered out of the page, the search index and the
// JSON-LD. No visible entry links to a deactivated route.

export type FaqCategoryId =
	| 'product'
	| 'evidence'
	| 'deploy'
	| 'data'
	| 'compliance'
	| 'commercial'
	| 'company';

export interface FaqCategory {
	id: FaqCategoryId;
	label: string;
	/** Shown under the filter chip when that category is the active one. */
	blurb: string;
}

export interface FaqItem {
	id: string;
	cat: FaqCategoryId;
	q: string;
	/** Paragraphs. Plain text — the JSON-LD joins them, so no markup here. */
	a: string[];
	link?: { href: string; label: string };
	/**
	 * Retired, not deleted. A hidden entry is left out of the page, the client-side search index
	 * and the FAQPage JSON-LD, and can be restored by removing the flag.
	 */
	hidden?: boolean;
}

/** The entries a reader sees. Every consumer filters through this rather than reading `faqs`. */
export const visibleFaqs = (): FaqItem[] => faqs.filter((f) => !f.hidden);

// Ordered the way an evaluation runs: what is it, is it true, how does it run, what leaves the
// building, what does it satisfy, what does it cost, who are you.
export const faqCategories: FaqCategory[] = [
	{ id: 'product', label: 'What it is', blurb: 'What ORMAS does for a training run, the architecture behind it, and what it is not.' },
	{ id: 'evidence', label: 'Evidence & limits', blurb: 'The results, the benchmarks they were measured on, and where it loses.' },
	{ id: 'deploy', label: 'Running it', blurb: 'Where it executes, what it costs to run, and what integration involves.' },
	{ id: 'data', label: 'Data, IP & security', blurb: 'What we receive, who owns what, and the legal and security position.' },
	{ id: 'compliance', label: 'Compliance', blurb: 'The frameworks an evaluator will hold this against, answered individually.' },
	{ id: 'commercial', label: 'Licence & commercial', blurb: 'The licence, what is free, what is not, and how terms are agreed.' },
	{ id: 'company', label: 'The company', blurb: 'Who is behind it, and what happens if it fails.' },
];

export const faqs: FaqItem[] = [
	// ---------------------------------------------------------------- WHAT IT IS
	{
		id: 'one-sentence',
		cat: 'product',
		q: 'What does Oxiedo do, in one sentence?',
		a: [
			'Oxiedo is opening the black box of neural networks, so that ML teams stop paying twice for the same training.',
			'The longer version runs like this. When a training run breaks today, the loss curve shows that something went wrong and says nothing about what, so the usual remedy is to rewind to a checkpoint and pay for the same compute again. ORMAS, the training architecture Oxiedo builds, makes each component of a network report its own health as it trains, so a failure is named by component and step rather than discovered later as a collapsed curve. A diagnosis replaces a rerun.',
			'The black box is not fully open, and nothing on this site says it is. What is measured today is that a destroyed component is named two steps after the damage, on CIFAR. How far ahead of the loss curve that signal fires, which is what decides how much compute is saved, is the next measurement.',
		],
		link: { href: '/compute', label: 'Where the compute goes' },
	},
	{
		id: 'compute-saving',
		cat: 'product',
		q: 'How much training compute does it save?',
		a: [
			'That figure has not been measured, and it is not claimed. The saving depends on lead time: how many steps ahead of a visible degradation in the loss curve the per-component signal crosses its own threshold. The earlier it fires, the less of a run is rewound, and a named component turns a blind restart into a targeted one.',
			'Lead time is the next measurement in the programme, specified in advance and costed at 8.4 GPU-hours. Until it is run, the saving is the goal and the mechanism rather than a result. What is measured is the detection itself: on CIFAR, a destroyed component is named two steps after the damage.',
		],
		link: { href: '/technology', label: 'The measurements that decide it' },
	},
	{
		id: 'is-this-a-data-product',
		hidden: true,
		cat: 'product',
		q: 'Is ORMAS a data product or a machine learning product?',
		a: [
			'It is software that trains neural networks, so the delivery is machine learning. The commercial goal is data. Those are not in tension. The architecture exists because a data problem had no solution that did not start inside the training procedure.',
			'No data is bought, sold, brokered or hosted here. ORMAS runs on customer infrastructure beside data that never moves. What is sold is the ability to use data that could not previously be used.',
		],
	},
	{
		id: 'seven-separate-products',
		hidden: true,
		cat: 'product',
		q: 'Are the seven applications seven separate products?',
		a: [
			'No. There is one product, one architecture and one licence. The seven are features of it, each being the same mechanism asked to do a different job with data.',
			'They carry plain names such as The Proofreader and The Diary rather than mechanism names, because the person who signs for a deployment owns the data problem and not the mathematics that solves it. Naming a feature after the job makes it obvious which one answers a question already on the table.',
			'Nothing is priced per feature. A licensee enables what the deployment requires, and the scope goes into the contract rather than onto a meter.',
		],
	},
	{
		id: 'why-five-sectors',
		hidden: true,
		cat: 'product',
		q: 'Why five sectors? Does that mean five different solutions?',
		a: [
			'It means the opposite. Every sector that holds data has this problem, and one mechanism answers it in all of them. The five are named because the cost of the missing account is already sitting on somebody\u2019s books there in figures that can be checked, not because five separate things are being built.',
			'What differs between the five is the obligation driving the purchase, the person who signs, and how long the sale takes. The record, the architecture and the licence are identical.',
			'Sectors outside the five are reached by the same licence on the same terms.',
		],
	},
	{
		id: 'what-is-ormas',
		cat: 'product',
		q: 'What is ORMAS?',
		a: [
			'A neural network training architecture that produces a causal account of its own behaviour as a physical consequence of how it learns.',
			'Every node in an ORMAS network carries a bounded local gradient chain of four operations, through a shared 4,416-parameter bottleneck. Because that chain is bounded, the contribution of each node to the loss is not estimated after training, it is read directly off the backward pass. Attribution stops being an interpretation of the model and becomes a measurement taken from it.',
			'The practical consequence is that a model trained under ORMAS arrives with a record of what it did, which component was responsible, and what changed. The record is produced during training, not reconstructed afterwards.',
		],
		link: { href: '/technology', label: 'The architecture in full' },
	},
	{
		id: 'not-interpretability',
		cat: 'product',
		q: 'Is this interpretability? How is it different from SHAP, LIME or attention maps?',
		a: [
			'Every one of those methods inspects a model that has already finished training. They build a second, simpler model of the first and report what the approximation says. They are estimates of a system from outside it, they disagree with each other on the same input, and their output is not stable enough to put in front of a regulator who is entitled to ask how the number was produced.',
			'ORMAS does not approximate. The attribution is a quantity the network computes about itself while training, bounded by construction. There is no surrogate, no sampling, and no post-hoc reconstruction that could be run a second time and return a different answer.',
			'The distinction matters practically rather than philosophically: an approximation is an opinion about a model, and an opinion can neither tell an engineer which component to fix nor be entered as evidence. The record is produced at train time or it is not produced at all.',
		],
	},
	{
		id: 'vs-observability',
		cat: 'product',
		q: 'How is this different from Weights & Biases, MLflow, Arize or our own observability stack?',
		a: [
			'Those tools record what a training run reported about itself. They are excellent at it, and ORMAS does not replace them.',
			'What they cannot do is answer a causal question, because the information required to answer it was never produced. A loss curve reports that the run degraded at step 40,000. It cannot name the component that caused the degradation, because a standard architecture does not compute that quantity at any point.',
			'ORMAS produces the quantity, because it is computed as the model trains rather than read off a run after the fact. An observability platform is then the natural place to put it.',
		],
	},
	{
		id: 'what-kind-of-thing',
		cat: 'product',
		q: 'Is it a model, a library, a wrapper, or a training method?',
		a: [
			'A training architecture, delivered as software that runs on the team\u2019s own infrastructure. The team brings the task, the data and the compute; ORMAS determines how the network is structured and how the backward pass is instrumented.',
			'It is not a pre-trained model, and it is not a monitoring layer bolted onto one. The property it delivers cannot be added to a network after training, which is the entire reason it has to sit at the architecture level.',
		],
	},
	{
		id: 'seven-applications',
		hidden: true,
		cat: 'product',
		q: 'Which of the seven features should a first deployment start with?',
		a: [
			'The order they appear in on the product page is the recommendation. They are ordered by how hard each one is to say yes to, from sending a single file through to agreeing a bound with a regulator before training begins.',
			'The first, The Proofreader, attaches to a model already trained and never modifies it, which is why it is the usual place to start. The last, The Update Engine, asks for a limit signed off in advance. Most institutions want to watch the telemetry for a full cycle before letting anything touch a model, and the read-only mode exists for exactly that.',
		],
	},
	{
		id: 'three-signals',
		hidden: true,
		cat: 'product',
		q: 'What are the three signals?',
		a: [
			'Global backpropagation, a per-node local loss, and health-gated self-correction. Standard training has the first. The second is what makes each node individually accountable rather than accountable only as part of an aggregate. The third lets the network act on what the second tells it, under a gate that decides whether intervention is warranted.',
			'The five telemetry layers are what those signals emit, from system-level health down to per-parameter attribution.',
		],
		link: { href: '/technology', label: 'The signals and telemetry layers' },
	},
	{
		id: 'second-model',
		cat: 'product',
		q: 'Does the account depend on a second model or a judge?',
		a: [
			'No. Nothing in the record is generated by another network, scored by a critic, or produced by any component that could itself be wrong in an unbounded way. The record is arithmetic performed during the backward pass.',
			'This is the property that survives the question an auditor eventually asks, which is what validates the validator.',
		],
	},
	{
		id: 'bounded-meaning',
		cat: 'product',
		q: 'What does "bounded" actually mean here?',
		a: [
			'That the local gradient chain for any node is four operations long, LayerNorm then Linear then PReLU then Linear, and cannot grow with the depth or width of the surrounding network.',
			'An unbounded chain is why attribution in a standard deep network is intractable: the causal path from a parameter to the loss runs through the entire remaining architecture. Fixing the length of that path is what converts attribution from an estimation problem into a measurement.',
		],
	},
	{
		id: 'unlock-regulated-data',
		cat: 'product',
		q: 'What does transparency make possible beyond compute?',
		a: [
			'Data that cannot be used today. Regulation rarely bans training outright. It requires that the holder of the data can say what happened to it, keep it inside a stated boundary, and remove it on request with something a third party can check. Standard architectures fail all three, so the safe answer for a custodian is no.',
			'A network that keeps an account of itself changes what can be answered, because what it took from a given source can become a named part rather than a diffuse influence spread over every parameter. That is the longer horizon rather than the first use, and none of it has yet been demonstrated on regulated data. The first use is the training run; the manifesto sets out why the horizon still matters.',
		],
		link: { href: '/manifesto', label: 'The wider horizon' },
	},

	// ---------------------------------------------------------------- EVIDENCE
	{
		id: 'evidence-base',
		cat: 'evidence',
		q: 'What is the evidence that this works?',
		a: [
			'383 controlled experiments across four architecture families, 67 archived runs reproducible from seed, and 16,316 lines of instrumentation across 85 files. The architecture and every experiment behind it are released in full on publication.',
			'The headline result is recovery: +70.3 percentage points from catastrophic structural collapse, in conditions where a parameter-matched baseline is permanently dead rather than merely degraded.',
			'Every run regenerates from seed. The claim is not that the numbers deserve belief on our word; it is that any reader with the seed can produce them independently.',
		],
		link: { href: '/technology', label: 'The results in full' },
	},
	{
		id: 'benchmarks',
		cat: 'evidence',
		q: 'What benchmarks were these measured on?',
		a: [
			'CIFAR-10 and CIFAR-100. That is the honest scope of the published evidence and it is stated on every page where a result appears.',
			'No clinical, biological, financial or defence data has ever touched this system. The mechanism is domain-independent by construction, operating on the backward pass rather than on the semantics of the input. But a mechanism being domain-independent is an argument, and an argument is not a result.',
			'Closing that gap is what a dataset partnership is for, and the careers page sets out what one involves.',
		],
	},
	{
		id: 'peer-review',
		cat: 'evidence',
		q: 'Has this been independently verified?',
		a: [
			'Reviewed, yes; independently replicated, not yet. The stability analysis behind ORMAS was reviewed and accepted for a poster at DeepMath 2026, the Conference on the Mathematical Theory of Deep Neural Networks. No third party has yet re-run the experiments, and that boundary is drawn here rather than left to be discovered. The method is public: the preprint by founder Rokib Al Dhin Raadh has been on Zenodo since 1 August 2026 (doi.org/10.5281/zenodo.21730363), and anyone can check it.',
			'What an evaluating team can have now, under a short agreement, is the full experimental archive: 383 runs, each regenerating from seed, including the ones that failed. Third-party verification is a meaningful signal, it is not yet held, and it is not claimed anywhere on this site. Seeded reproducibility is the stronger signal in any case, because it puts the check in the evaluator\u2019s hands rather than asking anyone to take our word for a number.',
		],
	},
	{
		id: 'where-it-loses',
		cat: 'evidence',
		q: 'Where does ORMAS lose?',
		a: [
			'In three published runs. Under adversarial weight injection it finishes 1.0 percentage point behind a parameter-matched baseline. Under a 100× weight explosion it finishes 0.9 pp behind. And on ResNet-18, a standard network with no instrumentation recovers slightly better from the same damage: 92.3% against 91.6%.',
			'Each is a real deficit and each is small. The adversarial one has a known cause: crafted weights keep activation statistics looking normal, which evades exactly what ORMAS monitors, and there is no current mitigation. All three are on the technology page, next to a +70.3 pp recovery advantage under structural collapse, and any evaluator should weigh them against the failure modes their own systems actually meet.',
			'A later one-seed rerun of the headline lesion also favoured a plain reset: 83.3%, against 78.5% for ORMAS and 77.5% for ReDo. ORMAS carries dropout and the plain reset does not, so the comparison is confounded, and a five-seed rerun with matched dropout settles it. Resetting a dead unit is prior art in any case. The claim is the detector and the record, not the reset.',
		],
	},
	{
		id: 'not-established',
		cat: 'evidence',
		q: 'What has not been established?',
		a: [
			'Three things, and they are the outer edge of what is claimed anywhere on this site: behaviour at frontier scale, behaviour on any regulated dataset, and behaviour in production over time. None of the three has been observed yet, and nothing here is sold as though it had been.',
			'Everything inside that boundary is claimed without hedging: 383 controlled experiments across four architecture families, 67 archived runs that regenerate from seed, and every run where it loses published alongside the rest. The technology page carries a section drawing the same line, written before anyone asked for it.',
			'One measurement inside that boundary is also still open: how far ahead of the loss curve the component signal fires, which decides how much training compute is saved. It is the next measurement, and until it is run the saving is stated as a goal.',
		],
		link: { href: '/technology', label: 'What is not established' },
	},
	{
		id: 'scale',
		cat: 'evidence',
		q: 'Does it scale to large models?',
		a: [
			'The bottleneck is 4,416 parameters and is shared, so the instrumentation cost does not grow with model size the way the model does. The architecture has no scale-dependent term in it.',
			'That is the structural argument, and it is a good one. It is not the same as having run it at frontier scale, which has not been done and is listed among the things still to be established.',
		],
	},
	{
		id: 'falsify',
		cat: 'evidence',
		q: 'What would prove this wrong?',
		a: [
			'Four measurements, each with a prediction written down before it runs. The remaining research programme is designed so that its central claims can be falsified directly, and the experiment that would do it is specified rather than described.',
			'A programme that cannot be killed inexpensively is not a research programme. Any serious technical evaluator should ask for that specification, and it is provided on request.',
		],
	},
	{
		id: 'kill-suite',
		cat: 'evidence',
		q: 'You mention an adversarial test suite that the earlier version failed. What was it?',
		a: [
			'42 runs across two backbone types, with an explicit pass/fail list written in advance. The earlier architecture failed four of them outright: it lost to a plain CNN at every noise level tested, recovered worse under weight-perturbation shock, never triggered its correction mechanism across the full set, and produced ablation arms indistinguishable from the full system.',
			'The logs were kept rather than deleted. The trainer was rewritten, the architecture reconstructed, and the suite that broke the first version became the standard the second had to clear.',
			'The evidence base is adversarial rather than confirmatory, which is the answer to anyone asking whether the results were selected after the fact.',
		],
	},

	// ---------------------------------------------------------------- RUNNING IT
	{
		id: 'where-it-runs',
		cat: 'deploy',
		q: 'Where does it run?',
		a: [
			'Inside the licensee\u2019s own environment, on existing hardware, against the data. On-premise, in their own cloud tenancy, or in an air-gapped enclave.',
			'There is no hosted service, no inference endpoint and no control plane operated by us. The software has no outbound route, which is an architectural property rather than a policy commitment: a policy can be broken and a system with no network path cannot be.',
		],
		link: { href: '/data', label: 'The full data position' },
	},
	{
		id: 'phone-home',
		cat: 'deploy',
		q: 'Does it need to contact you to run? Licence checks, telemetry, updates?',
		a: [
			'No. Not for licence validation, not for telemetry, not for updates. It runs with no connection outward from the network.',
			'This is the first question every security reviewer asks, and the answer determines whether the rest of the review happens at all.',
		],
	},
	{
		id: 'frameworks',
		cat: 'deploy',
		q: 'What frameworks and hardware does it need?',
		a: [
			'It is a PyTorch architecture and runs on standard NVIDIA accelerators. It requires no specialised silicon, no custom kernels and no changes to the scheduler or orchestration layer.',
			'Integration is a change to how the network is defined and trained, not a change to the platform.',
		],
	},
	{
		id: 'existing-models',
		cat: 'deploy',
		q: 'Can we apply this to models we have already trained?',
		a: [
			'Not retroactively, and this is the honest constraint at the centre of the product. The account is generated during training. A model already trained under a standard architecture never produced the quantity, and nothing can recover it afterwards. That is precisely the problem ORMAS exists to solve, so it would be incoherent to claim otherwise.',
			'What applies to an existing model is assessment: a trained checkpoint can be examined and reported on. Forward from that, models trained under ORMAS carry the record natively.',
		],
	},
	{
		id: 'overhead',
		cat: 'deploy',
		q: 'What does the instrumentation cost in compute?',
		a: [
			'Two different numbers, and conflating them would flatter the answer. In parameters the cost is a bounded constant: the bottleneck is 4,416 shared parameters and the local chain is fixed at four operations, so it does not scale with the model. In wall-clock throughput it is not a constant. The full system has been measured at 1.35\u00d7 on a graph backbone and 2.16\u00d7 on a CNN, and the gap between those two is unfused Python loops rather than algorithmic complexity.',
			'Most of that 1.35\u00d7 is gradient surgery, which monitoring does not need. The read-only path runs none of it, and its wall-clock cost has been characterised as negligible but not separately benchmarked, so it is a measurement we will run against a team\u2019s own configuration rather than quote. Anyone sizing a frontier run should assume the full figure until that measurement exists.',
			'Set against it is the cost of the failure it prevents. A frontier run that dies at 60 percent and is restarted blind burns thousands of GPU-hours to reach the same checkpoint twice. The telemetry is not meant as a tax on training; it is meant to stop an organisation paying for the same training more than once. How much it recovers depends on lead time over the loss curve, which is the next measurement.',
		],
	},
	{
		id: 'read-only',
		cat: 'deploy',
		q: 'Does it modify weights? Can we stop it doing that?',
		a: [
			'Read-only is the default posture, not a reduced tier. In that mode the network produces the full five layers of telemetry and changes nothing about itself.',
			'Self-correction is enabled deliberately, by the licensee, once the telemetry has earned that decision. Nobody sensible allows an unproven system to modify weights inside a run that costs six figures, and the product does not ask them to.',
		],
	},
	{
		id: 'integration-effort',
		cat: 'deploy',
		q: 'What does integration actually involve on our side?',
		a: [
			'Defining the network under the ORMAS architecture and routing the telemetry it emits into wherever run records are already kept. The second part is usually the shorter one.',
			'The people who need to be in the room are the team that owns model training and whoever owns the run records. It is not a platform migration.',
		],
	},

	// ---------------------------------------------------------------- DATA, IP & SECURITY
	{
		id: 'what-you-receive',
		cat: 'data',
		q: 'What data do you receive?',
		a: [
			'Under a deployment licence, none. Not the training data, not the weights, not the telemetry, not the records. The software runs with no outbound route, so there is no transfer to govern.',
			'This changes the legal analysis rather than merely softening it: where we do not receive, store, transmit or access personal data, no processing occurs on our behalf and no Article 28 relationship arises in respect of it.',
			'The exception is an evaluation sent to us deliberately, which is a different mode with its own terms and a data processing agreement executed before anything moves.',
		],
		link: { href: '/data', label: 'The three modes, separated in law' },
	},
	{
		id: 'train-on-our-data',
		cat: 'data',
		q: 'Do you train on our data or use it to improve your product?',
		a: [
			'No, and under a deployment licence the question does not arise, because we never hold it. There is no telemetry channel, no opt-out to configure, and no setting to get wrong.',
			'Where an evaluation places data with us temporarily, its use is limited to that evaluation in writing, and it is returned or destroyed on completion.',
		],
	},
	{
		id: 'who-owns-models',
		cat: 'data',
		q: 'Who owns the models we train and the records they produce?',
		a: [
			'The licensee does, without qualification: the weights, the training data, the telemetry and the run records. We claim no interest in the outputs of a licensed deployment and no right to inspect them.',
			'The licence covers the architecture. It does not reach what is built with it.',
		],
	},
	{
		id: 'records-after-contract',
		hidden: true,
		cat: 'data',
		q: 'If our licence ends, can we still read the records we already produced?',
		a: [
			'Yes, permanently. Records are written in a documented, open format that does not require our software to interpret, and they live in customer storage rather than ours.',
			'A compliance record that becomes unreadable when a commercial relationship ends is not a compliance record. Retention obligations outlive vendor contracts routinely. The EU AI Act alone requires logs to be kept for at least six months, and sector rules run to years, so artefact survival is written into the licence rather than left to goodwill.',
		],
	},
	{
		id: 'escrow',
		hidden: true,
		cat: 'data',
		q: 'Is source code escrow available?',
		a: [
			'Yes, and alongside it the licence carries a release commitment: the mechanism is published in full on release, irrevocably. That is a stronger position than escrow, because the architecture cannot become unavailable to a licensee once released, and escrow covers the implementation until then.',
			'Escrow covers the production implementation and the assurance work around it, and is agreed in the contract.',
		],
	},
	{
		id: 'security-posture',
		hidden: true,
		cat: 'data',
		q: 'What is your security posture as a supplier?',
		a: [
			'Under a deployment licence we are a software supplier rather than a service provider. There is no outbound connectivity to review, no data residency question, no standing credentials to any customer environment and no subprocessor touching the data, because none of it moves.',
			'That is a materially smaller third-party risk surface than a hosted vendor presents, and most of a standard questionnaire resolves to "not applicable" for a structural reason rather than an asserted one.',
		],
	},
	{
		id: 'copy-the-mechanism',
		cat: 'data',
		q: 'You are going to publish the mechanism. What stops a competitor building it?',
		a: [
			'Nothing will stop them reproducing it once it is out, and that is intentional: a result nobody can check is worth nothing to a team deciding where to spend its compute.',
			'What a reimplementation does not come with is the calibration behind the bound, the adversarial suite the architecture was hardened against, the archived experimental record, or a counterparty who will stand behind a number. A team licensing ORMAS is not buying source code. It is buying somebody who is accountable for it.',
		],
	},

	// ---------------------------------------------------------------- COMPLIANCE
	{
		id: 'makes-us-compliant',
		hidden: true,
		cat: 'compliance',
		q: 'Does this make us compliant?',
		a: [
			'No, and any vendor claiming otherwise is selling a problem rather than a product. Compliance is a determination made by the deploying organisation and accepted by the regulator, about its system, its use case and its controls.',
			'What ORMAS produces is the evidence such a determination requires and which most organisations currently cannot generate: a causal record of what the model did, which component was responsible, and what changed. The evidence has been the missing input, not the paperwork around it.',
		],
	},
	{
		id: 'eu-ai-act',
		hidden: true,
		cat: 'compliance',
		q: 'How does this bear on the EU AI Act?',
		a: [
			'Article 12 requires high-risk systems to technically allow automatic recording of events across their lifetime, sufficient to identify risk and substantial modification, support post-market monitoring, and monitor operation. Article 19 requires providers to retain those logs for at least six months, and longer where the intended purpose demands it.',
			'The obligation is on the system to be capable of producing such a record. Standard architectures satisfy it with operational logs that capture what happened without capturing what caused it, which meets the letter for many systems while leaving the provider unable to answer the substantial-modification question when it is actually asked.',
			'ORMAS produces a per-component causal record natively, which is a materially stronger position under the same article. Under the Omnibus timetable, Annex III obligations apply from 2 December 2027 and Annex I from 2 August 2028.',
		],
	},
	{
		id: 'iso-42001',
		hidden: true,
		cat: 'compliance',
		q: 'Does it help with ISO/IEC 42001?',
		a: [
			'Directly, in three of its clauses. 42001 asks for documented operational information (7.5), controlled development with version records for traceability and reproducibility (8.3), and monitoring and measurement that supports audit and incident analysis (9.1). Model and dataset lineage sit underneath all three.',
			'Those clauses describe evidence an organisation must be able to produce. ORMAS produces it as a by-product of training rather than as a documentation exercise performed alongside it.',
			'Oxiedo does not hold 42001 certification, and a certification held by us would not transfer to a customer in any case. The relevance is to the customer\'s management system, not ours.',
		],
	},
	{
		id: 'nist-ai-rmf',
		hidden: true,
		cat: 'compliance',
		q: 'How does this map to the NIST AI Risk Management Framework?',
		a: [
			'Most usefully to MEASURE, which is the function organisations struggle to evidence because it requires quantities they do not compute. MAP and GOVERN are largely organisational; MEASURE asks what the system actually did and on what evidence.',
			'Per-component attribution and the five telemetry layers are measurement functions in the framework sense. They also feed MANAGE, in that a named failing component is actionable where an aggregate degradation signal is not.',
		],
	},
	{
		id: 'gdpr-position',
		cat: 'data',
		q: 'Under GDPR, are you a controller or a processor?',
		a: [
			'Under a deployment licence, neither, in respect of the data. The licensee remains the controller. A processor is a party that processes personal data on behalf of a controller, and where we do not receive, store, transmit or access it, no such processing occurs.',
			'For an evaluation sent to us, we are the licensee\'s processor and a DPA is executed before any transfer. For this website, we are the controller of what is submitted through it.',
			'A controller has to be identifiable, so it is stated here: the controller for anything submitted through this site is the Oxiedo contracting entity, named in full in any agreement and before any data is transferred. UK GDPR and the Data Protection Act 2018 apply to it as home law, and EU GDPR applies under Article 3(2) for data subjects in the Union.',
		],
		link: { href: '/data', label: 'Positions under GDPR and HIPAA' },
	},
	{
		id: 'hipaa',
		hidden: true,
		cat: 'compliance',
		q: 'Do we need a business associate agreement?',
		a: [
			'Under a deployment licence, no. A business associate is an entity that creates, receives, maintains or transmits protected health information on behalf of a covered entity. In that mode we do none of those four things, and the four verbs are the whole test.',
			'Where an evaluation involves PHI, we execute a BAA before any transfer.',
		],
	},
	{
		id: 'fda-pccp',
		hidden: true,
		cat: 'compliance',
		q: 'How does this relate to an FDA predetermined change control plan?',
		a: [
			'A PCCP requires a manufacturer to specify in advance what modifications a device may undergo, the methods used to implement them, and the evidence that each stays inside the authorised envelope. The hard part in practice is the third.',
			'A model that modifies itself and records each change against a declared bound produces exactly the artefact that requirement describes. Of the 1,451 FDA-cleared AI-enabled devices at the end of 2025, roughly 8 percent carry a PCCP. The constraint has been the ability to evidence adherence, not willingness to file.',
			'Oxiedo makes no regulatory submission on a customer\'s behalf and holds no clearance. The submission and its contents remain the customer\'s.',
		],
	},
	{
		id: 'model-risk',
		hidden: true,
		cat: 'compliance',
		q: 'How does this sit with model risk management supervision?',
		a: [
			'SR 26-2, effective 17 April 2026, supersedes SR 11-7 as the interagency model risk guidance. The requirement an institution has always struggled with is effective challenge: independent validation with sufficient information to actually challenge a model rather than review documentation about it.',
			'A validator who can see per-component attribution and a change record is performing effective challenge. A validator handed a loss curve and a model card is performing a document review, and examiners have been increasingly explicit about the difference.',
		],
	},
	{
		id: 'soc2',
		cat: 'data',
		q: 'Do you hold SOC 2 or ISO 27001?',
		a: [
			'Neither yet, and both are planned. Claiming otherwise would be the fastest way to fail a diligence process that verifies certificates directly.',
			'What is worth weighing is what those attestations cover. Both assess controls over data a vendor holds. Under a deployment licence we hold no licensee data, which is why most of a security questionnaire resolves structurally rather than by attestation.',
		],
		link: { href: '/data', label: 'What is held and what is not' },
	},
	{
		id: 'regulator-accept',
		hidden: true,
		cat: 'compliance',
		q: 'Will a regulator accept these records?',
		a: [
			'No regulator pre-certifies an evidence format, and any vendor promising acceptance is describing something that does not exist.',
			'What can be said precisely: the records are per-component, causally grounded, immutable once written, and readable without our software. Those are the properties that make evidence admissible in a supervisory process. The determination remains the regulator’s, and the records are built to survive it rather than to anticipate it.',
		],
	},

	// ---------------------------------------------------------------- LICENCE & COMMERCIAL
	{
		id: 'licence-model',
		hidden: true,
		cat: 'commercial',
		q: 'What licence is this under?',
		a: [
			'A research licence. Free for research, teaching and evaluation, including commercial evaluation, from the moment the release lands. Production use is licensed separately.',
			'It is not an open source licence and is not described as one. Open source has a specific meaning and this does not meet it: the restriction on production use is the entire point.',
		],
	},
	{
		id: 'free-scope',
		cat: 'commercial',
		q: 'What exactly can we do for free?',
		a: [
			'Read the architecture, reproduce every experiment, teach from it, publish on it, and evaluate it against their own workload, including inside a commercial organisation deciding whether to buy. Evaluation access is available now under a short agreement; everything else follows the release.',
			'What the free licence does not carry is production deployment, the calibrated bound, the assurance work, or a counterparty. An open licence has no counterparty: it cannot be named in a filing, it cannot stand behind a declaration, and there is nobody to hold to it.',
			'The licence is a research licence, not an open source one. Open source has a specific meaning and this does not meet it: the restriction on production use is the point.',
		],
	},
	{
		id: 'academic-use',
		hidden: true,
		cat: 'commercial',
		q: 'We are a university lab. Is there anything to sign?',
		a: [
			'Nothing, once the release is out: no registration, no seat count, no notification to us. Findings may be published freely, including results that contradict ours. Before then, ask and evaluation access is granted.',
			'A mechanism researchers must ask permission to examine is not published in any meaningful sense, which is why the release carries no gate at all.',
		],
	},
	{
		id: 'pricing',
		cat: 'commercial',
		q: 'What does a deployment licence cost?',
		a: [
			'There is no price list. The figure is agreed per organisation against the scale of the deployment and the assurance work involved, and written into the contract.',
			'This is not evasion. A published number would be wrong for nearly every reader of it, and the variable that matters, what a failed run costs the team, is one the team can calculate before the first conversation and we cannot calculate at all.',
		],
	},
	{
		id: 'pre-booking',
		cat: 'commercial',
		q: 'What does pre-booking mean?',
		a: [
			'Reserving ORMAS as training infrastructure for a team\u2019s own runs, ahead of general availability. It wraps the training loop in one line, reports the health of every component at every step and names the part that broke; it starts read-only, on the team\u2019s own training infrastructure, with terms agreed per organisation and the integration shaped around the team\u2019s training stack while that is still possible.',
			'Early teams influence what the production system prioritises, because the requirements are still open. There is no artificial limit on how many are accepted and no countdown attached to it.',
		],
		link: { href: '/contact?intent=pre-book#pre-book', label: 'Pre-book ORMAS for training' },
	},
	{
		id: 'evaluate-first',
		cat: 'commercial',
		q: 'Can we evaluate before committing?',
		a: [
			'Yes, and it is the expected path. Evaluation access is available now under a short agreement, and free and unrestricted once the research release is out. Either way it runs entirely on the team\u2019s own infrastructure against the workload, with nothing reaching us.',
			'Where a team would rather we assessed a checkpoint directly, that is a scoped evaluation with a DPA executed first.',
		],
	},
	{
		id: 'support',
		cat: 'commercial',
		q: 'What support comes with a licence?',
		a: [
			'Direct engineering access to the people who built the architecture. There is no support tier structure and no account management layer in between.',
			'We hold no standing credentials to any licensee environment. Where a support question requires us to see something, the licensee decides what to share and shares it deliberately, and that transfer carries evaluation terms.',
		],
	},

	// ---------------------------------------------------------------- THE COMPANY
	{
		id: 'who-are-you',
		cat: 'company',
		q: 'Who founded Oxiedo?',
		a: [
			'Oxiedo was founded by Rokib Al Dhin Raadh, its Founder & CEO and the inventor of ORMAS. He designed the architecture, wrote the code, ran all 383 controlled experiments, and is the sole author of the ORMAS preprint (Zenodo, 1 August 2026). Before ORMAS he ran a twelve-month AI-run e-commerce experiment.',
			'Oxiedo builds and licenses ORMAS, a training architecture that makes a neural network account for itself as it trains. The first use is the training run that fails where nobody can see; the wider one is data that cannot be used today.',
			'Rokib Al Dhin Raadh, founder and CEO, is accountable for the architecture: it was designed, built and adversarially tested under that name, and the counterparty a licensee contracts with is the party that wrote it. That accountability is the substance of the licence. A team licensing ORMAS is not buying a repository; it is buying somebody who will stand behind the result.',
			'Commercial, research and regulatory roles are open, and the careers page sets them out.',
		],
		link: { href: '/about#founder', label: 'About the founder' },
	},
	{
		id: 'how-much-exists',
		cat: 'company',
		q: 'How much of this actually exists?',
		a: [
			'16,316 lines of ORMAS code across 85 files (around 37,000 including the experiment infrastructure), 383 controlled experiments across four architecture families, and 67 archived runs that regenerate from seed. The architecture is complete and the experimental programme is closed.',
			'The right way to weigh that is not to take it on trust. Every run regenerates from seed, and the mechanism is released in full on publication, so the work is checkable rather than asserted.',
		],
	},
	{
		id: 'funding',
		hidden: true,
		cat: 'company',
		q: 'Are you raising?',
		a: [
			'We are open to early investment conversations ahead of a priced round, alongside commercial licensing and pre-booking.',
			'The investor case rests on one architectural result, published and reproducible, in markets where the obligation to produce evidence is arriving on a legislated timetable rather than a speculative one.',
		],
	},
	{
		id: 'no-customers',
		hidden: true,
		cat: 'company',
		q: 'Why should we engage a company with no paying customers?',
		a: [
			'Because every established tool in this category inspects a model that has already finished training, and an inspection performed afterwards is an approximation however long the vendor has been selling it. ORMAS produces the record as the model trains. That is a different position inside an existing, budgeted market \u2014 AI model-risk management \u2014 rather than a new one, and the question an institution under obligation is actually deciding is which supplier produces evidence that survives a regulator.',
			'What is normally opaque at this stage is not opaque here. The release commitment is written into the licence, every experiment regenerates from seed, every result where it loses is disclosed on this site, and the falsification test is specified in advance. Most established vendors disclose none of it.',
		],
	},
	{
		id: 'why-engage-now',
		cat: 'company',
		q: 'Why engage now rather than wait?',
		a: [
			'Because every established tool inspects a model that has already finished training, and an inspection performed afterwards is an approximation however long the vendor has been selling it. ORMAS produces the record as the model trains. That is a different answer to a problem every team already pays for, the compute spent on runs that fail, and teams that engage early shape the integration while the requirements are still open.',
			'What is normally opaque about a new architecture is not opaque here. The release commitment is written into the licence, every experiment regenerates from seed, every result where it loses is disclosed on this site, and the falsification test is specified in advance.',
		],
	},
	{
		id: 'company-fails',
		cat: 'company',
		q: 'What happens to us if Oxiedo fails?',
		a: [
			'Everything that matters stays with the licensee. Once the architecture is released it cannot be withdrawn, because the licence makes that irrevocable, and escrow covers the implementation before then. The models, weights and records sit in the licensee\u2019s environment and were never in ours. The records are written in a documented open format that needs no software of ours to read, and remain readable indefinitely.',
			'Escrow covers the production implementation. This is the concentration-risk question every procurement function is right to ask, and the answer is structural rather than reassuring: there is no switch we could throw that would take anything away from a licensee.',
		],
	},
	{
		id: 'roadmap-dependency',
		hidden: true,
		cat: 'company',
		q: 'How much of what you sell depends on work not yet done?',
		a: [
			'What is licensed today is finished work. The architecture, its results and the record it produces exist now and regenerate from seed, and nothing in that set is waiting on a result to arrive.',
			'The programme extending it is a separate thing and is described as one: its objectives and constraints are on the technology page, and its mechanism is not published and will not be until it is protected. Where a licence reaches work not yet complete, that work is identified as such in the contract with the milestone written in. Nothing here is priced on a promise that is not also a commitment.',
		],
	},
	{
		id: 'the-name',
		hidden: true,
		cat: 'company',
		q: 'Where does the name come from?',
		a: [
			'ORMAS is the architecture. Oxiedo is the company that publishes and licenses it. The distinction matters in a contract, which is the only place it matters.',
		],
	},
	{
		id: 'contact',
		cat: 'company',
		q: 'How do we start a conversation?',
		a: [
			'Through the contact page. Every message is read by a person and answered within a few days, and the first reply comes from the people who built the architecture rather than from a qualification process.',
			'Useful things to bring: what is being trained, on what hardware, and what a failed run currently costs.',
		],
		link: { href: '/contact', label: 'Contact' },
	},
];
