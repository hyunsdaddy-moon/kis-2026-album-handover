import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const isOffline = process.env.OFFLINE_BUILD === 'true';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    ...(isOffline ? [viteSingleFile()] : []),
  ],
  build: {
    target: 'es2020',
  },
});
