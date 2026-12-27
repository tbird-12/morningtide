// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

import react from '@astrojs/react';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || 'https://morningtidecc.com',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react(), sitemap()],

  adapter: cloudflare()
});