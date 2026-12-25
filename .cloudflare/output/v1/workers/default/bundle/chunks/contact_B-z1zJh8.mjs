globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as __exportAll } from "./rolldown-runtime_DXqygftL.mjs";
typeof process !== "undefined" && {}.RESEND_BASE_URL;
typeof process !== "undefined" && {}.RESEND_USER_AGENT;
// src/utils/validation.ts
/** Basic RFC-5322-compatible email validation regex. */
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// src/pages/api/contact.ts
var contact_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var json = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: { "Content-Type": "application/json" }
});
var POST = async ({ request }) => {
	try {
		const data = await request.formData();
		if (data.get("website")?.toString().trim() ?? "") return json({ success: true });
		const name = data.get("name")?.toString().trim() ?? "";
		const email = data.get("email")?.toString().trim() ?? "";
		data.get("phone")?.toString().trim();
		const service = data.get("service")?.toString().trim() ?? "";
		data.get("inquiryType")?.toString().trim();
		data.get("evaluationState")?.toString().trim();
		data.get("ageFit")?.toString().trim();
		const message = data.get("message")?.toString().trim() ?? "";
		if (!name || !email || !service || !message) return json({ error: "Required fields missing." }, 400);
		if (!EMAIL_REGEX.test(email)) return json({ error: "Invalid email address." }, 400);
		console.error("[contact] Missing RESEND_API_KEY.");
		return json({ error: "Email service is not configured." }, 500);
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
