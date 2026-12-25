globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as __exportAll } from "./rolldown-runtime_SJECZJSh.mjs";
import { env } from "cloudflare:workers";
// node_modules/resend/dist/index.mjs
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, {
	enumerable: true,
	configurable: true,
	writable: true,
	value
}) : obj[key] = value;
var __spreadValues = (a, b) => {
	for (var prop in b || (b = {})) if (__hasOwnProp.call(b, prop)) __defNormalProp(a, prop, b[prop]);
	if (__getOwnPropSymbols) {
		for (var prop of __getOwnPropSymbols(b)) if (__propIsEnum.call(b, prop)) __defNormalProp(a, prop, b[prop]);
	}
	return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __async = (__this, __arguments, generator) => {
	return new Promise((resolve, reject) => {
		var fulfilled = (value) => {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		};
		var rejected = (value) => {
			try {
				step(generator.throw(value));
			} catch (e) {
				reject(e);
			}
		};
		var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
		step((generator = generator.apply(__this, __arguments)).next());
	});
};
var version = "4.8.0";
var ApiKeys = class {
	constructor(resend) {
		this.resend = resend;
	}
	create(_0) {
		return __async(this, arguments, function* (payload, options = {}) {
			return yield this.resend.post("/api-keys", payload, options);
		});
	}
	list() {
		return __async(this, null, function* () {
			return yield this.resend.get("/api-keys");
		});
	}
	remove(id) {
		return __async(this, null, function* () {
			return yield this.resend.delete(`/api-keys/${id}`);
		});
	}
};
var Audiences = class {
	constructor(resend) {
		this.resend = resend;
	}
	create(_0) {
		return __async(this, arguments, function* (payload, options = {}) {
			return yield this.resend.post("/audiences", payload, options);
		});
	}
	list() {
		return __async(this, null, function* () {
			return yield this.resend.get("/audiences");
		});
	}
	get(id) {
		return __async(this, null, function* () {
			return yield this.resend.get(`/audiences/${id}`);
		});
	}
	remove(id) {
		return __async(this, null, function* () {
			return yield this.resend.delete(`/audiences/${id}`);
		});
	}
};
function parseAttachments(attachments) {
	return attachments == null ? void 0 : attachments.map((attachment) => ({
		content: attachment.content,
		filename: attachment.filename,
		path: attachment.path,
		content_type: attachment.contentType,
		inline_content_id: attachment.inlineContentId
	}));
}
function parseEmailToApiOptions(email) {
	return {
		attachments: parseAttachments(email.attachments),
		bcc: email.bcc,
		cc: email.cc,
		from: email.from,
		headers: email.headers,
		html: email.html,
		reply_to: email.replyTo,
		scheduled_at: email.scheduledAt,
		subject: email.subject,
		tags: email.tags,
		text: email.text,
		to: email.to
	};
}
var Batch = class {
	constructor(resend) {
		this.resend = resend;
	}
	send(_0) {
		return __async(this, arguments, function* (payload, options = {}) {
			return this.create(payload, options);
		});
	}
	create(_0) {
		return __async(this, arguments, function* (payload, options = {}) {
			const emails = [];
			for (const email of payload) {
				if (email.react) {
					if (!this.renderAsync) try {
						const { renderAsync } = yield import("./browser_CgpM3jB9.mjs").then((n) => n.t);
						this.renderAsync = renderAsync;
					} catch (error) {
						throw new Error("Failed to render React component. Make sure to install `@react-email/render`");
					}
					email.html = yield this.renderAsync(email.react);
					email.react = void 0;
				}
				emails.push(parseEmailToApiOptions(email));
			}
			return yield this.resend.post("/emails/batch", emails, options);
		});
	}
};
var Broadcasts = class {
	constructor(resend) {
		this.resend = resend;
	}
	create(_0) {
		return __async(this, arguments, function* (payload, options = {}) {
			if (payload.react) {
				if (!this.renderAsync) try {
					const { renderAsync } = yield import("./browser_CgpM3jB9.mjs").then((n) => n.t);
					this.renderAsync = renderAsync;
				} catch (error) {
					throw new Error("Failed to render React component. Make sure to install `@react-email/render`");
				}
				payload.html = yield this.renderAsync(payload.react);
			}
			return yield this.resend.post("/broadcasts", {
				name: payload.name,
				audience_id: payload.audienceId,
				preview_text: payload.previewText,
				from: payload.from,
				html: payload.html,
				reply_to: payload.replyTo,
				subject: payload.subject,
				text: payload.text
			}, options);
		});
	}
	send(id, payload) {
		return __async(this, null, function* () {
			return yield this.resend.post(`/broadcasts/${id}/send`, { scheduled_at: payload == null ? void 0 : payload.scheduledAt });
		});
	}
	list() {
		return __async(this, null, function* () {
			return yield this.resend.get("/broadcasts");
		});
	}
	get(id) {
		return __async(this, null, function* () {
			return yield this.resend.get(`/broadcasts/${id}`);
		});
	}
	remove(id) {
		return __async(this, null, function* () {
			return yield this.resend.delete(`/broadcasts/${id}`);
		});
	}
	update(id, payload) {
		return __async(this, null, function* () {
			return yield this.resend.patch(`/broadcasts/${id}`, {
				name: payload.name,
				audience_id: payload.audienceId,
				from: payload.from,
				html: payload.html,
				text: payload.text,
				subject: payload.subject,
				reply_to: payload.replyTo,
				preview_text: payload.previewText
			});
		});
	}
};
var Contacts = class {
	constructor(resend) {
		this.resend = resend;
	}
	create(_0) {
		return __async(this, arguments, function* (payload, options = {}) {
			return yield this.resend.post(`/audiences/${payload.audienceId}/contacts`, {
				unsubscribed: payload.unsubscribed,
				email: payload.email,
				first_name: payload.firstName,
				last_name: payload.lastName
			}, options);
		});
	}
	list(options) {
		return __async(this, null, function* () {
			return yield this.resend.get(`/audiences/${options.audienceId}/contacts`);
		});
	}
	get(options) {
		return __async(this, null, function* () {
			if (!options.id && !options.email) return {
				data: null,
				error: {
					message: "Missing `id` or `email` field.",
					name: "missing_required_field"
				}
			};
			return yield this.resend.get(`/audiences/${options.audienceId}/contacts/${(options == null ? void 0 : options.email) ? options == null ? void 0 : options.email : options == null ? void 0 : options.id}`);
		});
	}
	update(payload) {
		return __async(this, null, function* () {
			if (!payload.id && !payload.email) return {
				data: null,
				error: {
					message: "Missing `id` or `email` field.",
					name: "missing_required_field"
				}
			};
			return yield this.resend.patch(`/audiences/${payload.audienceId}/contacts/${(payload == null ? void 0 : payload.email) ? payload == null ? void 0 : payload.email : payload == null ? void 0 : payload.id}`, {
				unsubscribed: payload.unsubscribed,
				first_name: payload.firstName,
				last_name: payload.lastName
			});
		});
	}
	remove(payload) {
		return __async(this, null, function* () {
			if (!payload.id && !payload.email) return {
				data: null,
				error: {
					message: "Missing `id` or `email` field.",
					name: "missing_required_field"
				}
			};
			return yield this.resend.delete(`/audiences/${payload.audienceId}/contacts/${(payload == null ? void 0 : payload.email) ? payload == null ? void 0 : payload.email : payload == null ? void 0 : payload.id}`);
		});
	}
};
function parseDomainToApiOptions(domain) {
	return {
		name: domain.name,
		region: domain.region,
		custom_return_path: domain.customReturnPath
	};
}
var Domains = class {
	constructor(resend) {
		this.resend = resend;
	}
	create(_0) {
		return __async(this, arguments, function* (payload, options = {}) {
			return yield this.resend.post("/domains", parseDomainToApiOptions(payload), options);
		});
	}
	list() {
		return __async(this, null, function* () {
			return yield this.resend.get("/domains");
		});
	}
	get(id) {
		return __async(this, null, function* () {
			return yield this.resend.get(`/domains/${id}`);
		});
	}
	update(payload) {
		return __async(this, null, function* () {
			return yield this.resend.patch(`/domains/${payload.id}`, {
				click_tracking: payload.clickTracking,
				open_tracking: payload.openTracking,
				tls: payload.tls
			});
		});
	}
	remove(id) {
		return __async(this, null, function* () {
			return yield this.resend.delete(`/domains/${id}`);
		});
	}
	verify(id) {
		return __async(this, null, function* () {
			return yield this.resend.post(`/domains/${id}/verify`);
		});
	}
};
var Emails = class {
	constructor(resend) {
		this.resend = resend;
	}
	send(_0) {
		return __async(this, arguments, function* (payload, options = {}) {
			return this.create(payload, options);
		});
	}
	create(_0) {
		return __async(this, arguments, function* (payload, options = {}) {
			if (payload.react) {
				if (!this.renderAsync) try {
					const { renderAsync } = yield import("./browser_CgpM3jB9.mjs").then((n) => n.t);
					this.renderAsync = renderAsync;
				} catch (error) {
					throw new Error("Failed to render React component. Make sure to install `@react-email/render`");
				}
				payload.html = yield this.renderAsync(payload.react);
			}
			return yield this.resend.post("/emails", parseEmailToApiOptions(payload), options);
		});
	}
	get(id) {
		return __async(this, null, function* () {
			return yield this.resend.get(`/emails/${id}`);
		});
	}
	update(payload) {
		return __async(this, null, function* () {
			return yield this.resend.patch(`/emails/${payload.id}`, { scheduled_at: payload.scheduledAt });
		});
	}
	cancel(id) {
		return __async(this, null, function* () {
			return yield this.resend.post(`/emails/${id}/cancel`);
		});
	}
};
var defaultBaseUrl = "https://api.resend.com";
var defaultUserAgent = `resend-node:${version}`;
var baseUrl = typeof process !== "undefined" && {} ? {}.RESEND_BASE_URL || defaultBaseUrl : defaultBaseUrl;
var userAgent = typeof process !== "undefined" && {} ? {}.RESEND_USER_AGENT || defaultUserAgent : defaultUserAgent;
var Resend = class {
	constructor(key) {
		this.key = key;
		this.apiKeys = new ApiKeys(this);
		this.audiences = new Audiences(this);
		this.batch = new Batch(this);
		this.broadcasts = new Broadcasts(this);
		this.contacts = new Contacts(this);
		this.domains = new Domains(this);
		this.emails = new Emails(this);
		if (!key) {
			if (typeof process !== "undefined" && {}) this.key = {}.RESEND_API_KEY;
			if (!this.key) throw new Error("Missing API key. Pass it to the constructor `new Resend(\"re_123\")`");
		}
		this.headers = new Headers({
			Authorization: `Bearer ${this.key}`,
			"User-Agent": userAgent,
			"Content-Type": "application/json"
		});
	}
	fetchRequest(_0) {
		return __async(this, arguments, function* (path, options = {}) {
			try {
				const response = yield fetch(`${baseUrl}${path}`, options);
				if (!response.ok) try {
					const rawError = yield response.text();
					return {
						data: null,
						error: JSON.parse(rawError)
					};
				} catch (err) {
					if (err instanceof SyntaxError) return {
						data: null,
						error: {
							name: "application_error",
							message: "Internal server error. We are unable to process your request right now, please try again later."
						}
					};
					const error = {
						message: response.statusText,
						name: "application_error"
					};
					if (err instanceof Error) return {
						data: null,
						error: __spreadProps(__spreadValues({}, error), { message: err.message })
					};
					return {
						data: null,
						error
					};
				}
				return {
					data: yield response.json(),
					error: null
				};
			} catch (error) {
				return {
					data: null,
					error: {
						name: "application_error",
						message: "Unable to fetch data. The request could not be resolved."
					}
				};
			}
		});
	}
	post(_0, _1) {
		return __async(this, arguments, function* (path, entity, options = {}) {
			const headers = new Headers(this.headers);
			if (options.idempotencyKey) headers.set("Idempotency-Key", options.idempotencyKey);
			const requestOptions = __spreadValues({
				method: "POST",
				headers,
				body: JSON.stringify(entity)
			}, options);
			return this.fetchRequest(path, requestOptions);
		});
	}
	get(_0) {
		return __async(this, arguments, function* (path, options = {}) {
			const requestOptions = __spreadValues({
				method: "GET",
				headers: this.headers
			}, options);
			return this.fetchRequest(path, requestOptions);
		});
	}
	put(_0, _1) {
		return __async(this, arguments, function* (path, entity, options = {}) {
			const requestOptions = __spreadValues({
				method: "PUT",
				headers: this.headers,
				body: JSON.stringify(entity)
			}, options);
			return this.fetchRequest(path, requestOptions);
		});
	}
	patch(_0, _1) {
		return __async(this, arguments, function* (path, entity, options = {}) {
			const requestOptions = __spreadValues({
				method: "PATCH",
				headers: this.headers,
				body: JSON.stringify(entity)
			}, options);
			return this.fetchRequest(path, requestOptions);
		});
	}
	delete(path, query) {
		return __async(this, null, function* () {
			const requestOptions = {
				method: "DELETE",
				headers: this.headers,
				body: JSON.stringify(query)
			};
			return this.fetchRequest(path, requestOptions);
		});
	}
};
// src/utils/html.ts
/**
* Escapes HTML special characters to prevent XSS when interpolating
* user-supplied strings into HTML email bodies.
*/
function escapeHtml(str) {
	return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
// src/utils/validation.ts
/** Basic RFC-5322-compatible email validation regex. */
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// src/pages/api/contact.ts
var contact_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var MIN_FORM_COMPLETION_MS = 2e3;
var INQUIRY_LABELS = {
	"self-pay-virtual-evaluation": "Self-Pay Virtual Evaluation",
	"clinician-consultation": "Clinician Case Consultation",
	"ceu-offering": "CEU Offering"
};
var EVALUATION_STATE_LABELS = {
	"new-mexico": "New Mexico (Albuquerque, Santa Fe, or Las Cruces)",
	psypact: "Another PSYPACT participating state",
	other: "Other State"
};
var AGE_FIT_LABELS = {
	"late-teen-adult": "Late teen to adult (best fit for virtual testing)",
	"younger-than-late-teen": "Younger than late teen (fit reviewed case-by-case)",
	"not-sure": "Not sure"
};
var json = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: { "Content-Type": "application/json" }
});
var POST = async ({ request }) => {
	try {
		const data = await request.formData();
		if (data.get("website")?.toString().trim() ?? "") return json({ success: true });
		const formOpenedAt = Number(data.get("formOpenedAt"));
		const elapsedMs = Date.now() - formOpenedAt;
		if (!Number.isFinite(formOpenedAt) || formOpenedAt <= 0 || elapsedMs < MIN_FORM_COMPLETION_MS) return json({ success: true });
		const name = data.get("name")?.toString().trim() ?? "";
		const email = data.get("email")?.toString().trim() ?? "";
		const phone = data.get("phone")?.toString().trim() ?? "";
		const service = data.get("service")?.toString().trim() ?? "";
		const inquiryType = data.get("inquiryType")?.toString().trim() ?? "";
		const evaluationState = data.get("evaluationState")?.toString().trim() ?? "";
		const ageFit = data.get("ageFit")?.toString().trim() ?? "";
		const message = data.get("message")?.toString().trim() ?? "";
		if (!name || !email || !service || !message) return json({ error: "Required fields missing." }, 400);
		if (!EMAIL_REGEX.test(email)) return json({ error: "Invalid email address." }, 400);
		const apiKey = env.RESEND_API_KEY;
		const toEmail = env.CONTACT_TO_EMAIL || "info@morningtidecc.com";
		if (!apiKey) {
			console.error("[contact] Missing RESEND_API_KEY.");
			return json({ error: "Email service is not configured." }, 500);
		}
		const resend = new Resend(apiKey);
		const safeName = escapeHtml(name);
		const safeEmail = escapeHtml(email);
		const safePhone = escapeHtml(phone);
		const safeService = escapeHtml(INQUIRY_LABELS[service] ?? service);
		const safeType = escapeHtml(inquiryType || "Not specified");
		const safeEvalState = escapeHtml(EVALUATION_STATE_LABELS[evaluationState] ?? evaluationState);
		const safeAgeFit = escapeHtml(AGE_FIT_LABELS[ageFit] ?? ageFit);
		const safeMessage = escapeHtml(message);
		const showEvaluationMeta = service === "self-pay-virtual-evaluation";
		const html = `
<div style="font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif; max-width: 700px; color: #1E1208;">
  <h2 style="margin-bottom: 6px; color: #145E5E;">New Inquiry — Morningtide Consulting and Collective</h2>
  <p style="margin: 0 0 14px; color: #5A4A3C;">Non-PHI inquiry summary submitted from morningtidecc.com</p>
  <hr style="border: none; border-top: 1px solid #CBBDB0; margin-bottom: 20px;" />
  <table style="border-collapse: collapse; width: 100%;">
    <tr><td style="padding: 7px 0; width: 220px; color: #5A4A3C; font-size: 13px;">Name</td><td style="padding: 7px 0; font-weight: 600;">${safeName}</td></tr>
    <tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Reply-to</td><td style="padding: 7px 0;"><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
    ${safePhone ? `<tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Phone</td><td style="padding: 7px 0;">${safePhone}</td></tr>` : ""}
    <tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Inquiry Type</td><td style="padding: 7px 0;">${safeType}</td></tr>
    <tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Requested Service</td><td style="padding: 7px 0; font-weight: 600;">${safeService}</td></tr>
    ${showEvaluationMeta && safeEvalState ? `<tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Evaluation Location</td><td style="padding: 7px 0;">${safeEvalState}</td></tr>` : ""}
    ${showEvaluationMeta && safeAgeFit ? `<tr><td style="padding: 7px 0; color: #5A4A3C; font-size: 13px;">Age Fit</td><td style="padding: 7px 0;">${safeAgeFit}</td></tr>` : ""}
  </table>
  <hr style="border: none; border-top: 1px solid #CBBDB0; margin: 20px 0 14px;" />
  <p style="margin: 0 0 6px; font-size: 13px; color: #5A4A3C;">Message</p>
  <p style="margin: 0; white-space: pre-wrap; line-height: 1.65;">${safeMessage}</p>
</div>
`.trim();
		const response = await resend.emails.send({
			from: "Morningtide Contact Form <info@morningtidecc.com>",
			to: toEmail,
			replyTo: email,
			subject: `New inquiry — ${INQUIRY_LABELS[service] ?? service}`,
			html
		});
		if (response.error) {
			console.error("[contact] Resend error:", response.error);
			return json({ error: "Email delivery failed." }, 502);
		}
		return json({ success: true });
	} catch (error) {
		console.error("[contact] Unexpected error:", error);
		return json({ error: "Server error. Please try again." }, 500);
	}
};
var GET = () => json({
	ok: true,
	message: "Contact API is available."
}, 200);
// \0virtual:astro:page:src/pages/api/contact@_@ts
var page = () => contact_exports;
export { page };
