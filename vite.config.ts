import { defineConfig } from 'vite-plus';

// Vite+ config for `vp test`, `vp lint` and `vp fmt`. Astro builds with its own config.
export default defineConfig({
  fmt: { singleQuote: true, printWidth: 120, ignorePatterns: ['dist/**', '.astro/**', 'pnpm-lock.yaml'] },
});
