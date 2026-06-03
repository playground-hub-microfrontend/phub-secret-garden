import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'phub_secret_garden',
      filename: 'remoteEntry.js',
      exposes: {
        './SecretGarden': './src/components/SecretGarden.tsx'
      },
      shared: ['react', 'react-dom']
    })
  ],
  server: {
    port: 5004,
    strictPort: true
  },
  preview: {
    port: 5004,
    strictPort: true
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  }
});
