import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'morningtide',
		compatibilityDate: '2026-03-17',
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint: '@astrojs/cloudflare/entrypoints/server',
		env: {
			RESEND_API_KEY: bindings.secret(),
			CONTACT_TO_EMAIL: bindings.secret(),
		},
	},
});
