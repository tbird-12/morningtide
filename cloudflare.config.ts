import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'morningtide',
		compatibilityDate: '2026-03-17',
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint: '@astrojs/cloudflare/entrypoints/server',
		env: {
			SESSION: bindings.kv({ id: 'e4cd837d6feb44558ea3b5b15961c10a' }),
			RESEND_API_KEY: bindings.secret(),
			CONTACT_TO_EMAIL: bindings.text('info@morningtidecc.com'),
		},
	},
});
