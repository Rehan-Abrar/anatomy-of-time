import { defineConfig } from 'vitest/config';

// Repository-relative base path so the production build works on GitHub Pages:
// https://rehan-abrar.github.io/anatomy-of-time/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/anatomy-of-time/' : '/',
  server: {
    port: 5180,
    strictPort: false,
  },
  preview: {
    port: 4180,
    strictPort: false,
  },
  build: {
    target: 'es2022',
    sourcemap: true,
  },
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
}));
