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
      logger.warn('[vite] Backend API on port 5000 is not running yet.')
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
            message: 'Backend server unavailable. Please verify port 5000 is running.',
          })
        )
      }
    })
  },
})

// Admin Portal Vite Configuration
export default defineConfig({
  customLogger: logger,
  plugins: [react()],
  server: {
    port: 5174,
    host: true,
    open: false,
    proxy: {
      '/api': createProxyConfig(),
      '/uploads': createProxyConfig(),
    },
  },
  preview: {
    port: 4174,
    host: true,
    open: true,
  },
})
