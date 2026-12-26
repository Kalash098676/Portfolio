import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // three.js is loaded on demand in its own chunk, after the page is readable.
  build: { chunkSizeWarningLimit: 1100 },
})
