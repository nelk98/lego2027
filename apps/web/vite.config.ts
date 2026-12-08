import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import address from './electron/dev-address.cjs'

export default defineConfig({
  base: './',
  resolve: { dedupe: ['react', 'react-dom'] },
  server: { host: address.host, port: address.port, strictPort: true },
  build: { outDir: process.env.LEGO_RELEASE === '1' ? 'dist' : '.cache/build' },
  plugins: [
    {
      name: 'lego-launch-view',
      transformIndexHtml(html) {
        const view = readFileSync(new URL('./src/components/launch-view/index.html', import.meta.url), 'utf8')
        return html.replace('<!-- LaunchView -->', () => view)
      }
    },
    react(),
    tailwindcss(),
    {
      name: 'lego-web-dev-health',
      configureServer(server) {
        server.middlewares.use(address.healthPath, (_req, res) => {
          res.setHeader('Content-Type', 'text/plain')
          res.setHeader('Cache-Control', 'no-store')
          res.end(address.healthResponse)
        })
      }
    }
  ]
})
