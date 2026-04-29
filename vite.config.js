import { defineConfig } from 'vite';

export default defineConfig({
  // index.html at root is Vite's default entry — no extra config needed.
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    open: true,
  },
});
