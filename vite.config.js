import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        shw: resolve(__dirname, 'shw.html'),
        sw: resolve(__dirname, 'sw.html'),
        w: resolve(__dirname, 'w.html')
      }
    }
  }
});

