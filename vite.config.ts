import { defineConfig, loadEnv } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const { VITE_API_URL } = loadEnv(mode, '.');
  return {
    plugins: [react(), babel({ presets: [reactCompilerPreset()] }), tailwindcss()],
    server: {
      port: 5174,
      strictPort: true,
      proxy: { '/api': { target: VITE_API_URL || 'http://localhost:3001', changeOrigin: true } },
    },
  };
});
