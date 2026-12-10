import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative paths allow the same build to work on GitHub Pages project sites.
  base: './',
  plugins: [react()],
});
