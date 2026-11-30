import { describe, it, expect } from 'vitest';
import { rates } from '../../data/rates';

describe('rates', () => {
	it('exposes clinicianSessions, insuranceRecoupment, and ceuTrainings', () => {
		expect(rates).toHaveProperty('clinicianSessions');
		expect(rates).toHaveProperty('insuranceRecoupment');
		expect(rates).toHaveProperty('ceuTrainings');
	});

	describe('clinicianSessions', () => {
		const tiers = ['thirtyMin', 'sixtyMin', 'ninetyMin', 'followUp'] as const;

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

		it('follow-up is a 60-minute session at $150 for established clients', () => {
			const { followUp } = rates.clinicianSessions;
			expect(followUp.price).toBe(150);
			expect(followUp.duration).toBe('60 minutes');
			expect(followUp.description).toMatch(/established clients/i);
		});

		it.each(tiers)('%s has a paymentNote', (key) => {
			expect(rates.clinicianSessions[key].paymentNote).toBeTruthy();
		});
	});

	describe('insuranceRecoupment', () => {
		it('has zero initialCharge', () => {
			expect(rates.insuranceRecoupment.initialCharge).toBe(0);
		});

		it('ratePercent is 10', () => {
			expect(rates.insuranceRecoupment.ratePercent).toBe(10);
		});

		it('minimumFee is positive', () => {
			expect(rates.insuranceRecoupment.minimumFee).toBeGreaterThan(0);
		});
	});

	describe('ceuTrainings', () => {
		it('minHours is less than maxHours', () => {
			expect(rates.ceuTrainings.minHours).toBeLessThan(rates.ceuTrainings.maxHours);
		});
	});
});
