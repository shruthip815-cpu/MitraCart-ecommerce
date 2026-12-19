
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    visualizer({
      open: true,
      filename: 'stats.html',
      gzipSize: true,
      brotliSize: true
    })
  ],

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules\/(react|react-dom|scheduler)\//,
              priority: 30
            },
            {
              name: 'firebase-vendor',
              test: /node_modules\/(@firebase|firebase)\//,
              priority: 20
            },
            {
              name: 'router-vendor',
              test: /node_modules\/(react-router|react-router-dom)\//,
              priority: 15
            }
          ]
        }
      }
    }
  }
})
