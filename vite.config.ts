/// <reference types="vite/client" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  build: {
    minify: false,
    sourcemap: true
  },
  plugins: [
    react(),
    VitePWA({
      injectRegister: 'auto',
      manifest: {
        name: 'PWA SqlCipher',
        short_name: 'SQLC',
        description: 'SqlCipher wasm demo',
        scope: '/',
        start_url: '/',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: '/vite.png', sizes: '512x512', type: 'image/png'
          }
        ]
      },
      devOptions: { enabled: true }
    })
  ],
  preview: {
    host: '0.0.0.0',
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp'
    }
  },
  optimizeDeps: {
    exclude: [
      '@sqlite.org/sqlite-wasm',
      'workers'
    ]
  }
})
