import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
// import { intlayerPlugin } from 'vite-intlayer'

// Serves /api/cve during `npm run dev` (production uses api/cve.js).
const cveDevApi = () => ({
  name: 'cve-dev-api',
  configureServer(server) {
    server.middlewares.use('/api/cve', async (_req, res) => {
      try {
        const { getCveFeed } = await import('./api/_lib/cve.js')
        const data = await getCveFeed()
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(data))
      } catch (err) {
        res.statusCode = 502
        res.end(JSON.stringify({ error: String(err?.message || err) }))
      }
    })
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), cveDevApi()],
  define: {
    'process.env': {},
    'process.versions': {
      node: '18.0.0'
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react', 'simple-icons']
        }
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
})