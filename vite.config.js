import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        ['index', 'home', 'prompts', 'profile', 'achievements', 'dutch'].map(page => [page, resolve(process.cwd(), `${page}.html`)])
      ),
    },
  },
});
