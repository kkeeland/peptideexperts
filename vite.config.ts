import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  define: {
    // Only replace the specific API_KEY variable.
    // Falls back to the provided key if the environment variable is not set during build.
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY || 'AIzaSyB4c6-YZDf6ge5JWN3ShulQNwCy4rntNu8')
  }
});