import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// During development, any request to /api/* from the React app
// is forwarded to the Express backend running on port 5000.
// This avoids CORS issues while developing.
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
