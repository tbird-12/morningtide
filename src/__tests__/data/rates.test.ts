import { describe, it, expect } from 'vitest';
import { rates } from '../../data/rates';

describe('rates', () => {
	it('exposes evaluation and clinician session rates', () => {
		expect(rates).toHaveProperty('evaluation');
		expect(rates).toHaveProperty('clinicianSessions');
	});

	describe('clinicianSessions', () => {
		const tiers = ['thirtyMin', 'sixtyMin', 'ninetyMin'] as const;

		it.each(tiers)('%s has a positive price', (key) => {
			expect(rates.clinicianSessions[key].price).toBeGreaterThan(0);
		});

		it.each(tiers)('%s uses USD', (key) => {
			expect(rates.clinicianSessions[key].currency).toBe('USD');
		});

		it('sessions are ordered by ascending price', () => {
			const { thirtyMin, sixtyMin, ninetyMin } = rates.clinicianSessions;
			expect(thirtyMin.price).toBeLessThan(sixtyMin.price);
			expect(sixtyMin.price).toBeLessThan(ninetyMin.price);
		});

		it.each(tiers)('%s has a paymentNote', (key) => {
			expect(rates.clinicianSessions[key].paymentNote).toBeTruthy();
		});
	});

	it('uses the current evaluation fee model', () => {
		expect(rates.evaluation.standard.price).toBe(1500);
		expect(rates.evaluation.complexHourlyRate.price).toBe(250);
	});
});
