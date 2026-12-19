import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://brian-colbert.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
