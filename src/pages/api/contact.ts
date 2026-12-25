import type { APIRoute } from 'astro';
import { escapeHtml } from '../../utils/html';
import { EMAIL_REGEX } from '../../utils/validation';
import { rates } from '../../data';

export const GET: APIRoute = () =>
	new Response(JSON.stringify({ ok: true, message: 'Contact API is available.' }), {
		status: 200,
		headers: { 'Content-Type': 'application/json' },
	});

export const POST: APIRoute = async ({ request }) => {
	const json = (body: object, status = 200) =>
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		});

	try {
		const data = await request.formData();
		const name = data.get('name')?.toString().trim() ?? '';
		const email = data.get('email')?.toString().trim() ?? '';
		const practice = data.get('practice')?.toString().trim() ?? '';
		const phone = data.get('phone')?.toString().trim() ?? '';
		const service = data.get('service')?.toString().trim() ?? '';
		const consultationFocus = data.get('consultationFocus')?.toString().trim() ?? '';
		const preferredDate = data.get('preferredDate')?.toString().trim() ?? '';
		const preferredTime = data.get('preferredTime')?.toString().trim() ?? '';
		const message = data.get('message')?.toString().trim() ?? '';

		if (!name || !email || !message) {
			return json({ error: 'Required fields missing.' }, 400);
		}
		if (!EMAIL_REGEX.test(email)) {
			return json({ error: 'Invalid email address.' }, 400);
		}

		const apiKey = import.meta.env.RESEND_API_KEY;
		const toEmail = import.meta.env.CONTACT_TO_EMAIL ?? 'info@morningtidecc.com';

		if (!apiKey) {
			console.log('[contact] no RESEND_API_KEY — would have sent:', { name, email, service, consultationFocus, preferredDate, preferredTime, message });
			return json({ success: true });
		}

		const serviceLabel: Record<string, string> = {
			'30min': `30-Min Consultation ($${rates.clinicianSessions.thirtyMin.price})`,
			'60min': `60-Min Consultation ($${rates.clinicianSessions.sixtyMin.price})`,
			'90min': `90-Min Consultation ($${rates.clinicianSessions.ninetyMin.price})`,
			followup: `Established-Client 60-Min Follow-Up ($${rates.clinicianSessions.followUp.price})`,
			recoupment: `Insurance Recoupment Assistance (${rates.insuranceRecoupment.ratePercent}%, $${rates.insuranceRecoupment.minimumFee} min)`,
			ceu: 'CEU Training',
			consulting: 'Practice Operations / Custom-Scope Project',
			other: 'Other',
		};

		const evaluationLabels: Record<string, string> = {
			adhd: 'ADHD Evaluation',
			autism: 'Autism Spectrum Evaluation',
			audhd: 'AuDHD Evaluation',
			diagnostic: 'Diagnostic Clarification',
			learning: 'Learning Disability Evaluation',
			psypact: 'Telehealth Evaluation (PSYPACT)',
			other: 'Other / Not Sure',
		};

		const allServiceLabels = { ...serviceLabel, ...evaluationLabels };

		const focusLabel: Record<string, string> = {
			clinical: 'Clinical case or assessment consultation',
			'practice-operations': 'Practice operations or business guidance',
			unsure: 'Not sure which area fits',
		};

		const timeLabel: Record<string, string> = {
			morning: 'Morning (8 am – 12 pm ET)',
			afternoon: 'Afternoon (12 pm – 5 pm ET)',
			evening: 'Evening (5 pm – 7 pm ET)',
		};

		const safeName = escapeHtml(name);
		const safeEmail = escapeHtml(email);
		const safePractice = escapeHtml(practice);
		const safePhone = escapeHtml(phone);
		const safeMessage = escapeHtml(message);
		const safeServiceLabel = escapeHtml(allServiceLabels[service] ?? service);
		const safeConsultationFocus = escapeHtml(focusLabel[consultationFocus] ?? consultationFocus);
		const safePreferredDate = escapeHtml(preferredDate);
		const safePreferredTime = escapeHtml(timeLabel[preferredTime] ?? preferredTime);

		const isTimedSession = ['30min', '60min', '90min', 'followup'].includes(service);

		const html = `
<div style="font-family:sans-serif;max-width:600px;color:#2d3230">
  <h2 style="color:#67528a;margin-bottom:8px">New Inquiry — Morningtide</h2>
  <hr style="border:none;border-top:1px solid #c8c2cf;margin-bottom:24px"/>
  <table style="border-collapse:collapse;width:100%">
    <tr><td style="padding:8px 0;color:#6b7571;font-size:13px;width:160px">Name</td><td style="padding:8px 0;font-weight:600">${safeName}</td></tr>
    <tr><td style="padding:8px 0;color:#6b7571;font-size:13px">Reply-to</td><td style="padding:8px 0"><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
    ${safePhone ? `<tr><td style="padding:8px 0;color:#6b7571;font-size:13px">Phone</td><td style="padding:8px 0">${safePhone}</td></tr>` : ''}
    ${safePractice ? `<tr><td style="padding:8px 0;color:#6b7571;font-size:13px">Practice</td><td style="padding:8px 0">${safePractice}</td></tr>` : ''}
    ${service ? `<tr><td style="padding:8px 0;color:#6b7571;font-size:13px">Service</td><td style="padding:8px 0;font-weight:600">${safeServiceLabel}</td></tr>` : ''}
    ${isTimedSession && safeConsultationFocus ? `<tr><td style="padding:8px 0;color:#6b7571;font-size:13px">Consultation Focus</td><td style="padding:8px 0">${safeConsultationFocus}</td></tr>` : ''}
    ${isTimedSession && safePreferredDate ? `<tr><td style="padding:8px 0;color:#6b7571;font-size:13px">Preferred Date</td><td style="padding:8px 0">${safePreferredDate}</td></tr>` : ''}
    ${isTimedSession && safePreferredTime ? `<tr><td style="padding:8px 0;color:#6b7571;font-size:13px">Preferred Time</td><td style="padding:8px 0">${safePreferredTime}</td></tr>` : ''}
  </table>
  <hr style="border:none;border-top:1px solid #c8c2cf;margin:16px 0"/>
  <p style="white-space:pre-wrap;line-height:1.6">${safeMessage}</p>
</div>`.trim();

		const res = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${apiKey}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				from: 'Morningtide Contact Form <noreply@morningtidecc.com>',
				to: toEmail,
				reply_to: email,
				subject: `New inquiry from ${name}${service ? ` — ${allServiceLabels[service] ?? service}` : ''}`,
				html,
			}),
		});

		if (!res.ok) {
			const err = await res.text();
			console.error('[contact] Resend error:', err);
			return json({ error: 'Email delivery failed. Please try again.' }, 502);
		}

		return json({ success: true });
	} catch (err) {
		console.error('[contact] Unexpected error:', err);
		return json({ error: 'Server error. Please try again.' }, 500);
	}
};
