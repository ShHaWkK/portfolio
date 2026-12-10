import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
// import { intlayerPlugin } from 'vite-intlayer'

// Serves /api/certfr during `npm run dev` (production uses api/certfr.js).
const certFrDevApi = () => ({
  name: 'certfr-dev-api',
  configureServer(server) {
    server.middlewares.use('/api/certfr', async (_req, res) => {
      try {
        const { getCertFr } = await import('./api/_lib/certfr.js')
        const data = await getCertFr()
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
  plugins: [react(), certFrDevApi()],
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