import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        portfolio: resolve(import.meta.dirname, 'index.html'),
        'discount-bundle-app': resolve(import.meta.dirname, 'discount-bundle-app.html'),
      },
    },
  },
})
