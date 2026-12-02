import mongoose from 'mongoose'

// Disable query buffering so Mongoose queries never hang indefinitely when disconnected
mongoose.set('bufferCommands', false)

let isConnected = false

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI

  if (!mongoUri) {
    console.error('[MongoDB Error]: MONGO_URI is missing from your .env file')
    isConnected = false
    return false
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 7000,
      connectTimeoutMS: 7000,
      socketTimeoutMS: 45000,
      retryWrites: true,
    })

    isConnected = true
    console.log(`[MongoDB Connected]: ${conn.connection.host}`)
    console.log(`[MongoDB Database]: ${conn.connection.name}`)
    return true
  } catch (error) {
    isConnected = false
    console.error(`[MongoDB Error]: ${error.message}`)
    return false
  }
}

// Track connection state events
mongoose.connection.on('connected', () => {
  isConnected = true
})

mongoose.connection.on('disconnected', () => {
  isConnected = false
  console.warn('[MongoDB Warning]: Database disconnected')
})

mongoose.connection.on('error', (err) => {
  isConnected = false
  console.error('[MongoDB Error]: Connection error:', err.message)
})

export const isDbConnected = () => {
  return mongoose.connection.readyState === 1 || isConnected
}
