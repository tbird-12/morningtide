import { defineConfig } from '@cloudflare/config';

export default defineConfig({
	worker: {
		name: 'morningtide',
		compatibilityDate: '2026-03-17',
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint: '@astrojs/cloudflare/entrypoints/server',
	},
});
