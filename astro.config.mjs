import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Staging builds set SITE_URL and PUBLIC_STAGING=true (see .github/workflows/deploy.yml).
const site = process.env.SITE_URL || 'https://goodesearch.com';
const isStaging = process.env.PUBLIC_STAGING === 'true';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
    inlineStylesheets: 'always',
  },
  integrations: isStaging
    ? []
    : [
        sitemap({
          filter: (page) => !page.includes('/admin/') && !page.endsWith('/404'),
        }),
      ],
});
