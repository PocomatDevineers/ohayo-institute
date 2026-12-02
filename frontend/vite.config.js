import { defineConfig, createLogger } from 'vite'
import react from '@vitejs/plugin-react'

const logger = createLogger()
const originalError = logger.error.bind(logger)
let loggedOfflineHint = false

logger.error = (msg, options) => {
  if (
    typeof msg === 'string' &&
    msg.includes('http proxy error') &&
    (options?.error?.code === 'ECONNREFUSED' ||
      options?.error?.errors?.some((e) => e?.code === 'ECONNREFUSED') ||
      msg.includes('ECONNREFUSED'))
  ) {
    if (!loggedOfflineHint) {
      loggedOfflineHint = true
      logger.warn(
        '[vite] Backend API on port 5000 is not running yet; frontend will use fallback data until it starts.'
      )
    }
    return
  }
  originalError(msg, options)
}

const createProxyConfig = () => ({
  target: 'http://127.0.0.1:5000',
  changeOrigin: true,
  secure: false,
  configure: (proxy) => {
    proxy.on('proxyRes', () => {
      loggedOfflineHint = false
    })
    proxy.on('error', (_err, _req, res) => {
      if (res && !res.headersSent && !res.writableEnded) {
        res.writeHead(503, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            success: false,
            message: 'Backend API unavailable; serving fallback data.',
          })
        )
      }
    })
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  customLogger: logger,
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    open: true,
    proxy: {
      '/api': createProxyConfig(),
      '/uploads': createProxyConfig(),
    },
  },
  preview: {
    port: 4173,
    host: true,
    open: true,
  },
})
