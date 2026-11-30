/**
 * Rates: Standardized pricing and rate configuration
 */

export const rates = {
	clinicianSessions: {
		thirtyMin: {
			name: '30-Minute Session',
			price: 150,
			currency: 'USD',
			duration: '30 minutes',
			description:
				'Focused session for a targeted question — insurance billing, EHR audit, or insurance payer setup.',
			paymentNote: 'Due at time of service. Credit card accepted.',
		},
		sixtyMin: {
			name: '60-Minute Session',
			price: 180,
			currency: 'USD',
			duration: '60 minutes',
			description:
				'Standard consultation covering billing workflows, credentialing strategy, or practice operations.',
			paymentNote: 'Due at time of service. Credit card accepted.',
		},
		ninetyMin: {
			name: '90-Minute Session',
			price: 250,
			currency: 'USD',
			duration: '90 minutes',
			description:
				'Extended session for complex billing situations, comprehensive EHR audits, or multi-payer credentialing.',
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
		description: 'Continuing education for clinicians on ADHD and autism assessment. Quoted by audience and format.',
		minHours: 3,
		maxHours: 30,
	},
};

export type Rates = typeof rates;
