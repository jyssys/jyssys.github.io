import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'website',
  build: { outDir: '../dist', emptyOutDir: true, rollupOptions: {
    input: {
      home: fileURLToPath(new URL('./website/index.html', import.meta.url)),
      publications: fileURLToPath(new URL('./website/publications/index.html', import.meta.url)),
    },
  } },
});
