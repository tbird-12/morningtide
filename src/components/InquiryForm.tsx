import { useState, useCallback, useId, useMemo, useEffect, useRef } from 'react';

const CONTACT_EMAIL = 'info@morningtidecc.com';

type InquiryType = 'evaluation' | 'consultation' | 'ceu';

interface FormState {
	name: string;
	email: string;
	phone: string;
	inquiryType: InquiryType | '';
	evaluationState: string;
	ageFit: string;
	message: string;
	website: string;
}

interface FormErrors {
	name?: string;
	email?: string;
	inquiryType?: string;
	message?: string;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputBase =
	'w-full rounded-2xl border bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-0';

function validate(form: FormState): FormErrors {
	const errors: FormErrors = {};
	if (!form.name.trim()) errors.name = 'Please enter your name.';
	if (!form.email.trim()) {
		errors.email = 'Please enter your email address.';
	} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
		errors.email = 'Please enter a valid email address.';
	}
	if (!form.inquiryType) errors.inquiryType = 'Please choose an inquiry type.';
	if (!form.message.trim()) errors.message = 'Please add a brief logistics note.';
	return errors;
}

export default function InquiryForm() {
	const uid = useId();
	const id = (field: string) => `${uid}-${field}`;
	const [status, setStatus] = useState<Status>('idle');
	const [errorMessage, setErrorMessage] = useState('');
	const [errors, setErrors] = useState<FormErrors>({});
	const formOpenedAt = useRef(0);
	const formRef = useRef<HTMLFormElement>(null);

	const [form, setForm] = useState<FormState>({
		name: '',
		email: '',
		phone: '',
		inquiryType: '',
		evaluationState: 'new-mexico',
		ageFit: '',
		message: '',
		website: '',
	});

	const isEvaluation = form.inquiryType === 'evaluation';

	useEffect(() => {
		formOpenedAt.current = Date.now();
	}, []);

	const stateGuidance = useMemo(() => {
		switch (form.evaluationState) {
			case 'new-mexico':
				return 'Virtual evaluation is available for clients physically located in New Mexico, including Albuquerque, Santa Fe, and Las Cruces.';
			case 'kentucky':
				return 'Virtual evaluation is available to clients physically located in Kentucky under Dr. Cornett’s Kentucky psychologist license.';
			case 'psypact':
				return 'PSYPACT eligibility is reviewed based on the client’s physical location during each session. Current location and applicable credentials are confirmed before scheduling.';
			case 'other':
				return 'Share your location so the practice can confirm whether licensure or PSYPACT eligibility permits evaluation.';
			default:
				return '';
		}
	}, [form.evaluationState]);

	const handleChange = useCallback(
		(
			e: React.ChangeEvent<
				HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
			>,
		) => {
			const { name, value } = e.target;
			setForm((prev) => ({ ...prev, [name]: value }));
			setErrors((prev) => {
				if (!(name in prev)) return prev;
				const next = { ...prev };
				delete next[name as keyof FormErrors];
				return next;
			});
		},
		[],
	);

	const handleSubmit = useCallback(
		async (e: React.FormEvent<HTMLFormElement>) => {
			e.preventDefault();
			const validationErrors = validate(form);
			if (Object.keys(validationErrors).length > 0) {
				setErrors(validationErrors);
				const firstInvalidField = Object.keys(validationErrors)[0];
				requestAnimationFrame(() => {
					formRef.current
						?.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
							`[name="${firstInvalidField}"]`,
						)
						?.focus();
				});
				return;
			}

			setStatus('submitting');
			setErrorMessage('');
			try {
				const payload = new FormData();
				payload.set('name', form.name);
				payload.set('email', form.email);
				payload.set('phone', form.phone);
				payload.set('inquiryType', form.inquiryType);
				payload.set('evaluationState', isEvaluation ? form.evaluationState : '');
				payload.set('ageFit', isEvaluation ? form.ageFit : '');
				payload.set(
					'service',
					form.inquiryType === 'evaluation'
						? 'self-pay-virtual-evaluation'
						: form.inquiryType === 'consultation'
							? 'clinician-consultation'
							: 'ceu-offering',
				);
				payload.set('message', form.message);
				payload.set('website', form.website);
				payload.set('formOpenedAt', formOpenedAt.current.toString());
				payload.set('practice', '');

				const response = await fetch('/api/contact', {
					method: 'POST',
					body: payload,
				});
				if (response.ok) {
					setStatus('success');
					return;
				}

				const body = (await response.json().catch(() => null)) as
					| { error?: string }
					| null;
				setErrorMessage(
					body?.error ?? 'Submission failed. Please try again.',
				);
				setStatus('error');
			} catch {
				setErrorMessage('Unable to reach the contact service. Please try again.');
				setStatus('error');
			}
		},
		[form, isEvaluation],
	);

	if (status === 'success') {
		return (
			<div
				className="flex flex-col items-center gap-4 rounded-3xl border border-line-soft bg-section-tint p-8 text-center"
				role="status"
				aria-live="polite"
			>
				<span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-button-ink">
					<svg
						className="h-6 w-6"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2.5"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d="M20 6 9 17l-5-5" />
					</svg>
				</span>
				<h3 className="text-xl font-semibold text-ink">Inquiry received.</h3>
				<p className="max-w-sm text-sm leading-6 text-muted">
					Thank you. Morningtide will review your inquiry and respond regarding fit and current appointment availability.
				</p>
			</div>
		);
	}

	return (
		<form
			ref={formRef}
			onSubmit={handleSubmit}
			noValidate
			className="space-y-4"
			aria-label="Morningtide inquiry form"
		>
			<div className="rounded-2xl border border-brand/20 bg-brand/5 p-4 text-xs leading-6 text-muted">
				<strong className="text-ink">Privacy note:</strong> This form is for scheduling and
				fit questions only. Do not include protected health information, treatment details, or
				other sensitive clinical information.
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				<div>
					<label htmlFor={id('name')} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-brand">
						Name <span aria-hidden="true">*</span>
					</label>
					<input
						id={id('name')}
						name="name"
						type="text"
						autoComplete="name"
						value={form.name}
						onChange={handleChange}
						className={`${inputBase} ${errors.name ? 'border-red-400' : 'border-line hover:border-brand'}`}
						aria-invalid={!!errors.name || undefined}
						aria-describedby={errors.name ? id('name-err') : undefined}
					/>
					{errors.name && <p id={id('name-err')} className="mt-1 text-xs text-red-600">{errors.name}</p>}
				</div>
				<div>
					<label htmlFor={id('email')} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-brand">
						Email <span aria-hidden="true">*</span>
					</label>
					<input
						id={id('email')}
						name="email"
						type="email"
						autoComplete="email"
						value={form.email}
						onChange={handleChange}
						className={`${inputBase} ${errors.email ? 'border-red-400' : 'border-line hover:border-brand'}`}
						aria-invalid={!!errors.email || undefined}
						aria-describedby={errors.email ? id('email-err') : undefined}
					/>
					{errors.email && <p id={id('email-err')} className="mt-1 text-xs text-red-600">{errors.email}</p>}
				</div>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				<div>
					<label htmlFor={id('phone')} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-brand">
						Phone (optional)
					</label>
					<input
						id={id('phone')}
						name="phone"
						type="tel"
						autoComplete="tel"
						value={form.phone}
						onChange={handleChange}
						placeholder="(555) 555-5555"
						className={`${inputBase} border-line hover:border-brand`}
					/>
				</div>
				<div>
					<label htmlFor={id('inquiryType')} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-brand">
						Inquiry Type <span aria-hidden="true">*</span>
					</label>
					<select
						id={id('inquiryType')}
						name="inquiryType"
						value={form.inquiryType}
						onChange={handleChange}
						className={`${inputBase} ${errors.inquiryType ? 'border-red-400' : 'border-line hover:border-brand'} appearance-none`}
						aria-invalid={!!errors.inquiryType || undefined}
						aria-describedby={errors.inquiryType ? id('inquiryType-err') : undefined}
					>
						<option value="">Select...</option>
						<option value="evaluation">Private Psychological Evaluation</option>
						<option value="consultation">Clinician Case Consultation</option>
						<option value="ceu">CEU Training or Course Inquiry</option>
					</select>
					{errors.inquiryType && (
						<p id={id('inquiryType-err')} className="mt-1 text-xs text-red-600">
							{errors.inquiryType}
						</p>
					)}
				</div>
			</div>

			{isEvaluation && (
				<div className="rounded-2xl border border-line-soft bg-section-tint p-4 space-y-4">
					<p className="text-xs font-semibold uppercase tracking-wide text-brand">
						Evaluation Location & Fit
					</p>
					<div className="grid gap-4 sm:grid-cols-2">
						<div>
							<label htmlFor={id('evaluationState')} className="mb-1.5 block text-xs font-semibold text-muted">
								Where will you be physically located during sessions?
							</label>
							<select
								id={id('evaluationState')}
								name="evaluationState"
								value={form.evaluationState}
								onChange={handleChange}
								className={`${inputBase} border-line hover:border-brand appearance-none`}
							>
								<option value="new-mexico">New Mexico — Albuquerque, Santa Fe, Las Cruces, or elsewhere in NM</option>
								<option value="kentucky">Kentucky</option>
								<option value="psypact">A PSYPACT participating state</option>
								<option value="other">Other State</option>
							</select>
							{stateGuidance && <p className="mt-1.5 text-xs text-muted">{stateGuidance}</p>}
						</div>
						<div>
							<label htmlFor={id('ageFit')} className="mb-1.5 block text-xs font-semibold text-muted">
								Age range (virtual testing fit)
							</label>
							<select
								id={id('ageFit')}
								name="ageFit"
								value={form.ageFit}
								onChange={handleChange}
								className={`${inputBase} border-line hover:border-brand appearance-none`}
							>
								<option value="">Select...</option>
								<option value="late-teen-adult">Late teen to adult (best fit for virtual testing)</option>
								<option value="younger-than-late-teen">Younger than late teen (fit reviewed case-by-case)</option>
								<option value="not-sure">Not sure</option>
							</select>
						</div>
					</div>
				</div>
			)}

			<div>
				<label htmlFor={id('message')} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-brand">
					Brief logistics note <span aria-hidden="true">*</span>
				</label>
				<textarea
					id={id('message')}
					name="message"
					rows={4}
					value={form.message}
					onChange={handleChange}
					placeholder="Share inquiry type, scheduling constraints, and your location. Please avoid clinical details."
					className={`${inputBase} resize-none ${errors.message ? 'border-red-400' : 'border-line hover:border-brand'}`}
					aria-invalid={!!errors.message || undefined}
					aria-describedby={errors.message ? id('message-err') : undefined}
				/>
				{errors.message && <p id={id('message-err')} className="mt-1 text-xs text-red-600">{errors.message}</p>}
			</div>

			<input
				type="text"
				name="website"
				value={form.website}
				onChange={handleChange}
				tabIndex={-1}
				autoComplete="off"
				className="hidden"
				aria-hidden="true"
			/>

			{status === 'error' && (
				<p role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
					{errorMessage} Please email{' '}
					<a href={`mailto:${CONTACT_EMAIL}`} className="underline">
						{CONTACT_EMAIL}
					</a>{' '}
					directly.
				</p>
			)}

			<p className="sr-only" aria-live="polite">
				{status === 'submitting' ? 'Sending your inquiry.' : ''}
			</p>

			<button
				type="submit"
				disabled={status === 'submitting'}
				aria-busy={status === 'submitting'}
				className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-button-ink shadow-brand transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60"
			>
				{status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
			</button>
		</form>
	);
}
