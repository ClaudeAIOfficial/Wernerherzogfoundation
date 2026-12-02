// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set this to the production URL before deploying.
  site: 'https://www.wernerherzog.org',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
