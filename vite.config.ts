import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: { target: 'es2020', cssCodeSplit: true },
  server: { port: 3000 },
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
});
