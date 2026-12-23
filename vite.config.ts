import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Served at www.joshmleslie.com/apps/topo-slicer/; the Pages site behind it is only the origin.
  base: '/apps/topo-slicer/',
  plugins: [react()],
  server: {
    proxy: {
      '/api/elevation': {
        target: 'https://api.opentopodata.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/elevation/, '/v1/ned10m'),
      },
    },
  },
})
