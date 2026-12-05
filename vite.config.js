import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// pacotes que vão para o chunk "react" (casados pelo caminho, para não pegar "lucide-react" por engano)
const REACT_PKGS = /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssMinify: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // vendors em chunks separados: melhor cache entre deploys
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/[\\/]node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion'
          if (REACT_PKGS.test(id)) return 'react'
        },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
})
