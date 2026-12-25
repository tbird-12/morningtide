import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const loadContact = () => import('../../pages/api/contact');

function makeRequest(fields: Record<string, string>): Request {
	const body = new FormData();
	Object.entries(fields).forEach(([key, value]) => body.append(key, value));
	return new Request('http://localhost/api/contact', { method: 'POST', body });
}

const humanFields = {
	formOpenedAt: (Date.now() - 3_000).toString(),
};

describe('GET /api/contact', () => {
	it('returns 200 with ok:true', async () => {
		const { GET } = await loadContact();
		const response = await GET({ request: new Request('http://localhost/api/contact') } as never);

		expect(response.status).toBe(200);
		await expect(response.json()).resolves.toMatchObject({ ok: true });
	});
});

describe('POST /api/contact — validation', () => {
	beforeEach(() => {
		vi.unstubAllEnvs();
		vi.stubEnv('RESEND_API_KEY', '');
		vi.resetModules();
		vi.spyOn(console, 'error').mockImplementation(() => {});
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('returns 400 when a required field is missing', async () => {
		const { POST } = await loadContact();
		const response = await POST({
			request: makeRequest({
				...humanFields,
				email: 'alice@example.com',
				service: 'self-pay-virtual-evaluation',
				message: 'I would like to learn more.',
			}),
		} as never);

		expect(response.status).toBe(400);
		await expect(response.json()).resolves.toMatchObject({ error: expect.stringMatching(/required/i) });
	});

	it('returns 400 when the service is missing', async () => {
		const { POST } = await loadContact();
		const response = await POST({
			request: makeRequest({
				...humanFields,
				name: 'Alice',
				email: 'alice@example.com',
				message: 'I would like to learn more.',
			}),
		} as never);

		expect(response.status).toBe(400);
	});

	it('returns 400 for an invalid email address', async () => {
		const { POST } = await loadContact();
		const response = await POST({
			request: makeRequest({
				...humanFields,
				name: 'Alice',
				email: 'not-an-email',
				service: 'clinician-consultation',
				message: 'I have a case consultation question.',
			}),
		} as never);

		expect(response.status).toBe(400);
		await expect(response.json()).resolves.toMatchObject({ error: expect.stringMatching(/invalid email/i) });
	});

	it('returns 500 when a valid inquiry reaches an unconfigured email service', async () => {
		const { POST } = await loadContact();
		const response = await POST({
			request: makeRequest({
				...humanFields,
				name: 'Alice',
				email: 'alice@example.com',
				service: 'self-pay-virtual-evaluation',
				inquiryType: 'evaluation',
				evaluationState: 'new-mexico',
				ageFit: 'late-teen-adult',
				message: 'I would like to discuss logistics.',
			}),
		} as never);

		expect(response.status).toBe(500);
		await expect(response.json()).resolves.toMatchObject({
			error: expect.stringMatching(/not configured/i),
		});
	});

	it('treats a honeypot submission as a successful bot filter', async () => {
		const { POST } = await loadContact();
		const response = await POST({
			request: makeRequest({
				website: 'https://spam.example',
				name: 'Bot',
				email: 'bot@example.com',
				service: 'ceu-offering',
				message: 'Spam',
			}),
		} as never);

		expect(response.status).toBe(200);
		await expect(response.json()).resolves.toMatchObject({ success: true });
	});

	it('silently rejects submissions completed in under two seconds', async () => {
		const { POST } = await loadContact();
		const response = await POST({
			request: makeRequest({
				name: 'Bot',
				email: 'bot@example.com',
				service: 'ceu-offering',
				message: 'Spam',
				formOpenedAt: Date.now().toString(),
			}),
		} as never);

		expect(response.status).toBe(200);
		await expect(response.json()).resolves.toMatchObject({ success: true });
	});

	it('does not reject names containing HTML syntax before email delivery', async () => {
		const { POST } = await loadContact();
		const response = await POST({
			request: makeRequest({
				...humanFields,
				name: '<script>alert(1)</script>',
				email: 'xss@example.com',
				service: 'clinician-consultation',
				message: 'Test message',
			}),
		} as never);

		expect(response.status).toBe(500);
		await expect(response.json()).resolves.toMatchObject({
			error: expect.stringMatching(/not configured/i),
		});
	});
});
