import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/breakroom/' : '/',
  server: { host: '0.0.0.0', allowedHosts: true },
});
