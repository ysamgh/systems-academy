import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://ysamgh.github.io',
  base: '/systems-academy',
  integrations: [mdx()],
  build: { format: 'directory' }
});