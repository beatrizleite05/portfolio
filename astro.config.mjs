// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// O domínio ainda não foi decidido. Defina SITE_URL no build de produção (ex.: https://exemplo.dev).
export default defineConfig({
  site: process.env.SITE_URL ?? process.env.WEBSITE_URL ?? 'http://localhost:4321',
  integrations: [react()],
  build: { format: 'directory' },
});
