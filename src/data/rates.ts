/**
 * Rates: Standardized pricing and rate configuration
 */

export const rates = {
	evaluation: {
		standard: {
			name: 'Standard Psychological Evaluation',
			price: 1500,
			currency: 'USD',
			description: 'Comprehensive self-pay virtual evaluation for referrals that fit a standard scope.',
			paymentNote: 'Self-pay only. Insurance billing and superbills are not provided.',
		},
		complexHourlyRate: {
			name: 'Complex Evaluation — Hourly Rate',
			price: 250,
			currency: 'USD',
			description: 'Complex or extended evaluations are billed at $250 per hour.',
			paymentNote: 'Self-pay only. Insurance billing and superbills are not provided. Payment due at time of service.',
		},
	},
	clinicianSessions: {
		thirtyMin: {
			name: '30-Minute Session',
			price: 150,
			currency: 'USD',
			duration: '30 minutes',
			description: 'Focused clinician consultation for one clinical or assessment question.',
			paymentNote: 'Due at time of service. Credit card accepted.',
		},
		sixtyMin: {
			name: '60-Minute Session',
			price: 180,
			currency: 'USD',
			duration: '60 minutes',
			description: 'Standard clinician consultation for case review or assessment interpretation.',
			paymentNote: 'Due at time of service. Credit card accepted.',
		},
		ninetyMin: {
			name: '90-Minute Session',
			price: 250,
			currency: 'USD',
			duration: '90 minutes',
			description: 'Extended consultation for complex cases or multi-measure interpretation.',
			paymentNote: 'Due at time of service. Credit card accepted.',
		},
	},
};

export const paymentOptions = {
	paidInFull: {
		label: 'Paid in Full',
		turnaroundDays: 7,
		description: 'Written report within 7 business days of the final testing session. No expedite fee; this is the standard timeline for paid-in-full clients.',
	},
	paymentPlan: {
		label: 'Payment Plan',
		installments: '2–3 payments',
		intervalWeeks: 2,
		description: 'Two or three installments, typically every two weeks. Report and feedback session are delivered when the final payment is complete.',
		turnaroundNote: 'Timeline aligns with final payment date.',
	},
} as const;

export type Rates = typeof rates;
export type PaymentOptions = typeof paymentOptions;
