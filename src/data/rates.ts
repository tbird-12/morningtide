/**
 * Rates: Standardized pricing and rate configuration
 */

export const rates = {
	evaluation: {
		hourlyRate: {
			name: 'Psychological Evaluation — Hourly Rate',
			price: 250,
			currency: 'USD',
			description: 'All evaluations billed at $250 per hour. Total cost depends on the scope of evaluation requested.',
			paymentNote: 'Self-pay only. No insurance accepted. Payment due at time of service.',
		},
		typical: {
			adhd: { hours: '4–8', cost: '$1,000–$2,000' },
			autism: { hours: '6–12', cost: '$1,500–$3,000' },
			comprehensive: { hours: '8–14', cost: '$2,000–$3,500' },
		},
	},
	clinicianSessions: {
		thirtyMin: {
			name: '30-Minute Session',
			price: 150,
			currency: 'USD',
			duration: '30 minutes',
			description:
				'Focused consultation for one clinical, assessment, administrative, or private-practice question.',
			paymentNote: 'Due at time of service. Credit card accepted.',
		},
		sixtyMin: {
			name: '60-Minute Session',
			price: 180,
			currency: 'USD',
			duration: '60 minutes',
			description:
				'Standard consultation for case review, assessment interpretation, credentialing, or practice operations.',
			paymentNote: 'Due at time of service. Credit card accepted.',
		},
		ninetyMin: {
			name: '90-Minute Session',
			price: 250,
			currency: 'USD',
			duration: '90 minutes',
			description:
				'Extended consultation for complex cases, multi-measure interpretation, or broad practice and revenue reviews.',
			paymentNote: 'Due at time of service. Credit card accepted.',
		},
		followUp: {
			name: 'Established-Client Follow-Up',
			price: 150,
			currency: 'USD',
			duration: '60 minutes',
			description:
				'One-hour follow-up for established clients continuing or combining prior consultation topics.',
			paymentNote: 'Due at time of service. Credit card accepted.',
		},
	},
	insuranceRecoupment: {
		name: 'Insurance Recoupment Assistance',
		ratePercent: 10,
		minimumFee: 200,
		initialCharge: 0,
		currency: 'USD',
		description:
			'No upfront charge — 10% of the amount recovered, with a $200 minimum. Assistance negotiating and resolving insurer recoupment demands.',
	},
	ceuTrainings: {
		name: 'CEU Training Programs',
		currency: 'USD',
		description: 'Continuing education for clinicians on cases, differential diagnosis, assessment administration and interpretation, ADHD, autism, and high-masking adults.',
		minHours: 3,
		maxHours: 30,
	},
};

export type Rates = typeof rates;
