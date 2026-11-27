import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured for GitHub Pages user site: https://joaogpd.github.io/
export default defineConfig({
  plugins: [react()],
  base: '/',
});
