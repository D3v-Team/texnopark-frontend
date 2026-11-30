import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const THREE_DEPS = ['/three/', '/@react-three/', '/three-stdlib/', '/troika-', '/camera-controls/', '/maath/', '/meshline/', '/@monogrid/', '/stats-gl/', '/three-mesh-bvh/', '/@use-gesture/'];
const VENDOR_DEPS = ['/react/', '/react-dom/', '/scheduler/', '/react-router/', '/react-router-dom/', '/@remix-run/', '/motion/', '/framer-motion/', '/motion-dom/', '/motion-utils/', '/lenis/', '/react-helmet-async/', '/@babel/runtime/', '/tslib/', '/invariant/', '/shallowequal/', '/react-fast-compare/'];

// Dev rejimida /api → backend (refresh cookie localhost'da ham ishlashi uchun bir xil origin)
const API_TARGET = process.env.VITE_API_PROXY || 'https://dev.gulistontechnopark.uz';
const apiProxy = {
  '/api': {
    target: API_TARGET,
    changeOrigin: true,
    secure: true,
    cookieDomainRewrite: '',
    configure(proxy) {
      // http://localhost da `Secure` cookie ba'zi brauzerlarda saqlanmaydi — dev uchun olib tashlaymiz
      proxy.on('proxyRes', (res) => {
        const sc = res.headers['set-cookie'];
        if (sc) res.headers['set-cookie'] = sc.map((c) => c.replace(/;\s*Secure/gi, ''));
      });
    },
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { proxy: apiProxy },
  preview: { proxy: apiProxy },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('vite/preload-helper') || id.includes('commonjsHelpers') || id.includes('vite/modulepreload-polyfill')) return 'vendor';
          if (!id.includes('node_modules')) return undefined;
          if (VENDOR_DEPS.some((d) => id.includes(`node_modules${d}`))) return 'vendor';
          if (THREE_DEPS.some((d) => id.includes(`node_modules${d}`))) return 'three';
          return undefined;
        },
      },
    },
  },
});
