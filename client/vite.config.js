import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Proxies /api calls to the Express server so no CORS setup is needed in dev
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:5000', '/uploads': 'http://localhost:5000' } },
});
