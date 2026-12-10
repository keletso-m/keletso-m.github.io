import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://keletso-m.github.io',
  markdown: {
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
  },
});
