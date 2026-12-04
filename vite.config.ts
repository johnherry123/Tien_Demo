import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  return {
    base: env.VITE_BASE_PATH || '/',
    plugins: [react(), tailwindcss()],
    server: {
      watch: {
        ignored: [
          '**/images/**',
          '**/public/images/**',
          '**/public/audio/**',
          '**/ui-ux-pro-max-skill-main/**',
          '**/design-system/**',
        ],
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
            motion: ['framer-motion', 'gsap', '@gsap/react', 'lenis'],
          },
        },
      },
    },
  };
});
