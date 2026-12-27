import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Repository-relative base path so the production build works on GitHub Pages:
// https://rehan-abrar.github.io/anatomy-of-time/
const page = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig(({ command, isPreview }) => ({
  // The dev server runs at the site root. The built site (and `vite preview`) is served from the
  // repository-relative base so GitHub Pages works.
  base: command === 'build' || isPreview ? '/anatomy-of-time/' : '/',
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
    rollupOptions: {
      input: {
        main: page('./index.html'),
        experience: page('./experience/index.html'),
        prototypes: page('./prototypes/index.html'),
        notebook: page('./prototypes/notebook/index.html'),
        museum: page('./prototypes/museum/index.html'),
        playground: page('./prototypes/playground/index.html'),
        spatial: page('./prototypes/spatial/index.html'),
      },
    },
  },
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
}));
