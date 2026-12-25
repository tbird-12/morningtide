import { describe, it, expect } from 'vitest';
import { socialMedia, contactInfo, logoConfig } from '../../data/socialMedia';

describe('socialMedia', () => {
	it('contains at least one social link', () => {
		expect(socialMedia.length).toBeGreaterThan(0);
	});

	it('all hrefs start with https://', () => {
		socialMedia.forEach((link) => {
			expect(link.href).toMatch(/^https:\/\//);
		});
	});

	it('all links have a non-empty ariaLabel', () => {
		socialMedia.forEach((link) => {
			expect(link.ariaLabel).toBeTruthy();
		});
	});

	it('platforms are valid values', () => {
		const validPlatforms = ['linkedin', 'facebook'];
		socialMedia.forEach((link) => {
			expect(validPlatforms).toContain(link.platform);
		});
	});
});

describe('contactInfo', () => {
	it('uses the canonical morningtidecc.com email', () => {
		expect(contactInfo.email).toBe('info@morningtidecc.com');
	});

	it('email does not reference the wrong domain', () => {
		expect(contactInfo.email).not.toContain('morningtideconsulting.com');
	});

	it('phone is in E.164 format', () => {
		expect(contactInfo.phone).toMatch(/^\+1\d{10}$/);
	});

	it('phoneDisplay includes country code', () => {
		expect(contactInfo.phoneDisplay).toContain('+1');
	});

});

describe('logoConfig', () => {
	it('has a non-empty alt text', () => {
		expect(logoConfig.alt).toBeTruthy();
	});

});

