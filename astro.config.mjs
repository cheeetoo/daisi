// @ts-check
import { defineConfig } from 'astro/config';
import { site } from './src/data/site.ts';

if (site.signupUrl.includes('REPLACE')) {
  console.warn('\n  Warning: the sign-up link is still a placeholder. Set signupUrl in src/data/site.ts.\n');
}

export default defineConfig({
  site: 'https://dartmouthaisafety.org',
  trailingSlash: 'ignore',
  redirects: {
    // Old page URLs, in case any are floating around.
    '/get-involved': '/#reading-group',
    '/mission': '/',
    '/resources': '/#curriculum',
    '/thanks': '/',
    // Short link for QR codes. The target is `qrUrl` in src/data/site.ts.
    '/qr': site.qrUrl,
    // Memorable link straight to the sign-up form (`signupUrl` in src/data/site.ts).
    '/signup': site.signupUrl,
  },
});
