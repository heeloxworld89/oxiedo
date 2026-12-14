// PRE-BOOKING, ONE SOURCE. Added 2026-12-14.
//
// Every pre-booking surface on the site (hero, footer, homepage closing band, /compute,
// /black-box, the GetInTouch card, the /contact form, the FAQ) reserves the same thing:
// ORMAS as training infrastructure for the ML team that owns the run. Before this file each
// surface described it in its own words ("Pre-book ORMAS", "Pre-book a deployment", "Pre-book an
// evaluation") and two of the buttons went to the bare contact page rather than the pre-book
// form. The label, the destination and the one-paragraph description now live here, so they
// cannot drift apart again.
//
// 2026-12-14 (audit C-01, G-07): `what` opens with the canonical ORMAS phrasing and scopes the
// one-line integration to a network defined under the ORMAS architecture. Attaching it to any
// other network is the wrapper-viability measurement, which has not been run.
//
// What may be said: it wraps the training loop, emits a per-component health signal, names the
// part that broke, runs read-only on the team's own infrastructure first. What may NOT be said:
// that it saves a measured amount of compute. That is the aim; lead time over the loss curve is
// the next measurement.
export const PREBOOK = {
	/** Every pre-book button and link points here, never at the bare /contact page. */
	href: '/contact?intent=pre-book#pre-book',
	/** The button label, everywhere. */
	cta: 'Pre-book ORMAS for training',
	/** Heading for the form and the cards. */
	heading: 'Pre-book ORMAS for training runs',
	/** What is being reserved, in one sentence. */
	what:
		'ORMAS is Oxiedo’s training infrastructure for ML teams: a network defined under its architecture, one line around the training loop, a health signal from every component at every step, and the part that broke named at the step it broke, so a failed run is diagnosed rather than rerun.',
	/** How it starts and on what terms. */
	how:
		'It starts read-only, on the team’s own training infrastructure, with nothing leaving that environment and nothing touching the weights. Pre-booking reserves it for the team’s runs ahead of general availability, with terms agreed per organisation.',
	/** What to bring to the first conversation. */
	bring: [
		'What is being trained, on what hardware, and at what scale',
		'What a failed or degraded run currently costs',
		'How a failure is diagnosed today',
	],
} as const;
