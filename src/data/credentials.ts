export const credentials = {
	assessmentExperience: '8+ years',
	twilightEvaluations: '1,000+',
	cliniciansSupervised: '8+',
	/** Typical business days from last testing session to written report — paid-in-full clients */
	reportTurnaround: '7 business days',
	/** Turnaround note for payment plan clients */
	reportTurnaroundPlan: 'Report delivered at feedback session',
	availability: 'Limited Monday and Tuesday evaluation availability',
	/** Headline availability claim — no months-long waitlist */
	noWaitlist: true,
	licensure: ['New Mexico', 'Kentucky', 'PSYPACT'],
	/** NM licensing note — Morningtide serves clients physically located in NM */
	nmServiceNote: 'Clients must be physically located in New Mexico at the time of service (NM psychologist license)',
	twilightPsychology: {
		name: 'Twilight Psychology',
		url: 'https://twilightpsychology.com',
	},
} as const;
