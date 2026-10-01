import mongoose from 'mongoose'

let isConnected = false

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI

  if (!mongoUri) {
    console.error(
      '[MongoDB Error]: MONGO_URI is missing from your .env file'
    )
    isConnected = false
    return
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    })

    isConnected = true

    console.log(`[MongoDB Connected]: ${conn.connection.host}`)
    console.log(`[MongoDB Database]: ${conn.connection.name}`)
  } catch (error) {
    isConnected = false

    console.error(`[MongoDB Error]: ${error.message}`)
  }
}

export const isDbConnected = () => {
  return isConnected
}