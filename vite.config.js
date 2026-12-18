import { defineConfig } from 'vite';
export default defineConfig({
  // Relative URLs make the production build work on both project Pages URLs
  // (/Yenihayat-contracting/) and a custom domain/root deployment.
  base: './',
  server: { host: '0.0.0.0', allowedHosts: true },
});
