import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import UnoCSS from 'unocss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),UnoCSS()],
  // vite.config.js
  css: {
    preprocessorOptions: {
      less: {
        modifyVars: {
          '@prefix': 'any',// 请注意需要与classPrefix保持一致
        },
        javascriptEnabled: true,
      },
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
