globalThis.process ??= {};
globalThis.process.env ??= {};
import { ft as defineMiddleware, t as sequence } from "./chunks/sequence_BzR91OHx.mjs";
// src/middleware.ts
var onRequest$1 = defineMiddleware(async (_context, next) => {
	const response = await next();
	if (!(response.headers.get("Content-Type") ?? "").includes("text/html")) return response;
	const headers = new Headers(response.headers);
	headers.set("X-Content-Type-Options", "nosniff");
	headers.set("X-Frame-Options", "SAMEORIGIN");
	headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
	headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
	headers.set("Content-Security-Policy", [
		"default-src 'self'",
		"script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
		"style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
		"font-src 'self' https://fonts.gstatic.com",
		"img-src 'self' data: https:",
		"connect-src 'self' https://www.google-analytics.com https://analytics.google.com",
		"frame-ancestors 'none'",
		"base-uri 'self'",
		"form-action 'self'"
	].join("; "));
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
});
// \0virtual:astro:middleware
var onRequest = sequence(onRequest$1);
export { onRequest };
