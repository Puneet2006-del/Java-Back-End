import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const proxy = { '/api': { target: env.SPRINGCART_BACKEND_URL || 'http://localhost:8080', changeOrigin: true } };
  return { server: { proxy }, preview: { proxy } };
});
