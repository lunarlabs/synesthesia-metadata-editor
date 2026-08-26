import { defineConfig } from 'vite';
import { svelte } from 'vite-plugin-svelte';
import path from 'path';

export default defineConfig({
  plugins: [svelte()],
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './src')
    }
  }
});
