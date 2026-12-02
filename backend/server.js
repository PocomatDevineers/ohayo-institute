import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Load .env FIRST (check .env.local then .env)
dotenv.config({ path: path.join(__dirname, '.env.local') })
dotenv.config({ path: path.join(__dirname, '.env') })

import express from 'express'
import cors from 'cors'
import morgan from 'morgan'

import { connectDB, isDbConnected } from './config/db.js'

import authRoutes from './routes/authRoutes.js'
import galleryRoutes from './routes/galleryRoutes.js'
import serviceRoutes from './routes/serviceRoutes.js'
import courseRoutes from './routes/courseRoutes.js'
import blogRoutes from './routes/blogRoutes.js'
import testimonialRoutes from './routes/testimonialRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import uploadRoutes from './routes/uploadRoutes.js'

import { notFound, errorHandler } from './middleware/errorHandler.js'

// Check environment variables
console.log(
  `[ENV] MONGO_URI configured: ${process.env.MONGO_URI ? 'true' : 'false'}`
)
console.log(
  `[ENV] CLIENT_URL: ${process.env.CLIENT_URL || 'http://localhost:5173'}`
)
console.log(
  `[ENV] ADMIN_URL: ${process.env.ADMIN_URL || 'http://localhost:5174'}`
)

// Start MongoDB Atlas connection immediately without delaying HTTP port binding
let dbInitSettled = false
const dbInitPromise = connectDB().finally(() => {
  dbInitSettled = true
})

const app = express()

// CORS Configuration - allow frontend (5173), admin portal (5174), and local dev origins
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  process.env.ADMIN_URL || 'http://localhost:5174',
  'http://localhost:3000',
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
]

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like mobile apps, curl, postman)
      if (!origin) return callback(null, true)
      if (
        allowedOrigins.indexOf(origin) !== -1 ||
        /^http:\/\/localhost:\d+$/.test(origin) ||
        /^http:\/\/127\.0\.0\.1:\d+$/.test(origin)
      ) {
        return callback(null, true)
      }
      return callback(null, true) // Allow during development for smooth cross-port access
    },
    credentials: true,
  })
)

app.use(express.json({ limit: '20mb' }))
app.use(express.urlencoded({ extended: true, limit: '20mb' }))

// Static file serving for uploaded photos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'))
}

// During cold start, let incoming API calls wait briefly for initial Atlas connection
app.use('/api', async (req, res, next) => {
  if (!dbInitSettled) {
    await Promise.race([
      dbInitPromise,
      new Promise((resolve) => setTimeout(resolve, 5000)),
    ])
  }
  next()
})

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    database: isDbConnected() ? 'connected (MongoDB Atlas)' : 'active (fallback-store)',
    message: 'Ohayo Educational Institute MERN & Admin API is healthy',
  })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/gallery', galleryRoutes)
app.use('/api/blogs', blogRoutes)
app.use('/api/services', serviceRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/testimonials', testimonialRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/upload', uploadRoutes)

// API Root
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to Ohayo Educational Institute API',
    endpoints: {
      health: '/api/health',
      auth: {
        login: 'POST /api/auth/login',
        me: 'GET /api/auth/me (Protected)',
        register: 'POST /api/auth/register (Protected)',
      },
      gallery: {
        list: 'GET /api/gallery',
        create: 'POST /api/gallery (Protected)',
        update: 'PUT /api/gallery/:id (Protected)',
        delete: 'DELETE /api/gallery/:id (Protected)',
      },
      blogs: {
        list: 'GET /api/blogs',
        create: 'POST /api/blogs (Protected)',
        update: 'PUT /api/blogs/:id (Protected)',
        delete: 'DELETE /api/blogs/:id (Protected)',
      },
      services: '/api/services',
      courses: '/api/courses',
      testimonials: '/api/testimonials',
      contact: '/api/contact',
      upload: 'POST /api/upload (Protected)',
    },
  })
})

// Error Handling
app.use(notFound)
app.use(errorHandler)

// Start Server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log('\n======================================================')
  console.log(`🚀 Ohayo Institute Backend Server running on port ${PORT}`)
  console.log(`📡 API Health Check: http://localhost:${PORT}/api/health`)
  console.log(`🔐 Admin Auth API: http://localhost:${PORT}/api/auth`)
  console.log(`🖼️ Gallery API: http://localhost:${PORT}/api/gallery`)
  console.log(`📝 Blog API: http://localhost:${PORT}/api/blogs`)
  console.log('======================================================\n')
})

export default app
