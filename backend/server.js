import dotenv from 'dotenv'

// Load .env FIRST
dotenv.config({path:"./.env.local"})

import express from 'express'
import cors from 'cors'
import morgan from 'morgan'

import { connectDB, isDbConnected } from './config/db.js'

import serviceRoutes from './routes/serviceRoutes.js'
import courseRoutes from './routes/courseRoutes.js'
import blogRoutes from './routes/blogRoutes.js'
import testimonialRoutes from './routes/testimonialRoutes.js'
import contactRoutes from './routes/contactRoutes.js'

import { notFound, errorHandler } from './middleware/errorHandler.js'

// Check environment variables
console.log(
  `[ENV] MONGO_URI loaded: ${process.env.MONGO_URI ? 'true' : 'false'}`
)

console.log(
  `[ENV] CLIENT_URL: ${process.env.CLIENT_URL || 'http://localhost:5173'}`
)

// Connect MongoDB
connectDB()

const app = express()

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'))
}

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    database: isDbConnected() ? 'connected' : 'fallback-mode',
    message: 'Ohayo Educational Institute MERN API is healthy',
  })
})

// API Routes
app.use('/api/services', serviceRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/blogs', blogRoutes)
app.use('/api/testimonials', testimonialRoutes)
app.use('/api/contact', contactRoutes)

// API Root
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to Ohayo Educational Institute API',
    endpoints: {
      health: '/api/health',
      services: '/api/services',
      courses: '/api/courses',
      blogs: '/api/blogs',
      testimonials: '/api/testimonials',
      contact: '/api/contact',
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
  console.log(`📚 API Root: http://localhost:${PORT}/api`)
  console.log('======================================================\n')
})

export default app