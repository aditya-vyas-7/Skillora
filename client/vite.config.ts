import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'https://d3slx3pr-5000.inc1.devtunnels.ms/',
        changeOrigin: true,
      },
    },
  },
});
