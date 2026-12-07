import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

const SPA_ROUTES = [
  'vws-series',
  'vws',
  'series',
  'speakers',
  'call-sheet',
  'studio',
  'host',
  'event',
  'events',
  'event-podcast',
  'new-beginning',
  '2027',
  'register',
  'apply',
]

function spaFallbackPlugin() {
  return {
    name: 'spa-route-fallbacks',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const indexHtml = path.join(distDir, 'index.html')
      if (!fs.existsSync(indexHtml)) return

      const html = fs.readFileSync(indexHtml, 'utf-8')
      fs.writeFileSync(path.join(distDir, '404.html'), html)

      for (const route of SPA_ROUTES) {
        const routeDir = path.join(distDir, route)
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, 'index.html'), html)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), spaFallbackPlugin()],
})
