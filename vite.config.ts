import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'vendor-react', test: /node_modules[\\/](react|react-dom|scheduler)/, priority: 20 },
            { name: 'vendor-motion', test: /node_modules[\\/]framer-motion/, priority: 15 },
            { name: 'vendor-icons', test: /node_modules[\\/]lucide-react/, priority: 10 },
          ],
        },
      },
    },
  },
});
