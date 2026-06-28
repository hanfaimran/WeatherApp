// vite.config.js
// Vite is the build tool for our React app. 
// The proxy here forwards /api/* calls to Express during development so we
// avoid CORS issues and don't need to hardcode the backend URL in fetch calls.

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
