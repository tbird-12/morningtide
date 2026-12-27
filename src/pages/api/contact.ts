import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { Resend } from 'resend';
import { escapeHtml } from '../../utils/html';
import { EMAIL_REGEX } from '../../utils/validation';

export const prerender = false;

const MIN_FORM_COMPLETION_MS = 2_000;

const INQUIRY_LABELS: Record<string, string> = {
	'self-pay-virtual-evaluation': 'Self-Pay Virtual Evaluation',
	'clinician-consultation': 'Clinician Case Consultation',
	'ceu-offering': 'CEU Offering',
};

const EVALUATION_STATE_LABELS: Record<string, string> = {
	'new-mexico': 'New Mexico (e.g., Albuquerque, Santa Fe)',
	kentucky: 'Kentucky',
	psypact: 'A PSYPACT participating state',
	other: 'Other State (Not PSYPACT)',
};

const AGE_FIT_LABELS: Record<string, string> = {
	'late-teen-adult': 'Late teen to adult (best fit for virtual testing)',
	'younger-than-late-teen': 'Younger than 15 (fit reviewed case-by-case)',
	'not-sure': 'Not sure',
};

const json = (body: object, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});

export const POST: APIRoute = async ({ request }) => {
	try {
		const data = await request.formData();

		const website = data.get('website')?.toString().trim() ?? '';
		if (website) {
			return json({ success: true });
		}

		const formOpenedAt = Number(data.get('formOpenedAt'));
		const elapsedMs = Date.now() - formOpenedAt;
		if (
			!Number.isFinite(formOpenedAt) ||
			formOpenedAt <= 0 ||
			elapsedMs < MIN_FORM_COMPLETION_MS
		) {
			return json({ success: true });
		}

		const name = data.get('name')?.toString().trim() ?? '';
		const email = data.get('email')?.toString().trim() ?? '';
		const phone = data.get('phone')?.toString().trim() ?? '';
		const service = data.get('service')?.toString().trim() ?? '';
		const inquiryType = data.get('inquiryType')?.toString().trim() ?? '';
		const evaluationState = data.get('evaluationState')?.toString().trim() ?? '';
		const ageFit = data.get('ageFit')?.toString().trim() ?? '';
		const message = data.get('message')?.toString().trim() ?? '';

		if (!name || !email || !service || !message) {
			return json({ error: 'Required fields missing.' }, 400);
		}
		if (!EMAIL_REGEX.test(email)) {
			return json({ error: 'Invalid email address.' }, 400);
		}

		const apiKey = env.RESEND_API_KEY;
		const toEmail = env.CONTACT_TO_EMAIL || 'info@morningtidecc.com';
		if (!apiKey) {
			console.error('[contact] Missing RESEND_API_KEY.');
			return json({ error: 'Email service is not configured.' }, 500);
		}

		const resend = new Resend(apiKey);

		const safeName = escapeHtml(name);
		const safeEmail = escapeHtml(email);
		const safePhone = escapeHtml(phone);
		const safeService = escapeHtml(INQUIRY_LABELS[service] ?? service);
		const safeType = escapeHtml(inquiryType || 'Not specified');
		const safeEvalState = escapeHtml(
			EVALUATION_STATE_LABELS[evaluationState] ?? evaluationState,
		);
		const safeAgeFit = escapeHtml(AGE_FIT_LABELS[ageFit] ?? ageFit);
		const safeMessage = escapeHtml(message);

		const showEvaluationMeta = service === 'self-pay-virtual-evaluation';

		const html = `
<div style="font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif; max-width: 700px; color: #1E1208;">
  <h2 style="margin-bottom: 6px; color: #145E5E;">New Inquiry — Morningtide Consulting and Collective</h2>
  <p style="margin: 0 0 14px; color: #5A4A3C;">Non-PHI inquiry summary submitted from morningtidecc.com</p>
  <hr style="border: none; border-top: 1px solid #CBBDB0; margin-bottom: 20px;" />
  <table style="border-collapse: collapse; width: 100%;">
    <tr><td style="padding: 7px 0; width: 220px; color: #5A4A3C; font-size: 13px;">Name</td><td style="padding: 7px 0; font-weight: 600;">${safeName}</td></tr>
    <tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Reply-to</td><td style="padding: 7px 0;"><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
    ${safePhone ? `<tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Phone</td><td style="padding: 7px 0;">${safePhone}</td></tr>` : ''}
    <tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Inquiry Type</td><td style="padding: 7px 0;">${safeType}</td></tr>
    <tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Requested Service</td><td style="padding: 7px 0; font-weight: 600;">${safeService}</td></tr>
    ${showEvaluationMeta && safeEvalState ? `<tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Evaluation Location</td><td style="padding: 7px 0;">${safeEvalState}</td></tr>` : ''}
    ${showEvaluationMeta && safeAgeFit ? `<tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Age Fit</td><td style="padding: 7px 0;">${safeAgeFit}</td></tr>` : ''}
  </table>
  <hr style="border: none; border-top: 1px solid #CBBDB0; margin: 20px 0 14px;" />
  <p style="margin: 0 0 6px; font-size: 13px; color: #5A4A3C;">Message</p>
  <p style="margin: 0; white-space: pre-wrap; line-height: 1.65;">${safeMessage}</p>
</div>
`.trim();

		const response = await resend.emails.send({
			from: 'Morningtide Contact Form <info@morningtidecc.com>',
			to: toEmail,
			replyTo: email,
			subject: `New inquiry — ${INQUIRY_LABELS[service] ?? service}`,
			html,
		});

		if (response.error) {
			console.error('[contact] Resend error:', response.error);
			return json({ error: 'Email delivery failed.' }, 502);
		}

		return json({ success: true });
	} catch (error) {
		console.error('[contact] Unexpected error:', error);
		return json({ error: 'Server error. Please try again.' }, 500);
	}
};

export const GET: APIRoute = () =>
	json({ ok: true, message: 'Contact API is available.' }, 200);
