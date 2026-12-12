/// <reference types="vitest" />
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  let base = process.env.BASE_PATH ?? env.BASE_PATH ?? '/';

  if (!base.startsWith('/')) base = '/' + base;
  if (!base.endsWith('/')) base += '/';

  return {
    base,
    plugins: [react(), {
      name: 'published-projects',
      apply: 'build',
      enforce: 'pre',
      transform(source, id) {
        if (!id.endsWith('/src/data/projects.json')) return;
        const entries: { state: string }[] = JSON.parse(source);
        return JSON.stringify(entries.filter(p => p.state === 'published'));
      },
    }],
    build: {
      sourcemap: false,
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['tests/setup.ts'],
      include: ['tests/**/*.test.{ts,tsx}'],
    },
  };
});
