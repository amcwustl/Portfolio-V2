import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Netlify publishes ./build (same directory Create React App used)
    outDir: 'build',
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5.3 still uses the legacy Sass @import API
        quietDeps: true,
        silenceDeprecations: ['import'],
      },
    },
  },
  server: { port: 3000 },
})
