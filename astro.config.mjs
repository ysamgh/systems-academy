import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://academy.molao.ir',
  integrations: [mdx()],
  build: { format: 'directory' }
});