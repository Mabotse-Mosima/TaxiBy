import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  esbuild: {
    jsx: 'automatic',
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
  },
  server: {
    // Sandbox and preview hostnames are assigned per session, so allow the v0 domains.
    allowedHosts: ['.vercel.run', '.v0.build', '.vercel.app'],
  },
})
