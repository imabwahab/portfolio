import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const BASE = '/portfolio/'

// Vite only serves the app at "/portfolio/" (with the trailing slash).
// Redirect "/portfolio" → "/portfolio/" so both addresses open the site
// locally (dev server and `npm run preview`).
function redirectToBase() {
  const redirect = (req, res, next) => {
    const [path, query] = (req.url ?? '').split('?')
    if (path === BASE.slice(0, -1)) {
      res.statusCode = 301
      res.setHeader('Location', BASE + (query ? `?${query}` : ''))
      res.end()
      return
    }
    next()
  }
  return {
    name: 'redirect-to-base',
    configureServer(server) {
      server.middlewares.use(redirect)
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    redirectToBase(),
    react(),
    tailwindcss()
  ],
  base: BASE
})
