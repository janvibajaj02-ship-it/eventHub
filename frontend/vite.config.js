import { defineConfig } from 'vite ';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss /vite';

// Configure Vite with React and Tailwind CSS plugins
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],

  // Development server configuration
  server: {
    port: 5173,
    open: true
  },

  // Build configuration
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
